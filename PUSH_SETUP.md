# Push notifications — one-time setup

Do these five steps once. After that, every comment on a Store Issue pops up on
the phones and PCs of the people who should see it, even when Store Notes is closed.

Nothing here costs money. Supabase's free plan includes 500,000 Edge Function
calls a month and this uses one call per comment.

---

## 1. Generate the VAPID key pair

In PowerShell, in the project folder:

```powershell
npx @pushforge/builder vapid
```

It prints two things:

- a **public key** (a long string of letters) — this goes into the app build
- a **private key in JWK format** (looks like `{"kty":"EC","crv":"P-256",...}`) — this stays secret, on the server only

Copy both into a text file for the next steps. Never put the private key in the app build.

---

## 2. Deploy the Edge Function

Install the Supabase CLI once (`npm install -g supabase`), then:

```powershell
supabase login
```

```powershell
supabase link --project-ref YOUR-PROJECT-REF
```

Pick a shared secret — any long random text you invent, for example `sn-push-7Q2m-xK9d-4471`.
It is only used so the database can prove the call came from it.

```powershell
supabase secrets set PUSH_SHARED_SECRET="sn-push-7Q2m-xK9d-4471" VAPID_SUBJECT="mailto:cmnemo17@gmail.com" SITE_URL="https://your-store-notes-site" VAPID_PRIVATE_JWK='{"kty":"EC","crv":"P-256","x":"...","y":"...","d":"..."}'
```

```powershell
supabase functions deploy notify-comment --no-verify-jwt
```

`--no-verify-jwt` is required: the caller is the database, not a signed-in user.
The function refuses anything without the shared secret, so it is not open to the public.

---

## 3. Run the SQL

In Supabase, open SQL Editor and run `dist/substandard.sql`. It creates
`push_subscriptions`, `app_config`, the `pg_net` extension, and the trigger that
fires on a new comment.

Then run these two, filling in your own project ref and the same secret as above:

```sql
insert into public.app_config(key,value) values
 ('push_function_url','https://YOUR-PROJECT-REF.supabase.co/functions/v1/notify-comment')
 on conflict(key) do update set value=excluded.value, updated_at=now();

insert into public.app_config(key,value) values
 ('push_shared_secret','sn-push-7Q2m-xK9d-4471')
 on conflict(key) do update set value=excluded.value, updated_at=now();
```

Until these two rows exist the trigger does nothing at all, so the app keeps
working normally whether or not push is set up.

---

## 4. Build the app with the public key

Add one line to the PowerShell block you already use before `npm run build`:

```powershell
$env:VITE_VAPID_PUBLIC_KEY="paste-the-public-key-here"
```

Then `npm run build` and deploy `dist/` as usual. The public key is safe to ship —
it only lets a browser subscribe, never send.

---

## 5. Each person turns it on once

On the Dashboard everyone now sees a card: **Turn on notifications for this device**.
They tap it and tap **Allow** in the browser prompt. That is all.

- **Android** — works with the app closed. Best after installing it: Chrome menu → *Install app*.
- **PC** — works whenever Chrome or Edge is running, even with no Store Notes tab open.
- **iPhone** — the person must first use *Share → Add to Home Screen* and open the app
  from that icon. Without that, Apple allows no notifications and the card says so.

It is per device. The same person on a phone and a PC taps it on both.

---

## Checking it works

- Have someone else comment on an issue you can see. The notification should arrive
  within a second or two.
- Nothing arriving? In Supabase, **Edge Functions → notify-comment → Logs** shows each
  call and a line such as `{"recipients":3,"devices":4,"sent":4}`.
- `sent: 0, reason: "no devices"` means nobody has tapped **Turn on notifications** yet.
- Dead devices clean themselves up: when a browser throws its subscription away, the
  function deletes that row the next time it tries to use it.

## Turning it off again

Delete the two `app_config` rows and the trigger stops calling out. The app carries on
as before, and the in-app toast and live comment refresh keep working — those need
no setup at all.
