// Store Notes - push notification sender.
//
// The database calls this after a row is inserted into store_issue_comments.
// It works out who should hear about it, then sends a Web Push message to
// every device those people have opted in with.
//
// Deploy:  supabase functions deploy notify-comment --no-verify-jwt
// Secrets: PUSH_SHARED_SECRET, VAPID_PRIVATE_JWK, VAPID_SUBJECT, SITE_URL
//
// This function only ever touches Store Notes tables. It never reads or
// writes anything owned by the other app in this project (pgds_* / pgds-*).

import { buildPushHTTPRequest } from "npm:@pushforge/builder@2";
import { createClient } from "npm:@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const SHARED_SECRET = Deno.env.get("PUSH_SHARED_SECRET") ?? "";
const VAPID_PRIVATE_JWK = Deno.env.get("VAPID_PRIVATE_JWK") ?? "";
const VAPID_SUBJECT = Deno.env.get("VAPID_SUBJECT") ?? "mailto:admin@example.com";
const SITE_URL = (Deno.env.get("SITE_URL") ?? "").replace(/\/+$/, "");

const admin = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const clip = (text: string, max: number) =>
  text.length > max ? text.slice(0, max - 1).trimEnd() + "…" : text;

type PushRow = {
  id: string;
  endpoint: string;
  p256dh: string;
  auth: string;
};

async function sendOne(row: PushRow, payload: Record<string, unknown>) {
  const { endpoint, headers, body } = await buildPushHTTPRequest({
    privateJWK: JSON.parse(VAPID_PRIVATE_JWK),
    subscription: {
      endpoint: row.endpoint,
      keys: { p256dh: row.p256dh, auth: row.auth },
    },
    message: {
      payload,
      adminContact: VAPID_SUBJECT,
      options: { ttl: 86400, urgency: "high" },
    },
  });
  const response = await fetch(endpoint, { method: "POST", headers, body });
  // 404 / 410 mean the browser threw the subscription away. Drop the row so we
  // stop paying for dead endpoints.
  if (response.status === 404 || response.status === 410) {
    await admin.from("push_subscriptions").delete().eq("id", row.id);
    return "gone";
  }
  return response.ok ? "sent" : "failed:" + response.status;
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  if (!SHARED_SECRET || req.headers.get("x-push-secret") !== SHARED_SECRET) {
    return new Response("Forbidden", { status: 403 });
  }
  if (!VAPID_PRIVATE_JWK) {
    return new Response(JSON.stringify({ error: "VAPID_PRIVATE_JWK is not set" }), { status: 500 });
  }

  let input: { issue_id?: string; comment_id?: string; author_id?: string };
  try {
    input = await req.json();
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  const { issue_id, comment_id, author_id } = input;
  if (!issue_id || !comment_id) return new Response("Bad request", { status: 400 });

  // What was said, and on which issue.
  const { data: comment } = await admin
    .from("store_issue_comments")
    .select("comment")
    .eq("id", comment_id)
    .maybeSingle();
  const { data: issue } = await admin
    .from("store_issues")
    .select("id,title,store_id")
    .eq("id", issue_id)
    .maybeSingle();
  if (!issue) return new Response(JSON.stringify({ skipped: "issue not found" }), { status: 200 });

  const { data: store } = await admin
    .from("stores")
    .select("store_name,store_code")
    .eq("id", issue.store_id)
    .maybeSingle();
  const { data: author } = author_id
    ? await admin.from("profiles").select("full_name").eq("id", author_id).maybeSingle()
    : { data: null };

  // Who hears about it: every Regional Manager, plus the Area and Store
  // Managers assigned to that store. Never the person who just typed it.
  const { data: regionals } = await admin
    .from("profiles")
    .select("id")
    .eq("role", "regional_manager")
    .eq("is_active", true);
  const { data: assigned } = await admin
    .from("user_store_access")
    .select("user_id")
    .eq("store_id", issue.store_id);

  const recipients = new Set<string>();
  for (const row of regionals ?? []) recipients.add(row.id);
  for (const row of assigned ?? []) recipients.add(row.user_id);
  if (author_id) recipients.delete(author_id);
  if (!recipients.size) {
    return new Response(JSON.stringify({ sent: 0, reason: "no recipients" }), { status: 200 });
  }

  const { data: subscriptions } = await admin
    .from("push_subscriptions")
    .select("id,endpoint,p256dh,auth")
    .in("user_id", [...recipients]);
  if (!subscriptions?.length) {
    return new Response(JSON.stringify({ sent: 0, reason: "no devices" }), { status: 200 });
  }

  const storeName = store?.store_name ?? "Store";
  const payload = {
    title: storeName + " · " + clip(issue.title ?? "Store issue", 60),
    body: (author?.full_name ? author.full_name + ": " : "") + clip(comment?.comment ?? "New reply", 140),
    url: (SITE_URL || "") + "/?issue=" + issue.id,
    tag: "issue-" + issue.id,
  };

  const results = await Promise.all(
    (subscriptions as PushRow[]).map((row) =>
      sendOne(row, payload).catch((error) => "error:" + (error?.message ?? "unknown")),
    ),
  );

  return new Response(
    JSON.stringify({
      recipients: recipients.size,
      devices: subscriptions.length,
      sent: results.filter((r) => r === "sent").length,
      removed: results.filter((r) => r === "gone").length,
      results,
    }),
    { headers: { "Content-Type": "application/json" } },
  );
});
