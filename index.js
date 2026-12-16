import { createServer, build as viteBuild } from 'vite';
import { transform as esbuildTransform } from 'esbuild';
import { readFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const APP_ICON=readFileSync(new URL('./StoreNotes_icon.png',import.meta.url));
const HTML = `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#123c2d"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="Store Notes Ver.3.0"><link rel="manifest" href="/manifest.webmanifest"><link rel="icon" type="image/png" href="/StoreNotes_icon.png"><link rel="apple-touch-icon" href="/StoreNotes_icon.png"><style>.logo{width:56px!important;height:56px!important;flex:0 0 56px!important;border-radius:50%!important;font-size:0!important;background:transparent url('/StoreNotes_icon.png') center/contain no-repeat!important;box-shadow:0 2px 8px #071b143d!important}.sidebar nav{flex:1!important;min-height:0!important;overflow-y:auto!important;scrollbar-width:thin}.profile{flex-wrap:wrap!important;margin-top:12px!important;flex-shrink:0!important}.logoutBtn{width:100%!important;margin:8px 0 0!important;padding:9px 10px!important;border:1px solid #416b5a!important;border-radius:8px!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:7px!important;background:#0b2f23!important;color:#fff!important;font-size:12px!important}.logoutBtn:hover{background:#234f3e!important}.logoutBtn svg{width:16px!important}.detailHead{display:flex!important;align-items:flex-start!important;justify-content:space-between!important;gap:16px!important}.detailActions{display:flex;gap:8px}.danger{color:#a63731!important;border-color:#e5b9b5!important}.danger:hover{background:#fff1f0!important}.findingTabs{max-width:100%;overflow-x:auto;scrollbar-width:thin}.findingTabs button{white-space:nowrap}@media(max-width:700px){.detailHead{flex-direction:column}.detailActions{width:100%}.detailActions button{flex:1}}</style><title>Store Notes Ver.3.0</title></head><body><div id="root"></div><script type="module" src="/src.jsx"></script></body></html>`;

const APP = String.raw`
import React,{useEffect,useMemo,useRef,useState} from 'react';
import{createRoot}from'react-dom/client';
import{createClient}from'@supabase/supabase-js';
import{Home,Store,Plus,ClipboardList,MoreHorizontal,Search,Camera,ImagePlus,X,ChevronRight,AlertTriangle,CheckCircle2,Clock3,BarChart3,Users,Settings,LogOut,WifiOff,Download,Menu,ArrowLeft,MessageSquare,ShieldCheck,HardDrive,RefreshCw,Eye,Filter,Bell,Pencil,Trash2,BookOpen,Smartphone,Volume2,Wrench,Folder,FolderOpen}from'lucide-react';
import'virtual:styles.css';

const SB_URL=import.meta.env.VITE_SUPABASE_URL||'';
const SB_KEY=import.meta.env.VITE_SUPABASE_ANON_KEY||'';
const configured=/^https:\/\/.+\.supabase\.co$/.test(SB_URL)&&SB_KEY.length>20;
const supabase=configured?createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}}):null;
const STORES=[['105','Valenzuela','Valenzuela','Sarah G'],['138','Paso De Blas','Valenzuela','Sarah G'],['233','Malinta','Valenzuela','Sarah G'],['297','Karuhatan Jr.','Valenzuela','Sarah G'],['330','Malanday Jr.','Valenzuela','Sarah G'],['608','Viente Reales M','Valenzuela','Sarah G'],['641','Gen. T. Deleon','Valenzuela','Sarah G'],['122','Monumento','South Caloocan','David Y'],['145','Maypajo','South Caloocan','David Y'],['284','Bagong Barrio','South Caloocan','David Y'],['405','Libis Espina MM','South Caloocan','David Y'],['419','Biglang Awa','South Caloocan','David Y'],['431','3rd Avenue','South Caloocan','David Y'],['453','Langaray','MalNav','Janeth J'],['634','999 Caloocan','South Caloocan','David Y'],['821','Caloocan','South Caloocan','David Y'],['125','Zabarte','North Caloocan 1','Sheila V'],['293','Quirino Hi-Way J','North Caloocan 2','Odeth D'],['310','Bagong Silang','North Caloocan 2','Odeth D'],['318','Deparo','North Caloocan 1','Sheila V'],['481','Cadena De Amo','North Caloocan 1','Sheila V'],['612','Langit Road','North Caloocan 2','Odeth D'],['628','Camarin','North Caloocan 1','Sheila V'],['630','Champaca','North Caloocan 2','Odeth D'],['341','Navotas','MalNav','Janeth J'],['436','Malabon Letre','MalNav','Janeth J'],['479','Pampanano MM','MalNav','Janeth J'],['763','Bagumbong','North Caloocan 1','Sheila V'],['785','Punturin','Valenzuela','Sarah G'],['867','Congressional','North Caloocan 1','Sheila V'],['798','Gen.Luna','MalNav','Janeth J']].map((x,i)=>({id:'s'+(i+1),store_code:x[0],store_name:x[1],area:x[2],district:x[2],area_manager:x[3]}));
const CATS=['Store Standard','Fresh','Merchandising','Signages','Price Tags','Housekeeping','Equipment','Facilities','Safety','Inventory','Customer Service','Manpower','Promotions','Others'].map((name,i)=>({id:'c'+i,name}));
const PEOPLE=[{id:'u1',full_name:'Maria Santos',role:'regional_manager'},{id:'u2',full_name:'Leo Ramos',role:'area_manager'},{id:'u3',full_name:'Ana Reyes',role:'store_manager'}];
const seed=[
 {id:'f1',finding_no:'MON-2026-0015',store_id:'s1',title:'Damaged gondola shelf',description:'Lower shelf is bent and has a sharp exposed edge beside the canned goods aisle.',category_id:'c0',priority:'HIGH',status:'OPEN',assigned_to:'u3',due_date:'2026-08-16',date_observed:'2026-08-14',created_at:'2026-08-14T02:15:00Z',created_by:'u1'},
 {id:'f2',finding_no:'MAY-2026-0008',store_id:'s2',title:'Freezer area needs deep cleaning',description:'Dust and debris visible beneath the island freezer.',category_id:'c5',priority:'CRITICAL',status:'FOR_VERIFICATION',assigned_to:'u3',due_date:'2026-08-14',date_observed:'2026-08-13',created_at:'2026-08-13T04:00:00Z',created_by:'u2'},
 {id:'f3',finding_no:'NAV-2026-0004',store_id:'s4',title:'Missing promotional price tags',description:'Three promotional SKUs do not have shelf labels.',category_id:'c4',priority:'MEDIUM',status:'IN_PROGRESS',assigned_to:'u3',due_date:'2026-08-20',date_observed:'2026-08-14',created_at:'2026-08-14T07:20:00Z',created_by:'u1'},
 {id:'f4',finding_no:'MAL-2026-0011',store_id:'s5',title:'Emergency exit partially blocked',description:'Delivery cartons must be moved away from the exit path.',category_id:'c8',priority:'CRITICAL',status:'OPEN',assigned_to:'u3',due_date:'2026-08-15',date_observed:'2026-08-14',created_at:'2026-08-14T08:00:00Z',created_by:'u1'}
];
const fmt=d=>d?new Intl.DateTimeFormat('en-PH',{month:'short',day:'numeric',year:'numeric',timeZone:'Asia/Manila'}).format(new Date(d)): '—';
const fmtDateTime=d=>d?new Intl.DateTimeFormat('en-PH',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit',timeZone:'Asia/Manila'}).format(new Date(d)): '—';
const roleName=r=>({regional_manager:'Regional Manager',area_manager:'Area Manager',store_manager:'Store Manager'}[r]||r);
function BrandLogo(){return <img className="logo" src="/StoreNotes_icon.png" alt="Store Notes Ver.3.0"/>}
const statusName=s=>s==='CLOSED'?'DONE':s.replaceAll('_',' ');
const overdue=f=>f.status!=='CLOSED'&&f.due_date&&new Date(f.due_date+'T23:59:59')<new Date();
const safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PERFORMANCE_MIN_FINDINGS=3,DAY_MS=86400000;
const calculateResolutionRate=(resolved,total)=>total?resolved/total*100:null;
const calculateAverageResolutionDays=rows=>{const values=rows.filter(f=>f.status==='CLOSED'&&f.closed_at&&f.created_at).map(f=>Math.max(0,(new Date(f.closed_at)-new Date(f.created_at))/DAY_MS));return values.length?values.reduce((a,b)=>a+b,0)/values.length:null};
const calculateAveragePendingAge=(rows,now=new Date())=>{const values=rows.filter(f=>f.status!=='CLOSED'&&f.created_at).map(f=>Math.max(0,(now-new Date(f.created_at))/DAY_MS));return values.length?values.reduce((a,b)=>a+b,0)/values.length:null};
const calculateResolutionSpeedScore=days=>days===null?0:days<=2?100:days<=3?90:days<=5?75:days<=7?60:days<=14?40:20;
function getPerformanceClassification(score,total){if(!total)return'NO FINDINGS';if(total<PERFORMANCE_MIN_FINDINGS)return'INSUFFICIENT DATA';return score>=90?'EXCELLENT':score>=80?'VERY GOOD':score>=70?'GOOD':score>=60?'NEEDS ATTENTION':'CRITICAL'}
function calculateStorePerformance(store,rows,now=new Date()){const total=rows.length,resolved=rows.filter(f=>f.status==='CLOSED').length,pending=total-resolved,overdueCount=rows.filter(f=>f.status!=='CLOSED'&&f.due_date&&new Date(f.due_date+'T23:59:59')<now).length,verification=rows.filter(f=>f.status==='FOR_VERIFICATION').length,critical=rows.filter(f=>f.status!=='CLOSED'&&f.priority==='CRITICAL').length,resolutionRate=calculateResolutionRate(resolved,total),avgResolution=calculateAverageResolutionDays(rows),avgPendingAge=calculateAveragePendingAge(rows,now),assessableDue=rows.filter(f=>f.due_date&&(f.status==='CLOSED'&&f.closed_at||f.status!=='CLOSED'&&new Date(f.due_date+'T23:59:59')<now)),metDue=assessableDue.filter(f=>f.status==='CLOSED'&&f.closed_at&&new Date(f.closed_at)<=new Date(f.due_date+'T23:59:59')).length,dueDatePerformance=assessableDue.length?metDue/assessableDue.length*100:null,score=total?Math.round(dueDatePerformance===null?resolutionRate:(resolutionRate+dueDatePerformance)/2):null;return{...store,total,resolved,pending,overdue:overdueCount,verification,critical,resolutionRate,dueDatePerformance,assessableDue:assessableDue.length,metDue,avgResolution,avgPendingAge,score,eligible:total>=PERFORMANCE_MIN_FINDINGS,classification:getPerformanceClassification(score,total),findings:rows}}
function reportingBounds(period,start,end,now=new Date()){let from=null,to=new Date(now);to.setHours(23,59,59,999);if(period==='THIS_MONTH')from=new Date(now.getFullYear(),now.getMonth(),1);if(period==='LAST_MONTH'){from=new Date(now.getFullYear(),now.getMonth()-1,1);to=new Date(now.getFullYear(),now.getMonth(),0,23,59,59,999)}if(period==='LAST_30')from=new Date(now.getTime()-29*DAY_MS);if(period==='LAST_90')from=new Date(now.getTime()-89*DAY_MS);if(period==='YTD')from=new Date(now.getFullYear(),0,1);if(period==='CUSTOM'){from=start?new Date(start+'T00:00:00'):null;to=end?new Date(end+'T23:59:59'):to}return{from,to}}

function Badge({type,value}){return <span className={'badge '+type+' '+String(value).toLowerCase()}>{type==='status'?statusName(value):value}</span>}
function PerformanceBadge({item}){return <span className={'performanceBadge '+item.classification.toLowerCase().replaceAll(' ','-')}>{item.classification}</span>}
function StorePerformanceDetails({item,cats,onClose}){const priority={CRITICAL:4,HIGH:3,MEDIUM:2,LOW:1},pending=item.findings.filter(f=>f.status!=='CLOSED').sort((a,b)=>(overdue(b)?1:0)-(overdue(a)?1:0)||(priority[b.priority]||0)-(priority[a.priority]||0)||new Date(a.created_at)-new Date(b.created_at)),parts=[['Resolution Performance',item.resolutionRate,item.dueDatePerformance===null?'100%':'50%'],['Meeting Due Date Performance',item.dueDatePerformance,item.dueDatePerformance===null?'Not yet assessable':'50%']];return <div className="perfModal" role="dialog" aria-modal="true" aria-label={item.store_name+' performance'}><div className="perfDialog"><header><div><span className="eyebrow">{item.store_code} · {item.area}</span><h2>{item.store_name}</h2><p>Store Performance</p></div><button className="iconBtn" onClick={onClose} aria-label="Close"><X/></button></header><div className="perfDetailStats"><Stat label="Total Performance" value={item.score===null?'—':item.score+'%'}/><Stat label="Resolution Performance" value={item.resolutionRate===null?'N/A':Math.round(item.resolutionRate)+'%'} tone="blue"/><Stat label="Meeting Due Date" value={item.dueDatePerformance===null?'N/A':Math.round(item.dueDatePerformance)+'%'} tone="green"/><Stat label="Total Findings" value={item.total}/><Stat label="Resolved" value={item.resolved} tone="green"/><Stat label="Pending" value={item.pending} tone="gold"/><Stat label="Overdue" value={item.overdue} tone="orange"/></div><section className="scoreBreakdown"><div className="sectionHead"><div><span className="eyebrow">Transparent scoring</span><h3>Total Performance Breakdown</h3></div><PerformanceBadge item={item}/></div>{parts.map(([label,value,weight])=><div className="scorePart" key={label}><span>{label}<small>Weight: {weight}</small></span><i><b style={{width:(value===null?0:Math.max(0,Math.min(100,value)))+'%'}}></b></i><strong>{value===null?'N/A':Math.round(value)+' / 100'}</strong></div>)}<div className="finalScore"><span>Total Performance</span><strong>{item.score===null?'—':item.score+' / 100'}</strong></div></section><section className="pendingDetail"><h3>Pending Store Projects</h3>{pending.length?<div className="perfTableWrap"><table className="perfTable compact"><thead><tr><th>Finding</th><th>Category</th><th>Priority</th><th>Status</th><th>Age</th><th>Due Date</th></tr></thead><tbody>{pending.map(f=><tr key={f.id}><td><strong>{f.title}</strong><small>{f.finding_no}</small></td><td>{cats.find(c=>c.id===f.category_id)?.name||'—'}</td><td><Badge type="priority" value={f.priority}/></td><td><Badge type="status" value={f.status}/>{overdue(f)&&<span className="badge overdue">OVERDUE</span>}</td><td>{Math.floor(Math.max(0,(new Date()-new Date(f.created_at))/DAY_MS))} days</td><td>{fmt(f.due_date)}</td></tr>)}</tbody></table></div>:<div className="empty compactEmpty"><CheckCircle2/><h3>No pending findings.</h3></div>}</section></div></div>}
function Toast({toast}){return toast?<div className={'toast '+(toast.error?'error':'')}><CheckCircle2 size={18}/>{toast.text}</div>:null}
function Empty({filtered=false}){return <div className="empty"><CheckCircle2/><h3>{filtered?'No findings match your filters.':'No open findings.'}</h3><p>{filtered?'Try changing or clearing a filter.':'Great — this store currently has no unresolved observations.'}</p></div>}
function Stat({label,value,tone,icon,onClick,active}){
 const body=<><div className="statIcon">{icon}</div><strong>{value}</strong><span>{label}</span></>;
 if(!onClick)return <div className={'stat '+(tone||'')}>{body}</div>;
 return <button type="button" className={'stat tappable '+(tone||'')+(active?' active':'')} onClick={onClick} aria-pressed={!!active}>{body}</button>;
}
function CategoryEditor({cats,onAdd,onRename}){const[name,setName]=useState(''),[editing,setEditing]=useState(null),[draft,setDraft]=useState(''),[busy,setBusy]=useState(false);async function add(){if(!name.trim())return;setBusy(true);try{await onAdd(name.trim());setName('')}finally{setBusy(false)}}async function save(){if(!draft.trim())return;setBusy(true);try{await onRename(editing,draft.trim());setEditing(null);setDraft('')}finally{setBusy(false)}}return <section className="panel categoryEditor"><div className="sectionHead"><div><span className="eyebrow">Shared setup</span><h2>Categories</h2></div><small>{cats.length} active categories</small></div><div className="categoryAdd"><input value={name} onChange={e=>setName(e.target.value)} placeholder="New category name" onKeyDown={e=>e.key==='Enter'&&add()}/><button className="primary" disabled={busy||!name.trim()} onClick={add}><Plus/> Add Category</button></div><div className="categoryList">{cats.map(c=><div key={c.id}>{editing===c.id?<><input value={draft} autoFocus onChange={e=>setDraft(e.target.value)} onKeyDown={e=>e.key==='Enter'&&save()}/><button className="primary mini" onClick={save}>Save</button><button className="secondary mini" onClick={()=>setEditing(null)}>Cancel</button></>:<><strong>{c.name}</strong><span>{c.description||'Used by Store Projects and Store Issues'}</span><button className="secondary mini" onClick={()=>{setEditing(c.id);setDraft(c.name)}}>Edit</button></>}</div>)}</div></section>}

// --- Photo data savers ---------------------------------------------------
// 1) Reuse signed URLs until they nearly expire, so the browser serves repeat
//    views from its own cache instead of downloading the photo again.
// 2) Show small thumbnails in lists; full images only in the viewer.
const SIGNED_TTL=3600,SIGNED_REUSE=55*60*1000,THUMB_MAX=320;
const signedCache=new Map();
try{const raw=sessionStorage.getItem('sn_signed_v1');if(raw){const saved=JSON.parse(raw);for(const key in saved)if(saved[key]&&saved[key].exp>Date.now())signedCache.set(key,saved[key])}}catch{}
function persistSignedCache(){try{const out={};signedCache.forEach((v,k)=>{if(v.exp>Date.now())out[k]=v});sessionStorage.setItem('sn_signed_v1',JSON.stringify(out))}catch{}}
function thumbPathFor(path){return String(path||'').replace(/\.webp$/i,'.t.webp')}
function withThumbs(paths){return (paths||[]).flatMap(p=>[p,thumbPathFor(p)])}
async function signedUrlsFor(paths){
 const list=paths||[],now=Date.now();
 const need=[...new Set(list.filter(p=>p&&!(signedCache.get(p)&&signedCache.get(p).exp>now)))];
 for(let i=0;i<need.length;i+=100){
  const slice=need.slice(i,i+100);
  const{data,error}=await supabase.storage.from('store-findings').createSignedUrls(slice,SIGNED_TTL);
  if(error)throw error;
  slice.forEach((p,idx)=>signedCache.set(p,{url:(data&&data[idx]&&data[idx].signedUrl)||'',exp:Date.now()+SIGNED_REUSE}));
 }
 if(need.length)persistSignedCache();
 return list.map(p=>(signedCache.get(p)||{}).url||'');
}
// Thumbnail URLs, falling back to the full photo for uploads made before thumbnails existed
async function pictureUrls(paths){
 const list=paths||[];
 let urls=[];
 try{urls=await signedUrlsFor(list.map(thumbPathFor))}catch{urls=list.map(()=>'')}
 const missing=[];urls.forEach((u,i)=>{if(!u)missing.push(i)});
 if(missing.length){const full=await signedUrlsFor(missing.map(i=>list[i]));missing.forEach((i,k)=>{urls[i]=full[k]})}
 return urls;
}
async function makeThumb(file){
 try{
  const bitmap=await createImageBitmap(file),scale=Math.min(1,THUMB_MAX/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);
  canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);if(bitmap.close)bitmap.close();
  return await new Promise(r=>canvas.toBlob(r,'image/webp',.65));
 }catch{return null}
}
async function uploadThumb(path,file){
 try{const blob=await makeThumb(file);if(blob)await supabase.storage.from('store-findings').upload(thumbPathFor(path),blob,{contentType:'image/webp'})}catch{}
}

const COMPRESS={maxDim:800,maxKB:80,quality:.7,minQuality:.35};
async function compressImage(file){
 const {maxDim,maxKB,quality:startQuality,minQuality}=COMPRESS;
 if(!file.type.startsWith('image/')||file.size>15*1024*1024)throw new Error('Choose an image under 15 MB.');
 const bitmap=await createImageBitmap(file),scale=Math.min(1,maxDim/Math.max(bitmap.width,bitmap.height));
 const canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);
 canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
 let quality=startQuality,blob=await new Promise(r=>canvas.toBlob(r,'image/webp',quality));
 while(blob&&blob.size>maxKB*1024&&quality>minQuality){quality-=.08;blob=await new Promise(r=>canvas.toBlob(r,'image/webp',quality))}
 if(!blob)throw new Error('Could not process this photo.');
 return new File([blob],file.name.replace(/\.[^.]+$/,'.webp'),{type:'image/webp'});
}

const UPLOAD_LANES=4;
function PhotoPicker({photos,setPhotos,label='Photos',photoType='BEFORE',maxPhotos=5,uploader,onDrop}){
 const cameraInput=useRef(),galleryInput=useRef();
 // With an uploader the picture goes to storage the moment it is taken, so saving later costs nothing.
 async function runUploads(entries){
  const queue=[...entries];
  const lane=async()=>{
   while(queue.length){
    const entry=queue.shift();
    try{
     const path=await uploader(entry);
     setPhotos(current=>current.map(row=>row.id===entry.id?{...row,status:'done',path}:row));
    }catch(error){
     setPhotos(current=>current.map(row=>row.id===entry.id?{...row,status:'failed',error:error.message}:row));
    }
   }
  };
  await Promise.all(Array.from({length:UPLOAD_LANES},lane));
 }
 async function add(files){
  try{
   const available=maxPhotos===null?Infinity:maxPhotos-photos.length;
   if(available<=0)return;
   const next=[];
   for(const file of [...files].slice(0,available)){
    const compressed=await compressImage(file);
    next.push({id:crypto.randomUUID(),file:compressed,url:URL.createObjectURL(compressed),type:photoType,status:uploader?'uploading':'ready'});
   }
   setPhotos(current=>[...current,...next]);
   if(uploader)runUploads(next);
  }catch(error){alert(error.message)}
 }
 function choose(input,files){add(files);input.current.value=''}
 function retry(){
  const failed=photos.filter(row=>row.status==='failed');
  if(!failed.length)return;
  setPhotos(current=>current.map(row=>row.status==='failed'?{...row,status:'uploading'}:row));
  runUploads(failed);
 }
 function remove(entry,index){
  setPhotos(current=>current.filter((_,position)=>position!==index));
  if(onDrop)onDrop(entry);
 }
 const uploaded=photos.filter(row=>row.status==='done').length,failed=photos.filter(row=>row.status==='failed').length,inFlight=photos.filter(row=>row.status==='uploading').length;
 return <div><label>{label} <small>({photos.length}{maxPhotos===null?' selected · no app limit':'/'+maxPhotos}, compressed before upload)</small></label>
  <div className="photoActions"><button type="button" className="secondary" onClick={()=>cameraInput.current.click()}><Camera/> Take Photo</button><button type="button" className="secondary" onClick={()=>galleryInput.current.click()}><ImagePlus/> Upload from Gallery</button>
   <input ref={cameraInput} hidden type="file" accept="image/*" capture="environment" onChange={event=>choose(cameraInput,event.target.files)}/>
   <input ref={galleryInput} hidden type="file" accept="image/*" multiple onChange={event=>choose(galleryInput,event.target.files)}/></div>
  {uploader&&photos.length>0&&<div className={'uploadBar'+(failed?' failed':inFlight?' busy':' ready')}>
   {failed?<><AlertTriangle/><span>{failed} picture{failed===1?'':'s'} failed to upload</span><button type="button" className="secondary" onClick={retry}><RefreshCw/> Retry</button></>
    :inFlight?<><RefreshCw className="spin"/><span>Uploading {uploaded} of {photos.length}…</span></>
    :<><CheckCircle2/><span>{uploaded} of {photos.length} uploaded · saving will be instant</span></>}
  </div>}
  <div className="photoStrip">{photos.map((photo,index)=><div className={'photoPreview'+(photo.status?' s-'+photo.status:'')} key={photo.id||photo.url}>
   <img src={photo.url}/>
   {photo.status==='uploading'&&<span className="photoFlag up">↑</span>}
   {photo.status==='done'&&<span className="photoFlag ok">✓</span>}
   {photo.status==='failed'&&<span className="photoFlag bad">!</span>}
   <button type="button" aria-label="Remove photo" onClick={()=>remove(photo,index)}><X/></button>
  </div>)}</div>
 </div>;
}

function FindingCard({f,onOpen,stores,cats,people}){const store=stores.find(x=>x.id===f.store_id),cat=cats.find(x=>x.id===f.category_id),person=people.find(x=>x.id===f.assigned_to);return <button className="findingCard" onClick={()=>onOpen(f)}><div className={'thumb '+f.priority.toLowerCase()}><ClipboardList/></div><div className="findingMain"><div className="eyebrow">{store?.store_name}</div><h3>{f.title}</h3><p>{cat?.name} · {f.finding_no}</p><div className="badges"><Badge type="priority" value={f.priority}/><Badge type="status" value={f.status}/>{overdue(f)&&<span className="badge overdue">OVERDUE</span>}</div><small>Observed {fmt(f.date_observed)} · {person?.full_name||'Unassigned'}</small></div><ChevronRight className="chev"/></button>}

function AddFinding({stores,cats,people,access,defaultStore,onClose,onSave,notify}){
 const saved=JSON.parse(localStorage.getItem('storeNotesDraft')||'{}');
 const firstStore=defaultStore||saved.store_id||stores[0]?.id;const areaManagerFor=storeId=>people.find(p=>p.role==='area_manager'&&access.some(a=>a.user_id===p.id&&a.store_id===storeId));
 const [form,setForm]=useState({store_id:firstStore,title:saved.title||'',description:saved.description||'',category_id:saved.category_id||cats[0]?.id,priority:saved.priority||'MEDIUM',assigned_to:areaManagerFor(firstStore)?.id||'',due_date:saved.due_date||'',date_observed:new Date().toISOString().slice(0,10)}),[photos,setPhotos]=useState([]),[saving,setSaving]=useState(false);
 const submitting=useRef(false);
 useEffect(()=>{localStorage.setItem('storeNotesDraft',JSON.stringify(form))},[form]);
 const set=(k,v)=>setForm(x=>({...x,[k]:v}));
 async function submit(e){e.preventDefault();if(!form.title.trim()||!form.description.trim()||!form.store_id){notify('Please complete the store, title, and observation.',true);return}if(!form.assigned_to){notify('This store has no Area Manager assignment. Update store access before creating the finding.',true);return}if(submitting.current)return;submitting.current=true;setSaving(true);try{await onSave(form,photos);localStorage.removeItem('storeNotesDraft');onClose()}catch(err){notify(err.message||'Finding could not be saved.',true)}finally{submitting.current=false;setSaving(false)}}
 function changeStore(storeId){const am=areaManagerFor(storeId);setForm(x=>({...x,store_id:storeId,assigned_to:am?.id||''}))}
 return <div className="sheetWrap"><div className="sheet"><header><button className="iconBtn" onClick={onClose}><X/></button><div><span className="eyebrow">Quick capture</span><h2>Add Store Project</h2></div></header><form onSubmit={submit}><div className="field"><label>Store</label><select value={form.store_id} onChange={e=>changeStore(e.target.value)}>{stores.map(s=><option value={s.id} key={s.id}>{s.store_name}</option>)}</select></div><div className="field"><label>Assigned Area Manager</label><input className="autoAssigned" readOnly value={people.find(p=>p.id===form.assigned_to)?.full_name||'No Area Manager assigned'}/><small>Automatically selected from this store’s access assignment.</small></div><div className="field"><label>Category</label><select value={form.category_id} onChange={e=>set('category_id',e.target.value)}>{cats.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></div><div className="field"><label>Priority</label><div className="segmented">{['LOW','MEDIUM','HIGH','CRITICAL'].map(p=><button type="button" className={form.priority===p?'active '+p.toLowerCase():''} onClick={()=>set('priority',p)} key={p}>{p}</button>)}</div></div><div className="field"><label>Title</label><input maxLength="120" value={form.title} onChange={e=>set('title',e.target.value)} placeholder="What needs attention?"/></div><div className="field"><label>Observation</label><textarea rows="4" value={form.description} onChange={e=>set('description',e.target.value)} placeholder="Describe what you found and where…"/></div><div className="field"><label>Due date</label><input type="date" value={form.due_date} onChange={e=>set('due_date',e.target.value)}/></div><PhotoPicker photos={photos} setPhotos={setPhotos}/><button className="primary submit" disabled={saving}>{saving?'Saving…':'Save Store Project'}</button></form></div></div>
}

function SendManyPage({stores,cats,people,access,onSend,notify}){
 const[selected,setSelected]=useState([]),[q,setQ]=useState(''),[photos,setPhotos]=useState([]),[saving,setSaving]=useState(false),[form,setForm]=useState({title:'',description:'',category_id:cats[0]?.id||'',priority:'MEDIUM',due_date:'',date_observed:new Date().toISOString().slice(0,10)});
 const submitting=useRef(false);
 const set=(k,v)=>setForm(x=>({...x,[k]:v})),shown=stores.filter(s=>!q||s.store_name.toLowerCase().includes(q.toLowerCase())||s.store_code.toLowerCase().includes(q.toLowerCase())||String(s.area||'').toLowerCase().includes(q.toLowerCase())),areaManagerFor=id=>people.find(p=>p.role==='area_manager'&&access.some(a=>a.user_id===p.id&&a.store_id===id)),readyStores=stores.filter(s=>areaManagerFor(s.id));
 function toggle(id){setSelected(x=>x.includes(id)?x.filter(v=>v!==id):[...x,id])}
 async function submit(e){e.preventDefault();if(!selected.length){notify('Select at least one recipient store.',true);return}if(!form.title.trim()||!form.description.trim()){notify('Complete the title and observation.',true);return}const missing=selected.map(id=>stores.find(s=>s.id===id)).filter(s=>!areaManagerFor(s.id));if(missing.length){notify('Assign an Area Manager first: '+missing.map(s=>s.store_name).join(', '),true);return}if(submitting.current)return;submitting.current=true;setSaving(true);try{await onSend(selected,form,photos);setSelected([]);setPhotos([]);setForm(x=>({...x,title:'',description:'',due_date:''}))}catch(err){notify(err.message||'The notes could not be sent.',true)}finally{submitting.current=false;setSaving(false)}}
 return <main className="content"><div className="pageTitle"><div><span className="eyebrow">Regional Manager</span><h1>Send Note to Many Stores</h1><p>Create one note with the same photos, then send an independent finding to every selected store.</p></div><div className="sendManyCount"><CheckCircle2/><strong>{selected.length}</strong><span>Selected</span></div></div><div className="notice entryNotice"><ShieldCheck/><p>Every selected store receives a separate finding and must complete the normal workflow: Area Manager acknowledges, Store Manager confirms with a photo, and Regional Manager validates.</p></div><form className="sendManyLayout" onSubmit={submit}><section className="panel sendManyForm"><h2>Shared Note Details</h2><div className="row2"><div className="field"><label>Category</label><select value={form.category_id} onChange={e=>set('category_id',e.target.value)}>{cats.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></div><div className="field"><label>Due date</label><input type="date" value={form.due_date} onChange={e=>set('due_date',e.target.value)}/></div></div><div className="field"><label>Priority</label><div className="segmented">{['LOW','MEDIUM','HIGH','CRITICAL'].map(p=><button type="button" className={form.priority===p?'active '+p.toLowerCase():''} onClick={()=>set('priority',p)} key={p}>{p}</button>)}</div></div><div className="field"><label>Title</label><input maxLength="120" value={form.title} onChange={e=>set('title',e.target.value)} placeholder="What must the selected stores accomplish?"/></div><div className="field"><label>Observation / Instruction</label><textarea rows="5" value={form.description} onChange={e=>set('description',e.target.value)} placeholder="Enter the same instruction for all recipient stores…"/></div><PhotoPicker photos={photos} setPhotos={setPhotos} label="Shared photos"/><button className="primary submit" disabled={saving||!selected.length}>{saving?'Sending to '+selected.length+' stores…':'Send Note to '+selected.length+' Store'+(selected.length===1?'':'s')}</button></section><section className="panel recipientPanel"><div className="sectionHead"><div><span className="eyebrow">Required recipients</span><h2>Select Stores</h2></div><small>{selected.length} of {stores.length}</small></div><div className="recipientTools"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search store, ID, or area"/></div><button type="button" className="secondary mini" onClick={()=>setSelected(readyStores.map(s=>s.id))}>Select all</button><button type="button" className="secondary mini" onClick={()=>setSelected([])}>Clear</button></div><div className="recipientList">{shown.map(s=>{const am=areaManagerFor(s.id),checked=selected.includes(s.id);return <label className={'recipientStore '+(checked?'checked':'')+' '+(!am?'disabled':'')} key={s.id}><input type="checkbox" checked={checked} disabled={!am||saving} onChange={()=>toggle(s.id)}/><span className="recipientTick"><CheckCircle2/></span><div><strong>{s.store_name}</strong><small>{s.store_code} · {s.area} · {am?'Area Manager: '+am.full_name:'No Area Manager assigned'}</small></div></label>})}</div></section></form></main>
}

function SubstandardStatus({status}){return <span className={'substandardStatus '+String(status||'OPEN').toLowerCase()}>{status==='DONE'?'FIXED / DONE':'OPEN'}</span>}

const SUBSTANDARD_CATEGORIES=[['BUFFER','Buffer'],['AISLE','Aisle'],['DISPLAY','Display'],['SHELF_TAG','Shelf Tag'],['OTHER','Others']];
const SUBSTANDARD_NOTES={BUFFER:['Disorganized Buffer','Buffer is too high'],AISLE:['Too many boxes on aisle','Aisle is messy','Too many obstructions: Ladder / L-cart'],DISPLAY:['Limited Display on Shelves','Firing Squad Display','Not following RS'],SHELF_TAG:['No Shelf Tag','Wrong Shelf Tag','Blurred Shelf Tag'],OTHER:[]};
const substandardCategoryName=value=>SUBSTANDARD_CATEGORIES.find(([id])=>id===value)?.[1]||'Others';
const inferSubstandardCategory=remark=>{const normalized=String(remark||'').toLowerCase().replace(/[^a-z0-9]/g,'');if(normalized.includes('noshelftag')||normalized.includes('nosheltag')||normalized.includes('noselftag'))return'SHELF_TAG';if(normalized.includes('limiteddisplayonshel')||normalized.includes('limiteddisplayshel'))return'DISPLAY';return'OTHER'};
const getSubstandardCategory=row=>row.category||inferSubstandardCategory(row.remark);
const substandardFolder=value=>({BUFFER:'buffer',AISLE:'aisle',DISPLAY:'display',SHELF_TAG:'shelf-tag',OTHER:'other'}[value]||'other');
const SUBSTANDARD_PHOTO_TTL_DAYS=7;
const SUBSTANDARD_VISIT_WATCH=30,SUBSTANDARD_VISIT_ALERT=55;
const SUBSTANDARD_BACKLOG_WATCH=20,SUBSTANDARD_BACKLOG_ALERT=40;
const visitLevel=count=>count>=SUBSTANDARD_VISIT_ALERT?'alert':count>=SUBSTANDARD_VISIT_WATCH?'watch':'';
const backlogLevel=count=>count>=SUBSTANDARD_BACKLOG_ALERT?'alert':count>=SUBSTANDARD_BACKLOG_WATCH?'watch':'';
const localDayKey=value=>{const d=new Date(value);return isNaN(d)?'':new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Asia/Manila'}).format(d)};
const countSubstandardDates=rows=>new Set((rows||[]).map(row=>localDayKey(row.created_at)).filter(Boolean)).size;
const fmtTime=d=>d?new Intl.DateTimeFormat('en-PH',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Manila'}).format(new Date(d)):'—';
const substandardGroupKey=row=>[row.store_id,getSubstandardCategory(row),localDayKey(row.created_at)].join('|');
// Same store + category + calendar day are one folder row, however many times it was saved and whatever the remarks
function groupSubstandards(rows){
 const map=new Map();
 for(const row of rows||[]){const key=substandardGroupKey(row);if(!map.has(key))map.set(key,{key,members:[]});map.get(key).members.push(row)}
 return [...map.values()].map(({key,members})=>{
  const sorted=[...members].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)),lead=sorted[0],earliest=sorted[sorted.length-1];
  const allDone=sorted.every(row=>row.status==='DONE'),officers=[...new Set(sorted.map(row=>String(row.officers_on_duty||'').trim()).filter(Boolean))].join(', ');
  const remarks=[...new Set(sorted.map(row=>String(row.remark||'').trim()).filter(Boolean))];
  const resolved=sorted.map(row=>row.resolved_at).filter(Boolean).sort();
  const allAcked=sorted.every(row=>row.acknowledged_at),ackStamps=sorted.map(row=>row.acknowledged_at).filter(Boolean).sort();
  return {...lead,_group:true,_key:key,_members:sorted,_ids:sorted.map(row=>row.id),_entries:sorted.length,_remarks:remarks,_firstAt:earliest.created_at,_lastAt:lead.created_at,officers_on_duty:officers||lead.officers_on_duty,status:allDone?'DONE':'OPEN',resolved_at:allDone?resolved[resolved.length-1]||null:null,acknowledged_at:allAcked?ackStamps[ackStamps.length-1]||null:null,acknowledged_by:allAcked?lead.acknowledged_by:null,_ackPending:sorted.filter(row=>!row.acknowledged_at).length};
 }).sort((a,b)=>new Date(b._lastAt)-new Date(a._lastAt));
}
const substandardIds=item=>item&&item._ids&&item._ids.length?item._ids:item&&item.id?[item.id]:[];

function AddSubstandard({stores,onClose,onSave,notify}){
 const recordId=useRef(crypto.randomUUID());
 const[form,setForm]=useState({store_id:'',category:'',remark:'',officers_on_duty:''}),[photos,setPhotos]=useState([]),[saving,setSaving]=useState(false),[pendingSwitch,setPendingSwitch]=useState(null);
 const submitting=useRef(false),set=(key,value)=>setForm(current=>({...current,[key]:value}));
 const uploaded=photos.filter(row=>row.status==='done'),failed=photos.filter(row=>row.status==='failed').length,inFlight=photos.filter(row=>row.status==='uploading').length;
 // Each picture lands in storage as it is taken, under the id this record will be saved with.
 async function uploader(entry){
  if(!supabase)return '';
  if(!form.store_id)throw new Error('Select the store first.');
  const path=form.store_id+'/substandard/'+recordId.current+'/'+entry.id+'.webp';
  const{error}=await supabase.storage.from('store-findings').upload(path,entry.file,{contentType:'image/webp'});
  if(error)throw error;
  await uploadThumb(path,entry.file);
  return path;
 }
 async function discard(list){
  const paths=(list||[]).map(row=>row.path).filter(Boolean);
  if(!paths.length||!supabase)return;
  try{await supabase.storage.from('store-findings').remove(withThumbs(paths))}catch{}
 }
 function dropOne(entry){discard([entry])}
 function applySwitch(field,value){
  if(field==='category')setForm(current=>({...current,category:value,remark:''}));
  else set('remark',value);
 }
 function requestSwitch(field,value){
  if(field==='category'&&value===form.category)return;
  if(field==='remark'&&value===form.remark)return;
  if(photos.length)setPendingSwitch({field,value});
  else applySwitch(field,value);
 }
 async function saveThenSwitch(){
  const next=pendingSwitch;
  const ok=await doSave();
  if(!ok)return;
  setPendingSwitch(null);
  if(next)applySwitch(next.field,next.value);
 }
 function moveThenSwitch(){
  const next=pendingSwitch;setPendingSwitch(null);
  if(next)applySwitch(next.field,next.value);
 }
 async function doSave(){
  if(!form.store_id||!form.category||!form.remark.trim()||!form.officers_on_duty.trim()){notify('Complete the store, BADS category, remark, and officers on duty.',true);return false}
  if(!photos.length){notify('Upload at least one picture of the substandard condition.',true);return false}
  if(failed){notify(failed+' picture'+(failed===1?'':'s')+' failed to upload. Retry or remove them first.',true);return false}
  if(inFlight){notify('Still uploading. The Save button unlocks the moment the last picture lands.',true);return false}
  if(submitting.current)return false;
  submitting.current=true;setSaving(true);
  try{
   await onSave(form,uploaded,recordId.current);
   photos.forEach(photo=>URL.revokeObjectURL(photo.url));
   setPhotos([]);recordId.current=crypto.randomUUID();
   setForm(current=>({...current,category:'',remark:''}));
   notify('Saved. The store stays selected so you can continue with another category.');
   return true;
  }catch(error){notify(error.message||'Substandard finding could not be saved.',true);return false}
  finally{submitting.current=false;setSaving(false)}
 }
 async function closeSheet(){
  if(photos.length&&!confirm('Discard '+photos.length+' picture'+(photos.length===1?'':'s')+' that have not been saved?'))return;
  await discard(photos);
  photos.forEach(photo=>URL.revokeObjectURL(photo.url));
  onClose();
 }
 const suggestions=SUBSTANDARD_NOTES[form.category]||[];
 const switchTarget=pendingSwitch?(pendingSwitch.field==='category'?substandardCategoryName(pendingSwitch.value):'"'+pendingSwitch.value+'"'):'';
 return <div className="sheetWrap"><div className="sheet"><header><button className="iconBtn" onClick={closeSheet}><X/></button><div><span className="eyebrow">Store evaluation</span><h2>Add Substandard Finding</h2></div></header>
  <form onSubmit={event=>{event.preventDefault();doSave()}}>
   <div className="notice entryNotice"><AlertTriangle/><p>Pictures upload as you take them, so saving is instant. The store stays selected after each save.</p></div>
   <div className="field"><label>Store</label>
    <select value={form.store_id} onChange={event=>set('store_id',event.target.value)} disabled={photos.length>0} required><option value="" disabled>Select Store</option>{stores.map(store=><option value={store.id} key={store.id}>{store.store_code} · {store.store_name}</option>)}</select>
    {photos.length>0&&<small>Remove the pictures to change store — they are already filed under this store.</small>}</div>
   <div className="field"><label>BADS Category</label>
    <div className="chipRow">{SUBSTANDARD_CATEGORIES.map(([value,label])=><button type="button" key={value} className={'pickChip'+(form.category===value?' active':'')} disabled={!form.store_id} onClick={()=>requestSwitch('category',value)}>{label}</button>)}</div></div>
   {form.category&&suggestions.length>0&&<div className="field"><label>Suggested Note / Remark</label>
    <div className="chipRow">{suggestions.map(note=><button type="button" key={note} className={'pickChip'+(form.remark===note?' active':'')} onClick={()=>requestSwitch('remark',note)}>{note}</button>)}</div></div>}
   <div className="field"><label>Note / Remark</label><textarea rows="3" maxLength="2000" value={form.remark} onChange={event=>set('remark',event.target.value)} disabled={!form.category} placeholder={form.category==='OTHER'?'Enter the substandard condition manually…':'Tap a suggestion above or type your own…'}/></div>
   <div className="field"><label>Store officers on duty</label><input maxLength="500" value={form.officers_on_duty} onChange={event=>set('officers_on_duty',event.target.value)} placeholder="Enter the names of officers on duty"/></div>
   <div className="autoStamp"><Clock3/><div><strong>Date and time</strong><span>Automatically stamped when saved</span></div></div>
   <PhotoPicker photos={photos} setPhotos={setPhotos} label="Evidence pictures required" photoType="SUBSTANDARD" maxPhotos={12} uploader={uploader} onDrop={dropOne}/>
   {pendingSwitch&&<div className="switchPrompt"><p><strong>Save {photos.length} {substandardCategoryName(form.category)} picture{photos.length===1?'':'s'} first?</strong> You are switching to {switchTarget}.</p>
    <div className="stack"><button type="button" className="primary" disabled={saving||!!inFlight} onClick={saveThenSwitch}>Save them first</button><button type="button" className="secondary" onClick={moveThenSwitch}>Move them to {switchTarget}</button><button type="button" className="secondary" onClick={()=>setPendingSwitch(null)}>Cancel</button></div></div>}
   <button className="primary submit" disabled={saving||!!inFlight||!!failed}>{saving?'Saving…':inFlight?'Uploading '+uploaded.length+' of '+photos.length+'…':failed?'Retry the failed pictures':'Save & Continue This Store'}</button>
  </form></div></div>;
}

function EditSubstandard({item,store,onClose,onSave,notify}){
 const[form,setForm]=useState({category:getSubstandardCategory(item),remark:item.remark||'',officers_on_duty:item.officers_on_duty||''}),[existing,setExisting]=useState([]),[removed,setRemoved]=useState([]),[photos,setPhotos]=useState([]),[loading,setLoading]=useState(true),[saving,setSaving]=useState(false),submitting=useRef(false),set=(key,value)=>setForm(x=>({...x,[key]:value}));
 useEffect(()=>{let cancelled=false;if(!supabase){setLoading(false);return}supabase.from('substandard_photos').select('*').eq('substandard_id',item.id).order('created_at').then(async({data,error})=>{if(error)throw error;const rows=data||[];if(!rows.length)return [];const urls=await pictureUrls(rows.map(row=>row.storage_path));return rows.map((row,index)=>({...row,url:urls[index]||''}))}).then(rows=>{if(!cancelled)setExisting(rows||[])}).catch(error=>!cancelled&&notify(error.message,true)).finally(()=>{if(!cancelled)setLoading(false)});return()=>{cancelled=true}},[item.id]);
 function removeExisting(photo){setExisting(rows=>rows.filter(row=>row.id!==photo.id));setRemoved(rows=>[...rows,photo])}
 async function submit(e){e.preventDefault();if(!form.category||!form.remark.trim()||!form.officers_on_duty.trim()){notify('Complete the BADS category, remark, and officers on duty.',true);return}if(existing.length+photos.length===0){notify('Keep or add at least one evidence picture.',true);return}if(submitting.current)return;submitting.current=true;setSaving(true);try{await onSave(form,photos,removed);onClose()}catch(error){notify(error.message||'Substandard finding could not be updated.',true)}finally{submitting.current=false;setSaving(false)}}
 const suggestions=SUBSTANDARD_NOTES[form.category]||[];
 return <div className="sheetWrap"><div className="sheet"><header><button className="iconBtn" onClick={onClose}><X/></button><div><span className="eyebrow">Regional Manager</span><h2>Edit Substandard Finding</h2></div></header><form onSubmit={submit}><div className="field"><label>Store</label><input className="autoAssigned" readOnly value={(store?.store_code||'')+' · '+(store?.store_name||'Unknown store')}/><small>The store and original date remain unchanged to preserve record integrity.</small></div>{(item._remarks||[]).length>1&&<div className="notice"><AlertTriangle/><p>This row merges {item._entries} entries with {item._remarks.length} different remarks. The BADS category and officers apply to all of them; the remark below changes only the most recent entry.</p></div>}<div className="field"><label>BADS Category</label><select value={form.category} onChange={e=>setForm(x=>({...x,category:e.target.value,remark:''}))}>{SUBSTANDARD_CATEGORIES.map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></div>{form.category!=='OTHER'&&<div className="field"><label>Suggested Note / Remark</label><select value={suggestions.includes(form.remark)?form.remark:''} onChange={e=>set('remark',e.target.value)}><option value="">Select a suggested remark or type your own</option>{suggestions.map(note=><option value={note} key={note}>{note}</option>)}</select></div>}<div className="field"><label>Note / Remark</label><textarea rows="5" maxLength="2000" value={form.remark} onChange={e=>set('remark',e.target.value)} required/></div><div className="field"><label>Store officers on duty</label><input maxLength="500" value={form.officers_on_duty} onChange={e=>set('officers_on_duty',e.target.value)} required/></div><div><label>Current evidence pictures <small>({existing.length} kept{removed.length?' · '+removed.length+' marked for deletion':''})</small></label>{loading?<p className="hint">Loading pictures…</p>:existing.length?<div className="photoStrip">{existing.map(photo=><div className="photoPreview" key={photo.id}><img src={photo.url}/><button type="button" aria-label="Delete existing picture" onClick={()=>removeExisting(photo)}><Trash2/></button></div>)}</div>:<p className="hint">No existing pictures will remain.</p>}</div><PhotoPicker photos={photos} setPhotos={setPhotos} label="Add more evidence pictures" photoType="SUBSTANDARD" maxPhotos={12}/><button className="primary submit" disabled={saving||loading}>{saving?'Saving pictures and changes…':'Save Changes'}</button></form></div></div>
}

function SubstandardDetail({item,stores,user,onBack,onComment,onStatus,onEdit,onDelete,onAcknowledge,notify}){
 const[comments,setComments]=useState([]),[gallery,setGallery]=useState([]),[viewer,setViewer]=useState(null),[comment,setComment]=useState(''),[busy,setBusy]=useState(false),store=stores.find(s=>s.id===item.store_id);
 const detailIds=substandardIds(item),detailKey=detailIds.join('|');
 useEffect(()=>{let cancelled=false;if(!supabase)return;(async()=>{const[{data:commentRows,error:commentError},{data:photos,error:photoError}]=await Promise.all([supabase.from('substandard_comments').select('*,profiles(full_name,role)').in('substandard_id',detailIds).order('created_at'),supabase.from('substandard_photos').select('*').in('substandard_id',detailIds).order('created_at')]);if(commentError)throw commentError;if(photoError)throw photoError;if(!cancelled)setComments(commentRows||[]);if(photos?.length){const thumbs=await pictureUrls(photos.map(photo=>photo.storage_path)),fulls=await signedUrlsFor(photos.map(photo=>photo.purged_at?thumbPathFor(photo.storage_path):photo.storage_path));if(!cancelled)setGallery(photos.map((photo,index)=>({...photo,url:thumbs[index]||fulls[index]||'',fullUrl:fulls[index]||thumbs[index]||''})).filter(photo=>photo.url))}else if(!cancelled)setGallery([])})().catch(error=>!cancelled&&notify(error.message,true));return()=>{cancelled=true}},[detailKey,item._photoVersion]);
 async function add(){if(!comment.trim())return;setBusy(true);try{await onComment(item,comment.trim());setComments(x=>[...x,{id:crypto.randomUUID(),comment:comment.trim(),created_at:new Date().toISOString(),profiles:{full_name:user.full_name,role:user.role}}]);setComment('')}catch(error){notify(error.message,true)}finally{setBusy(false)}}
 async function change(status){const prompt=status==='DONE'?'Mark this substandard finding as Fixed / Done? No confirmation picture is required.':'Reopen this substandard finding?';if(!confirm(prompt))return;setBusy(true);try{await onStatus(item,status)}catch(error){notify(error.message,true)}finally{setBusy(false)}}
 return <><main className="content detail substandardDetail"><button className="back" onClick={onBack}><ArrowLeft/> Back to substandard findings</button><div className="detailHead"><div><span className="eyebrow">{store?.store_code} · {store?.store_name}</span><h1>Substandard Finding</h1><div className="badges"><span className="badge">{substandardCategoryName(getSubstandardCategory(item))}</span><SubstandardStatus status={item.status}/></div></div><div className="substandardHeadSide"><div className="substandardTimestamp"><Clock3/><span>Recorded {fmtDateTime(item._firstAt||item.created_at)}{item._entries>1?' · '+item._entries+' entries merged':''}</span></div>{user.role==='regional_manager'&&<div className="detailActions"><button className="secondary" onClick={onEdit}><Pencil/> Edit</button><button className="secondary danger" onClick={onDelete}><Trash2/> Delete</button></div>}</div></div><div className="detailGrid"><section className="panel"><h2>Remark{(item._remarks||[]).length>1?'s':''}</h2>{(item._remarks||[item.remark]).map(text=><p className="observation" key={text}>{text}</p>)}<dl><div><dt>BADS Category</dt><dd>{substandardCategoryName(getSubstandardCategory(item))}</dd></div><div><dt>Store officers on duty</dt><dd>{item.officers_on_duty}</dd></div><div><dt>Date and time</dt><dd>{fmtDateTime(item.created_at)}</dd></div><div><dt>Status</dt><dd><SubstandardStatus status={item.status}/></dd></div><div><dt>Fixed / Done</dt><dd>{fmtDateTime(item.resolved_at)}</dd></div><div><dt>Area Manager acknowledged</dt><dd>{item.acknowledged_at?fmtDateTime(item.acknowledged_at):(item._ackPending>1?item._ackPending+' entries not yet acknowledged':'Not yet')}</dd></div></dl></section><section className="panel actionPanel">{user.role==='area_manager'&&!item.acknowledged_at&&<div className="ackBox"><p>This finding has not been acknowledged yet.</p><button className="primary" disabled={busy} onClick={async()=>{setBusy(true);try{await onAcknowledge(item)}catch(error){notify(error.message,true)}finally{setBusy(false)}}}><CheckCircle2/> Acknowledge as Area Manager</button></div>}{item.acknowledged_at&&<div className="ackBox done"><CheckCircle2/><p>Acknowledged by the Area Manager {fmtDateTime(item.acknowledged_at)}</p></div>}{user.role!=='area_manager'&&!item.acknowledged_at&&<div className="ackBox wait"><AlertTriangle/><p>Waiting for Area Manager acknowledgement.</p></div>}<h2>Store action</h2>{item.status==='OPEN'&&user.role==='store_manager'?(item.acknowledged_at?<button className="primary" disabled={busy} onClick={()=>change('DONE')}><CheckCircle2/> Mark Fixed / Done</button>:<><button className="primary" disabled title="Waiting for Area Manager acknowledgement"><CheckCircle2/> Mark Fixed / Done</button><p className="hint gateHint">{item._ackPending>1?'Your Area Manager has acknowledged part of this record ('+(item._entries-item._ackPending)+' of '+item._entries+'). It can be marked Fixed / Done once all entries are acknowledged.':'Your Area Manager has not acknowledged this finding yet. It can be marked Fixed / Done once they do.'}</p></>):item.status==='DONE'&&user.role==='regional_manager'?<button className="secondary" disabled={busy} onClick={()=>change('OPEN')}><RefreshCw/> Reopen Finding</button>:<p className="hint">{item.status==='DONE'?'The store marked this item Fixed / Done.':'Waiting for the Store Manager to correct the condition and mark it Fixed / Done.'}</p>}<p className="hint">The store may add a comment. No completion picture is required for this simplified workflow.</p></section></div><section className="panel photosPanel"><h2>{substandardCategoryName(getSubstandardCategory(item))} Evidence Pictures ({gallery.length})</h2>{gallery.length?<div className="recordGallery">{gallery.map((photo,index)=><button key={photo.id} onClick={()=>setViewer(index)} aria-label={'Open evidence picture '+(index+1)}><img src={photo.url} loading="lazy" alt={'Substandard condition '+(index+1)}/><span>Picture {index+1}</span></button>)}</div>:<div className="photoEmpty"><ImagePlus/><p>No picture is available.</p></div>}{gallery.some(photo=>photo.purged_at)&&<p className="hint">Full-size pictures older than {SUBSTANDARD_PHOTO_TTL_DAYS} days were cleared to save storage. The kept thumbnails, the remark and the picture counts remain as the permanent record.</p>}</section><section className="panel"><h2>Comments</h2><div className="commentBox"><textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Add a store response or update…"/><button className="primary" disabled={busy||!comment.trim()} onClick={add}><MessageSquare/> Add comment</button></div><div className="timeline">{comments.map(row=><div className="event" key={row.id}><span></span><div><strong>{row.profiles?.full_name||'Store Notes user'}</strong><p>{row.comment}</p><small>{fmtDateTime(row.created_at)}</small></div></div>)}</div>{!comments.length&&<p className="hint">No comments yet.</p>}</section></main>{viewer!==null&&gallery[viewer]&&<div className="imageViewer" role="dialog" aria-modal="true"><button className="viewerClose" onClick={()=>setViewer(null)} aria-label="Close photo"><X/></button><button className="viewerPrev" onClick={()=>setViewer((viewer-1+gallery.length)%gallery.length)} aria-label="Previous photo"><ArrowLeft/></button><img src={gallery[viewer].fullUrl||gallery[viewer].url} alt={'Substandard evidence '+(viewer+1)}/><button className="viewerNext" onClick={()=>setViewer((viewer+1)%gallery.length)} aria-label="Next photo"><ChevronRight/></button><div className="viewerCaption">{substandardCategoryName(getSubstandardCategory(item))} · picture {viewer+1} of {gallery.length}{gallery[viewer].purged_at?' · thumbnail kept, full picture cleared':''}</div></div>}</>
}

const kpiBand=score=>score===null?'none':score>=90?'excellent':score>=75?'good':'weak';
const kpiBandName=score=>score===null?'No data':score>=90?'Excellent':score>=75?'Good':'Needs attention';
// Export a panel as PNG without any external library: clone it into an SVG foreignObject,
// inline the app's own stylesheet, then paint that onto a canvas.
function downloadSheet(head,rows,filename){
 const cell=value=>'"'+String(value??'').replaceAll('"','""')+'"';
 const csv='\uFEFF'+[head,...rows].map(row=>row.map(cell).join(',')).join('\r\n');
 const link=document.createElement('a'),url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
 link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),5000);
}
const overdueDays=f=>f.due_date?Math.max(0,Math.floor((Date.now()-new Date(f.due_date+'T23:59:59').getTime())/86400000)):'';
async function exportNodeToPng(node,filename){
 if(!node)throw new Error('Nothing to export.');
 let css='';
 for(const sheet of document.styleSheets){try{for(const rule of sheet.cssRules)css+=rule.cssText+' '}catch{}}
 css+='.findingsTableWrap{overflow:visible!important}.categoryMatrix{box-shadow:none!important;margin:0!important}';
 const widths=[node.scrollWidth,...[...node.querySelectorAll('*')].map(el=>el.scrollWidth+(el.offsetLeft||0))];
 const width=Math.ceil(Math.max(...widths))+40,height=Math.ceil(node.scrollHeight)+40;
 const clone=node.cloneNode(true);
 clone.querySelectorAll('[data-export-hide]').forEach(el=>el.remove());
 clone.setAttribute('style','width:'+(width-40)+'px;margin:0;box-shadow:none');
 const markup=new XMLSerializer().serializeToString(clone);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"><foreignObject x="0" y="0" width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="padding:20px;background:#ffffff;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif"><style><![CDATA['+css.split(']]>').join(']]]]><![CDATA[>')+']]></style>'+markup+'</div></foreignObject></svg>';
 const image=new Image();
 await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(new Error('The picture could not be rendered on this browser.'));image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
 const scale=2,canvas=document.createElement('canvas');
 canvas.width=width*scale;canvas.height=height*scale;
 const context=canvas.getContext('2d');
 context.scale(scale,scale);context.fillStyle='#ffffff';context.fillRect(0,0,width,height);
 context.drawImage(image,0,0);
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
 if(!blob)throw new Error('The picture could not be saved.');
 const link=document.createElement('a'),url=URL.createObjectURL(blob);
 link.href=url;link.download=filename;document.body.appendChild(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),5000);
}
const CATEGORY_COLORS={BUFFER:'#3f6f9c',AISLE:'#d9a318',DISPLAY:'#7a5ea7',SHELF_TAG:'#2f7d54',OTHER:'#8a9a91'};
function CategoryKpiMatrix({rows:allRows,stores,pictureCounts}){
 const[metric,setMetric]=useState('completion'),[rankCategory,setRankCategory]=useState('ALL'),[range,setRange]=useState('ALL'),[exporting,setExporting]=useState(false),panelRef=useRef();
 const rows=filterRange(allRows,range);
 const data=stores.map(store=>{
  const storeRows=rows.filter(row=>row.store_id===store.id),cells={};
  let pictures=0,donePictures=0;
  for(const[value] of SUBSTANDARD_CATEGORIES){
   const categoryRows=storeRows.filter(row=>getSubstandardCategory(row)===value);
   const cellPictures=categoryRows.reduce((sum,row)=>sum+(pictureCounts[row.id]||0),0);
   const cellDone=categoryRows.filter(row=>row.status==='DONE').reduce((sum,row)=>sum+(pictureCounts[row.id]||0),0);
   cells[value]={pictures:cellPictures,done:cellDone,records:groupSubstandards(categoryRows).length,score:cellPictures?Math.round(cellDone/cellPictures*100):null};
   pictures+=cellPictures;donePictures+=cellDone;
  }
  const scored=SUBSTANDARD_CATEGORIES.filter(([value])=>cells[value].pictures>0);
  const weakest=scored.slice().sort((a,b)=>cells[a[0]].score-cells[b[0]].score||cells[b[0]].pictures-cells[a[0]].pictures)[0];
  const heaviest=scored.slice().sort((a,b)=>cells[b[0]].pictures-cells[a[0]].pictures)[0];
  return {...store,cells,pictures,donePictures,score:pictures?Math.round(donePictures/pictures*100):null,weakest,heaviest};
 }).filter(store=>store.pictures>0);
 const ordered=[...data].sort((a,b)=>metric==='completion'?(a.score-b.score)||(b.pictures-a.pictures):(b.pictures-a.pictures));
 const totals=SUBSTANDARD_CATEGORIES.map(([value,label])=>{
  const pictures=data.reduce((sum,store)=>sum+store.cells[value].pictures,0),done=data.reduce((sum,store)=>sum+store.cells[value].done,0);
  return {value,label,pictures,done,score:pictures?Math.round(done/pictures*100):null};
 });
 const maxPictures=Math.max(1,...totals.map(total=>total.pictures));
 const hotspots=[];
 for(const store of data)for(const[value,label] of SUBSTANDARD_CATEGORIES){const cell=store.cells[value];if(cell.pictures>0)hotspots.push({store:store.store_name,code:store.store_code,label,...cell})}
 hotspots.sort((a,b)=>(a.score-b.score)||(b.pictures-a.pictures));
 const rankPictures=store=>rankCategory==='ALL'?store.pictures:store.cells[rankCategory].pictures;
 const ranked=[...data].filter(store=>rankPictures(store)>0).sort((a,b)=>rankPictures(b)-rankPictures(a)||a.store_name.localeCompare(b.store_name));
 const rankMax=Math.max(1,...ranked.map(rankPictures));
 const dayMap=new Map();
 for(const row of rows){
  const key=localDayKey(row.created_at),count=pictureCounts[row.id]||0;
  const entry=dayMap.get(key)||{day:key,pictures:0,done:0};
  entry.pictures+=count;if(row.status==='DONE')entry.done+=count;
  dayMap.set(key,entry);
 }
 const days=[...dayMap.values()].sort((a,b)=>a.day<b.day?-1:1).slice(-21).map(entry=>({...entry,score:entry.pictures?Math.round(entry.done/entry.pictures*100):null}));
 const dayMax=Math.max(1,...days.map(entry=>entry.pictures));
 const now=Date.now(),DAY=86400000;
 const windowStats=(list,startAgo,endAgo)=>{
  const start=now-startAgo*DAY,end=now-endAgo*DAY;
  const inWindow=list.filter(row=>{const at=new Date(row.created_at).getTime();return at>=start&&at<end});
  let pictures=0,done=0;
  for(const row of inWindow){const count=pictureCounts[row.id]||0;pictures+=count;if(row.status==='DONE')done+=count}
  return {pictures,done,records:groupSubstandards(inWindow).length,score:pictures?Math.round(done/pictures*100):null};
 };
 const recent=windowStats(rows,7,0),earlier=windowStats(rows,14,7);
 const storeTrend=data.map(store=>{
  const storeRows=rows.filter(row=>row.store_id===store.id);
  const late=windowStats(storeRows,7,0),early=windowStats(storeRows,14,7);
  return {...store,late,early,change:late.pictures-early.pictures};
 }).filter(store=>store.late.pictures>0||store.early.pictures>0).sort((a,b)=>b.change-a.change);
 const delta=value=>value>0?'up':value<0?'down':'flat';
 const arrow=value=>value>0?'↑ ':value<0?'↓ ':'';
 const title={completion:'Where Each Store Is Weak',volume:'Where Problems Keep Happening',ranking:'Store Ranking by Pictures',trend:'Improvement Trend'}[metric];
 async function exportPng(){
  setExporting(true);
  try{await exportNodeToPng(panelRef.current,'store-notes-'+metric+'-'+range.toLowerCase()+'-'+localDayKey(new Date())+'.png')}
  catch(error){alert(error.message||'The picture could not be created.')}
  finally{setExporting(false)}
 }
 const hint={completion:'Pictures under Fixed / Done records ÷ total pictures, for each category. Weakest stores first.',
  volume:'Total substandard pictures recorded in each category. Busiest stores first — high volume shows where problems keep happening, even when the store fixes them.',
  ranking:'Stores ranked by how many pictures were recorded. The bar shows the category mix, so you can see what each store is mostly being written up for.',
  trend:'Pictures recorded per day, and the last 7 days measured against the 7 before. Fewer pictures and a higher completion rate mean the store is improving.'}[metric];
 if(!data.length)return <section className="panel categoryMatrix"><div className="sectionHead"><div><span className="panelKicker">Sub-Standard Findings</span><span className="eyebrow">Store evaluation by BADS category</span><h2>{title}</h2></div><div className="rangePick"><label>Dates</label><select value={range} onChange={event=>setRange(event.target.value)}>{DATE_RANGES.map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></div></div><div className="analyticsEmpty">No substandard pictures in this date range.</div></section>;
 return <section className="panel categoryMatrix" ref={panelRef}>
  <div className="sectionHead"><div><span className="panelKicker">Sub-Standard Findings</span><span className="eyebrow">Store evaluation by BADS category · {rangeLabel(range)}</span><h2>{title}</h2></div>
   <div className="settingsTabs metricTabs"><button className={metric==='completion'?'active':''} onClick={()=>setMetric('completion')}>Completion KPI</button><button className={metric==='volume'?'active':''} onClick={()=>setMetric('volume')}>Finding volume</button><button className={metric==='ranking'?'active':''} onClick={()=>setMetric('ranking')}>Store ranking</button><button className={metric==='trend'?'active':''} onClick={()=>setMetric('trend')}>Improvement trend</button></div><div className="rangePick" data-export-hide="1"><label>Dates</label><select value={range} onChange={event=>setRange(event.target.value)}>{DATE_RANGES.map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></div><button className="secondary exportPng" data-export-hide="1" disabled={exporting} onClick={exportPng}><Download/> {exporting?'Saving…':'Export PNG'}</button></div>
  <p className="hint">{hint}</p>
  {(metric==='completion'||metric==='volume')&&<>
  <div className="findingsTableWrap"><div className="matrixTable">
   <div className="matrixRow header"><span>Store</span>{SUBSTANDARD_CATEGORIES.map(([value,label])=><span key={value}>{label}</span>)}<span>Overall</span><span>Weakest area</span></div>
   {ordered.map(store=><div className="matrixRow" key={store.id}>
    <span><strong>{store.store_name}</strong><small>{store.store_code} · {store.area}</small></span>
    {SUBSTANDARD_CATEGORIES.map(([value,label])=>{const cell=store.cells[value];
     const tone=metric==='completion'?kpiBand(cell.score):(cell.pictures===0?'none':cell.pictures>=maxPictures*0.5?'weak':cell.pictures>=maxPictures*0.2?'good':'excellent');
     return <span className={'matrixCell '+tone} key={value} title={label+' — '+cell.records+' record(s), '+cell.pictures+' picture(s)'}>
      {cell.pictures===0?<em>{'—'}</em>:metric==='completion'?<><b>{cell.score}%</b><small>{cell.done}/{cell.pictures}</small></>:<><b>{cell.pictures}</b><small>{cell.records} rec</small></>}</span>})}
    <span className={'matrixCell '+kpiBand(store.score)}><b>{store.score===null?'—':store.score+'%'}</b><small>{store.donePictures}/{store.pictures}</small></span>
    <span className="matrixWeak">{metric==='completion'?(store.weakest?<><strong>{store.weakest[1]}</strong><small>{store.cells[store.weakest[0]].score}% {'·'} {kpiBandName(store.cells[store.weakest[0]].score)}</small></>:<em>{'—'}</em>):(store.heaviest?<><strong>{store.heaviest[1]}</strong><small>{store.cells[store.heaviest[0]].pictures} pictures</small></>:<em>{'—'}</em>)}</span>
   </div>)}
  </div></div>
  <div className="matrixCharts">
   <div className="chartBlock"><h3>{metric==='completion'?'Completion KPI by category — all stores':'Pictures recorded by category — all stores'}</h3>
    {totals.map(total=><div className="barRow" key={total.value}>
     <span className="barLabel">{total.label}</span>
     <span className="barTrack"><span className={'barFill '+(metric==='completion'?kpiBand(total.score):'volume')} style={{width:(metric==='completion'?(total.score||0):Math.round(total.pictures/maxPictures*100))+'%'}}></span></span>
     <span className="barValue">{metric==='completion'?(total.score===null?'—':total.score+'%'):total.pictures}<small>{metric==='completion'?total.done+'/'+total.pictures:'pictures'}</small></span>
    </div>)}
   </div>
   <div className="chartBlock"><h3>Weakest store and category</h3>
    {hotspots.slice(0,6).map(spot=><div className="hotspotRow" key={spot.store+spot.label}>
     <span className={'hotspotDot '+kpiBand(spot.score)}></span>
     <span><strong>{spot.store}</strong><small>{spot.label} {'·'} {spot.done}/{spot.pictures} pictures fixed</small></span>
     <span className={'hotspotScore '+kpiBand(spot.score)}>{spot.score}%</span>
    </div>)}
    {!hotspots.length&&<p className="hint">No categories with pictures yet.</p>}
   </div>
  </div></>}
  {metric==='ranking'&&<>
   <div className="rankFilter"><label>Rank by</label><select value={rankCategory} onChange={event=>setRankCategory(event.target.value)}><option value="ALL">All categories</option>{SUBSTANDARD_CATEGORIES.map(([value,label])=><option value={value} key={value}>{label}</option>)}</select>
    <div className="rankLegend">{SUBSTANDARD_CATEGORIES.map(([value,label])=><span key={value}><i style={{background:CATEGORY_COLORS[value]}}></i>{label}</span>)}</div></div>
   {ranked.length?<div className="rankList">{ranked.map((store,index)=><div className="rankRow" key={store.id}>
    <span className="rankNo">{index+1}</span>
    <span className="rankName"><strong>{store.store_name}</strong><small>{store.store_code} {'·'} {store.area}</small></span>
    <span className="rankBar"><span className="rankTrack" style={{width:Math.round(rankPictures(store)/rankMax*100)+'%'}}>{SUBSTANDARD_CATEGORIES.map(([value])=>{const cell=store.cells[value],share=rankCategory==='ALL'?cell.pictures:(value===rankCategory?cell.pictures:0);return share?<span className="rankSeg" key={value} title={substandardCategoryName(value)+': '+cell.pictures} style={{flex:share,background:CATEGORY_COLORS[value]}}>{share/Math.max(1,rankPictures(store))>=0.12?share:''}</span>:null})}</span></span>
    <span className="rankCount"><b>{rankPictures(store)}</b><small>pictures</small></span>
    <span className={'matrixCell '+kpiBand(store.score)}><b>{store.score===null?'—':store.score+'%'}</b><small>fixed</small></span>
   </div>)}</div>:<div className="analyticsEmpty">No pictures recorded in this category yet.</div>}
  </>}
  {metric==='trend'&&<>
   <div className="trendSummary">
    <div className="trendStat"><span>Pictures, last 7 days</span><b>{recent.pictures}</b><em className={'delta '+delta(recent.pictures-earlier.pictures)}>{arrow(recent.pictures-earlier.pictures)}{Math.abs(recent.pictures-earlier.pictures)} vs previous 7 days ({earlier.pictures})</em></div>
    <div className="trendStat"><span>Completion, last 7 days</span><b>{recent.score===null?'—':recent.score+'%'}</b><em className={'delta '+delta((earlier.score||0)-(recent.score||0))}>{earlier.score===null?'no earlier data':arrow((recent.score||0)-(earlier.score||0))+Math.abs((recent.score||0)-(earlier.score||0))+' points vs '+earlier.score+'%'}</em></div>
    <div className="trendStat"><span>Records, last 7 days</span><b>{recent.records}</b><em className={'delta '+delta(recent.records-earlier.records)}>{arrow(recent.records-earlier.records)}{Math.abs(recent.records-earlier.records)} vs previous 7 days ({earlier.records})</em></div>
   </div>
   <div className="chartBlock"><h3>Pictures recorded per day {'·'} bar colour shows how much was fixed</h3>
    {days.length?<div className="trendChart">{days.map(entry=><span className="trendCol" key={entry.day} title={entry.day+': '+entry.pictures+' pictures, '+entry.done+' fixed'}>
     <span className="trendValue">{entry.pictures}</span>
     <span className={'trendBar '+kpiBand(entry.score)} style={{height:Math.max(4,Math.round(entry.pictures/dayMax*100))+'%'}}></span>
     <span className="trendDay">{entry.day.slice(5).replace('-','/')}</span>
    </span>)}</div>:<p className="hint">No dated findings yet.</p>}
   </div>
   <div className="chartBlock"><h3>Getting worse or better {'·'} last 7 days against the 7 before</h3>
    {storeTrend.length?<div className="findingsTableWrap"><div className="trendTable">
     <div className="trendRow header"><span>Store</span><span>Previous 7 days</span><span>Last 7 days</span><span>Change</span><span>Completion now</span></div>
     {storeTrend.map(store=><div className="trendRow" key={store.id}>
      <span><strong>{store.store_name}</strong><small>{store.store_code}</small></span>
      <span>{store.early.pictures}<small>{store.early.records} rec</small></span>
      <span>{store.late.pictures}<small>{store.late.records} rec</small></span>
      <span className={'delta '+delta(store.change)}>{arrow(store.change)}{store.change===0?'no change':Math.abs(store.change)+' pictures'}</span>
      <span className={'matrixCell '+kpiBand(store.late.score)}><b>{store.late.score===null?'—':store.late.score+'%'}</b></span>
     </div>)}
    </div></div>:<p className="hint">No findings in the last 14 days.</p>}
   </div>
  </>}
 </section>;
}
const DATE_RANGES=[['ALL','All time'],['MONTH','This month'],['30','Last 30 days'],['7','Last 7 days']];
const rangeLabel=value=>(DATE_RANGES.find(([id])=>id===value)||[,'All time'])[1];
function inDateRange(row,range){
 if(range==='ALL')return true;
 if(range==='MONTH')return localDayKey(row.created_at).slice(0,7)===localDayKey(new Date()).slice(0,7);
 const days=Number(range)||0;
 return new Date(row.created_at).getTime()>=Date.now()-days*86400000;
}
const filterRange=(list,range)=>range==='ALL'?(list||[]):(list||[]).filter(row=>inDateRange(row,range));
const SUBSTANDARD_SLA_DAYS=3;
const substandardAge=row=>Math.max(0,Math.floor((Date.now()-new Date(row._firstAt||row.created_at).getTime())/86400000));
function SubstandardSummary({rows,stores,user,counts,onOpen}){
 if(!rows.length)return null;
 const picturesOf=list=>list.reduce((sum,row)=>sum+(counts[row.id]||0),0);
 const groups=groupSubstandards(rows),openGroups=groups.filter(group=>group.status!=='DONE');
 const pictures=picturesOf(rows),donePictures=picturesOf(rows.filter(row=>row.status==='DONE'));
 const score=pictures?Math.round(donePictures/pictures*100):null;
 const ageing=openGroups.filter(group=>substandardAge(group)>=SUBSTANDARD_SLA_DAYS).sort((a,b)=>substandardAge(b)-substandardAge(a));
 const oneStore=stores.length===1?stores[0].id:'';
 const categories=SUBSTANDARD_CATEGORIES.map(([value,label])=>{
  const categoryRows=rows.filter(row=>getSubstandardCategory(row)===value);
  const categoryGroups=groupSubstandards(categoryRows),open=categoryGroups.filter(group=>group.status!=='DONE');
  const oldest=open.length?Math.max(...open.map(substandardAge)):0;
  const categoryPictures=picturesOf(categoryRows),categoryDone=picturesOf(categoryRows.filter(row=>row.status==='DONE'));
  return {value,label,open:open.length,openPictures:picturesOf(categoryRows.filter(row=>row.status!=='DONE')),oldest,
   pictures:categoryPictures,score:categoryPictures?Math.round(categoryDone/categoryPictures*100):null,
   rank:picturesOf(categoryRows.filter(row=>row.status!=='DONE'))+oldest*2};
 }).filter(entry=>entry.pictures>0).sort((a,b)=>b.rank-a.rank||b.pictures-a.pictures);
 const storeQueue=stores.map(store=>{
  const storeRows=rows.filter(row=>row.store_id===store.id);
  const storeGroups=groupSubstandards(storeRows),open=storeGroups.filter(group=>group.status!=='DONE');
  const oldest=open.length?Math.max(...open.map(substandardAge)):0;
  const storePictures=picturesOf(storeRows),storeDone=picturesOf(storeRows.filter(row=>row.status==='DONE'));
  const worst=[...categories].map(entry=>{
   const catRows=storeRows.filter(row=>getSubstandardCategory(row)===entry.value&&row.status!=='DONE');
   return {label:entry.label,value:entry.value,open:groupSubstandards(catRows).length,pictures:picturesOf(catRows)};
  }).filter(entry=>entry.open>0).sort((a,b)=>b.pictures-a.pictures)[0];
  return {...store,open:open.length,openPictures:picturesOf(storeRows.filter(row=>row.status!=='DONE')),oldest,worst,
   score:storePictures?Math.round(storeDone/storePictures*100):null,rank:picturesOf(storeRows.filter(row=>row.status!=='DONE'))+oldest*2};
 }).filter(store=>store.open>0).sort((a,b)=>b.rank-a.rank);
 const band=value=>value===null?'none':value>=90?'excellent':value>=75?'good':'weak';
 return <>
  {ageing.length>0&&<div className={'notice substandardAlert'+(user.role==='store_manager'?' urgent':'')}>
   <AlertTriangle/>
   <p><strong>{ageing.length} substandard finding{ageing.length===1?'':'s'} {ageing.length===1?'has':'have'} been open for {SUBSTANDARD_SLA_DAYS} days or more.</strong>{' '}
   {user.role==='store_manager'?'Please correct the condition and mark it Fixed / Done.':'The oldest is '+substandardAge(ageing[0])+' days old at '+(stores.find(store=>store.id===ageing[0].store_id)||{}).store_name+'. Follow up with the store.'}</p>
   <button className="secondary" onClick={()=>onOpen(oneStore||ageing[0].store_id,'')}>Review now</button>
  </div>}
  <div className="stats substandardDashStats">
   <Stat label="Substandard Open" value={openGroups.length} tone="orange"/>
   <Stat label={SUBSTANDARD_SLA_DAYS+'+ Days Waiting'} value={ageing.length} tone="red"/>
   <Stat label="Evidence Pictures" value={pictures}/>
   <Stat label="Picture Completion KPI" value={score===null?'—':score+'%'} tone={score!==null&&score>=90?'green':'blue'}/>
  </div>
  <div className="dashboardGrid">
   <section className="panel attention"><div className="sectionHead"><div><span className="eyebrow">Priority queue</span><h2>BADS Categories Needing Attention</h2></div><small>Score = open pictures + 2 per day waiting</small></div>
    {categories.filter(entry=>entry.open>0).slice(0,5).map((entry,index)=><button key={entry.value} onClick={()=>onOpen(oneStore,entry.value)}>
     <span className="rank">{index+1}</span>
     <div><strong>{entry.label}</strong><small>{entry.open} open · {entry.openPictures} picture{entry.openPictures===1?'':'s'} · oldest {entry.oldest} day{entry.oldest===1?'':'s'}</small></div>
     <b>{entry.rank}</b><ChevronRight/></button>)}
    {!categories.some(entry=>entry.open>0)&&<div className="allClear"><CheckCircle2/><p>No open substandard findings. Every category is Fixed / Done.</p></div>}
   </section>
   <section className="panel attention"><div className="sectionHead"><div><span className="eyebrow">{stores.length===1?'Your store':'Priority queue'}</span><h2>{stores.length===1?'Open Items by Category':'Stores Needing Attention'}</h2></div><small>{stores.length===1?'Oldest first':'Substandard only'}</small></div>
    {stores.length===1
     ?(openGroups.length?[...openGroups].sort((a,b)=>substandardAge(b)-substandardAge(a)).slice(0,5).map(group=><button key={group.id} onClick={()=>onOpen(group.store_id,getSubstandardCategory(group))}>
        <span className={'rank'+(substandardAge(group)>=SUBSTANDARD_SLA_DAYS?' late':'')}>{substandardAge(group)}d</span>
        <div><strong>{substandardCategoryName(getSubstandardCategory(group))}</strong><small>{(group._remarks||[group.remark]).join(' · ')}</small></div>
        <b>{substandardIds(group).reduce((sum,id)=>sum+(counts[id]||0),0)}</b><ChevronRight/></button>)
       :<div className="allClear"><CheckCircle2/><p>Nothing open. Well done.</p></div>)
     :(storeQueue.length?storeQueue.slice(0,5).map((store,index)=><button key={store.id} onClick={()=>onOpen(store.id,'')}>
        <span className={'rank'+(store.oldest>=SUBSTANDARD_SLA_DAYS?' late':'')}>{index+1}</span>
        <div><strong>{store.store_name}</strong><small>{store.open} open · {store.openPictures} pictures · oldest {store.oldest}d{store.worst?' · mostly '+store.worst.label:''}</small></div>
        <em className={'kpiTag '+band(store.score)}>{store.score===null?'—':store.score+'%'}</em><ChevronRight/></button>)
       :<div className="allClear"><CheckCircle2/><p>No store has an open substandard finding.</p></div>)}
   </section>
  </div>
 </>;
}
function SubstandardPage({rows,stores,user,ready,onAdd,onOpen,focus,people=[],access=[],onMoveDate,onAcknowledgeDate,onFixDate}){
 const[search,setSearch]=useState(''),[status,setStatus]=useState('ALL'),[selectedStore,setSelectedStore]=useState(''),[selectedCategory,setSelectedCategory]=useState(''),[pictures,setPictures]=useState({}),[pictureCounts,setPictureCounts]=useState({}),[kpiSort,setKpiSort]=useState({key:'score',dir:-1}),[daySort,setDaySort]=useState({key:'day',dir:-1}),[expanded,setExpanded]=useState({store:'',day:'',category:''}),[expandedPhotos,setExpandedPhotos]=useState({}),[moveFor,setMoveFor]=useState(null),[moveTo,setMoveTo]=useState(''),[moving,setMoving]=useState(false),[viewer,setViewer]=useState(null),[acking,setAcking]=useState('');
 const pictureKey=rows.map(row=>row.id).join('|');
 useEffect(()=>{if(!supabase||!rows.length){setPictures({});setPictureCounts({});return}let cancelled=false;(async()=>{try{const photos=[];for(let i=0;i<rows.length;i+=100){const ids=rows.slice(i,i+100).map(row=>row.id),{data,error}=await supabase.from('substandard_photos').select('substandard_id,storage_path,created_at').in('substandard_id',ids).order('created_at',{ascending:true});if(error)throw error;photos.push(...(data||[]))}const counts={};for(const photo of photos)counts[photo.substandard_id]=(counts[photo.substandard_id]||0)+1;if(!cancelled)setPictureCounts(counts);const first=[],seen=new Set();for(const photo of photos)if(!seen.has(photo.substandard_id)){seen.add(photo.substandard_id);first.push(photo)}if(!first.length){if(!cancelled)setPictures({});return}const urls=await pictureUrls(first.map(photo=>photo.storage_path));const next={};first.forEach((photo,index)=>next[photo.substandard_id]=urls[index]||'');if(!cancelled)setPictures(next)}catch{if(!cancelled){setPictures({});setPictureCounts({})}}})();return()=>{cancelled=true}},[pictureKey]);
 useEffect(()=>{if(focus&&focus.store){setSelectedStore(focus.store);setSelectedCategory(focus.category||'');setSearch('');setStatus('ALL')}},[focus]);
 const expandKey=expanded.store&&expanded.day&&expanded.category?expanded.store+'|'+expanded.day+'|'+expanded.category:'';
 useEffect(()=>{
  if(!expandKey||!supabase||expandedPhotos[expandKey])return;
  let cancelled=false;
  (async()=>{
   const ids=rows.filter(row=>row.store_id===expanded.store&&localDayKey(row.created_at)===expanded.day&&(expanded.category==='ALL'||getSubstandardCategory(row)===expanded.category)).map(row=>row.id);
   if(!ids.length){if(!cancelled)setExpandedPhotos(current=>({...current,[expandKey]:[]}));return}
   const photos=[];
   for(let i=0;i<ids.length;i+=100){const{data,error}=await supabase.from('substandard_photos').select('id,substandard_id,storage_path,purged_at').in('substandard_id',ids.slice(i,i+100)).order('created_at');if(error)throw error;photos.push(...(data||[]))}
   const urls=await pictureUrls(photos.map(photo=>photo.storage_path));
   const fulls=await signedUrlsFor(photos.map(photo=>photo.purged_at?thumbPathFor(photo.storage_path):photo.storage_path));
   if(!cancelled)setExpandedPhotos(current=>({...current,[expandKey]:photos.map((photo,index)=>({...photo,url:urls[index]||'',fullUrl:fulls[index]||urls[index]||''})).filter(photo=>photo.url)}));
  })().catch(()=>{if(!cancelled)setExpandedPhotos(current=>({...current,[expandKey]:[]}))});
  return()=>{cancelled=true};
 },[expandKey]);
 const toggleStore=id=>setExpanded(current=>current.store===id?{store:'',day:'',category:''}:{store:id,day:'',category:''});
 const openCell=(id,day,category)=>setExpanded(current=>current.store===id&&current.day===day&&current.category===category?{store:id,day:'',category:''}:{store:id,day,category});
 // Each date the store was visited, with a picture count per BADS category
 const storeDays=storeId=>{
  const map=new Map();
  for(const row of rows.filter(entry=>entry.store_id===storeId)){
   const day=localDayKey(row.created_at),at=new Date(row.created_at).getTime();
   const entry=map.get(day)||{day,first:at,last:at,total:0,done:0,records:0,acked:0,cells:{}};
   entry.first=Math.min(entry.first,at);entry.last=Math.max(entry.last,at);
   const category=getSubstandardCategory(row),count=pictureCounts[row.id]||0;
   entry.cells[category]=(entry.cells[category]||0)+count;entry.total+=count;
   if(row.status==='DONE')entry.done+=count;
   entry.records++;if(row.acknowledged_at)entry.acked++;
   map.set(day,entry);
  }
  return [...map.values()].map(entry=>({...entry,completion:entry.total?Math.round(entry.done/entry.total*100):null,acknowledged:entry.records>0&&entry.acked===entry.records})).sort((a,b)=>b.first-a.first);
 };
 const selectedStoreRecord=stores.find(store=>store.id===selectedStore),storeRows=selectedStore?rows.filter(row=>row.store_id===selectedStore):rows,scopedRows=selectedCategory?storeRows.filter(row=>getSubstandardCategory(row)===selectedCategory):storeRows,term=search.trim().toLowerCase(),groups=groupSubstandards(scopedRows),filtered=groups.filter(row=>(status==='ALL'||row.status===status)&&(!term||(row._remarks||[row.remark]).join(' ').toLowerCase().includes(term)||String(row.officers_on_duty||'').toLowerCase().includes(term)||substandardCategoryName(getSubstandardCategory(row)).toLowerCase().includes(term)||String(stores.find(s=>s.id===row.store_id)?.store_name||'').toLowerCase().includes(term)||String(stores.find(s=>s.id===row.store_id)?.store_code||'').toLowerCase().includes(term))),done=groups.filter(row=>row.status==='DONE').length,pictureTotal=scopedRows.reduce((sum,row)=>sum+(pictureCounts[row.id]||0),0),donePictures=scopedRows.filter(row=>row.status==='DONE').reduce((sum,row)=>sum+(pictureCounts[row.id]||0),0),score=pictureTotal?Math.round(donePictures/pictureTotal*100):null;
 const label=value=>value===null?'NO DATA':value>=90?'EXCELLENT':value>=75?'GOOD':'NEEDS ATTENTION';
 const SortHead=({state,setState,column,text,numeric})=><button type="button" className={'sortHead'+(state.key===column?' on':'')} onClick={()=>setState(current=>({key:column,dir:current.key===column?-current.dir:(numeric?-1:1)}))}>{text}<span aria-hidden="true">{state.key===column?(state.dir===1?'▲':'▼'):'⇅'}</span></button>;
 const openFolder=id=>{setSelectedStore(id);setSelectedCategory('');setSearch('');setStatus('ALL')},closeFolder=()=>{setSelectedStore('');setSelectedCategory('');setSearch('');setStatus('ALL')},openCategory=value=>{setSelectedCategory(value);setSearch('');setStatus('ALL')},closeCategory=()=>{setSelectedCategory('');setSearch('');setStatus('ALL')};
 const storeSummaries=stores.map(store=>{
  const storeRows=rows.filter(row=>row.store_id===store.id),cells={};
  let pictures=0,donePictures=0;
  for(const[value] of SUBSTANDARD_CATEGORIES){
   const categoryRows=storeRows.filter(row=>getSubstandardCategory(row)===value);
   cells[value]={pictures:categoryRows.reduce((sum,row)=>sum+(pictureCounts[row.id]||0),0),records:groupSubstandards(categoryRows).length};
   pictures+=cells[value].pictures;
  }
  donePictures=storeRows.filter(row=>row.status==='DONE').reduce((sum,row)=>sum+(pictureCounts[row.id]||0),0);
  const openPictures=storeRows.filter(row=>row.status!=='DONE').reduce((sum,row)=>sum+(pictureCounts[row.id]||0),0);
  const groups=groupSubstandards(storeRows),doneGroups=groups.filter(group=>group.status==='DONE').length;
  return {...store,cells,pictures,openPictures,records:countSubstandardDates(storeRows),open:groups.length-doneGroups,done:doneGroups,score:pictures?Math.round(donePictures/pictures*100):null};
 }).filter(store=>user.role==='store_manager'||store.records).sort((a,b)=>a.store_name.localeCompare(b.store_name));
 const storeSummary=<section className="panel storeSummaryPanel"><div className="sectionHead"><div><span className="eyebrow">Organized by store</span><h2>Store Summary</h2></div><small>Click a category number to see its pictures. Click a store to open it.</small></div>
 <div className="findingsTableWrap"><div className="summaryTable">
  <div className="summaryRow header"><span>Store</span>{SUBSTANDARD_CATEGORIES.map(([value,label])=><span key={value}>{label}</span>)}<span>Total</span><span>KPI</span></div>
  {storeSummaries.map(store=>{
   const isOpen=expanded.store===store.id;
   return <React.Fragment key={store.id}>
    <div className={'summaryRow'+(isOpen?' open':'')}>
     <span className="summaryStore"><button className="rowToggle" aria-expanded={isOpen} aria-label={'Show '+store.store_name} onClick={()=>toggleStore(store.id)}><ChevronRight/></button><button className="summaryName" onClick={()=>toggleStore(store.id)}><strong>{store.store_name}{backlogLevel(store.openPictures)&&<i className={'warnDot '+backlogLevel(store.openPictures)} title={store.openPictures+' pictures still open'}/>}</strong><small>{store.store_code} · {store.area}</small></button></span>
     {SUBSTANDARD_CATEGORIES.map(([value,label])=>{const cell=store.cells[value];
      return <span className="summaryCell" key={value}>
       {cell.pictures?<button onClick={()=>toggleStore(store.id)} title={label+': '+cell.pictures+' pictures in '+cell.records+' record(s)'}><b>{cell.pictures}</b><small>{cell.records} rec</small></button>:<em>—</em>}</span>})}
     <span className="summaryCell total">{store.pictures?<button onClick={()=>toggleStore(store.id)} title={store.records+' compliance check'+(store.records===1?'':'s')}><b>{store.pictures}</b><small>{store.records} check{store.records===1?'':'s'}</small></button>:<em>—</em>}</span>
     <span className={'matrixCell '+kpiBand(store.score)}><b>{store.score===null?'—':store.score+'%'}</b><small>{store.open} open</small></span>
    </div>
    {isOpen&&<div className="summaryExpand">
     <div className="expandHead"><span>Recorded on {storeDays(store.id).length} date{storeDays(store.id).length===1?'':'s'}</span><button className="openFolder" onClick={()=>openFolder(store.id)}><FolderOpen/> Open store folder</button></div>
     {storeDays(store.id).map(entry=>{
      const dayOpen=expanded.day===entry.day&&!!expanded.category;
      const shown=dayOpen?expandedPhotos[store.id+'|'+entry.day+'|'+expanded.category]||null:null;
      return <div className={'dateGroup'+(dayOpen?' open':'')} key={entry.day}>
       <div className="dateGroupRow">
        <span className="dateWhen"><strong>{fmt(entry.first)}</strong><small>{fmtTime(entry.first)}{entry.last!==entry.first?' – '+fmtTime(entry.last):''}</small></span>
        <span className="dateMeta"><em className={'dateDone '+kpiBand(entry.completion)}>{entry.completion===null?'—':entry.completion+'% fixed'}</em><em className={'dateAck '+(entry.acknowledged?'yes':'no')}>{entry.acknowledged?'Acknowledged by AM':(entry.acked>0?'Partly acknowledged by AM ('+entry.acked+'/'+entry.records+')':'Not acknowledged by AM')}</em></span>
        {user.role==='regional_manager'&&<button type="button" className="moveBtn" onClick={()=>{setMoveFor(moveFor&&moveFor.day===entry.day&&moveFor.store===store.id?null:{store:store.id,day:entry.day,entry});setMoveTo('')}}><RefreshCw/> Move</button>}
        <span className="dateCats">
         {SUBSTANDARD_CATEGORIES.filter(([value])=>entry.cells[value]).map(([value,label])=><button key={value} className={expanded.day===entry.day&&expanded.category===value?'active':''} onClick={()=>openCell(store.id,entry.day,value)}>{label} <b>{entry.cells[value]}</b></button>)}
         <button className={'allChip'+(expanded.day===entry.day&&expanded.category==='ALL'?' active':'')+(visitLevel(entry.total)?' '+visitLevel(entry.total):'')} title={visitLevel(entry.total)==='alert'?'Heavy visit — well above normal':visitLevel(entry.total)==='watch'?'Busy visit — above normal':''} onClick={()=>openCell(store.id,entry.day,'ALL')}>All <b>{entry.total}</b></button>
        </span>
       </div>
       {moveFor&&moveFor.day===entry.day&&moveFor.store===store.id&&<div className="movePanel">
        <p><strong>Move {entry.total} picture{entry.total===1?'':'s'} recorded {fmt(entry.first)}, {fmtTime(entry.first)}{entry.last!==entry.first?' – '+fmtTime(entry.last):''}</strong><br/>from <strong>{store.store_name}</strong> ({store.store_code}) to another store. The pictures and the records move together.</p>
        <div className="stack">
         <select value={moveTo} onChange={event=>setMoveTo(event.target.value)}><option value="">Select the correct store…</option>{stores.filter(option=>option.id!==store.id).map(option=><option value={option.id} key={option.id}>{option.store_code} · {option.store_name}</option>)}</select>
         <button type="button" className="primary" disabled={!moveTo||moving} onClick={async()=>{
          const target=stores.find(option=>option.id===moveTo);
          if(!confirm('Move '+entry.total+' picture(s) recorded '+fmt(entry.first)+' from '+store.store_name+' to '+(target?target.store_name:'')+'?'))return;
          setMoving(true);
          try{await onMoveDate(store.id,entry.day,moveTo);setMoveFor(null);setMoveTo('');setExpanded({store:'',day:'',category:''});setExpandedPhotos({})}
          catch(error){alert(error.message||'The move could not be completed.')}
          finally{setMoving(false)}
         }}>{moving?'Moving…':'Move records'}</button>
         <button type="button" className="secondary" disabled={moving} onClick={()=>setMoveFor(null)}>Cancel</button>
        </div>
       </div>}
       {dayOpen&&(()=>{
        const scopeRows=rows.filter(row=>row.store_id===store.id&&localDayKey(row.created_at)===entry.day&&(expanded.category==='ALL'||getSubstandardCategory(row)===expanded.category));
        const pendingAck=scopeRows.filter(row=>!row.acknowledged_at).length;
        const openRows=scopeRows.filter(row=>row.status!=='DONE');
        const fixable=openRows.filter(row=>row.acknowledged_at).length;
        const scopeKey=entry.day+'|'+expanded.category;
        const label=expanded.category==='ALL'?'all categories':substandardCategoryName(expanded.category);
        const remarks=[...new Set(scopeRows.map(row=>String(row.remark||'').trim()).filter(Boolean))];
        const act=user.role==='area_manager'&&pendingAck>0?'ack':user.role==='store_manager'&&openRows.length>0?'fix':'';
        const tone=act?'':' done';
        return <div className={'ackStrip'+tone}>
         <div className="stripInfo">
          {remarks.length>0&&<p className="stripRemarks"><strong>{label}:</strong> {remarks.join(' · ')}</p>}
          <p className="stripStatus">
           {act==='ack'?(shown===null?'Loading pictures…':'Review the '+shown.length+' picture'+(shown.length===1?'':'s')+' above, then acknowledge.')
            :act==='fix'?(fixable?'Review the pictures above, then mark this Fixed / Done.':'Waiting for Area Manager acknowledgement before this can be marked Fixed / Done.')
            :openRows.length===0?'Fixed / Done.'
            :pendingAck===0?'Acknowledged by the Area Manager.':'Not yet acknowledged by the Area Manager.'}
          </p>
         </div>
         {act==='ack'&&<button type="button" className="ackBtn" disabled={acking===scopeKey||shown===null} onClick={async()=>{setAcking(scopeKey);try{await onAcknowledgeDate(store.id,entry.day,expanded.category)}catch(error){alert(error.message||'Could not acknowledge.')}finally{setAcking('')}}}><CheckCircle2/> {acking===scopeKey?'Saving…':'Acknowledge '+label}</button>}
         {act==='fix'&&<button type="button" className="ackBtn" disabled={!fixable||acking===scopeKey||shown===null} title={fixable?'':'Waiting for Area Manager acknowledgement'} onClick={async()=>{if(!confirm('Mark '+label+' on '+fmt(entry.first)+' as Fixed / Done?'))return;setAcking(scopeKey);try{await onFixDate(store.id,entry.day,expanded.category)}catch(error){alert(error.message||'Could not update.')}finally{setAcking('')}}}><CheckCircle2/> {acking===scopeKey?'Saving…':'Mark '+label+' Fixed / Done'}</button>}
        </div>;
       })()}
       {dayOpen&&(shown===null?<p className="hint">Loading pictures…</p>:shown.length?<div className="summaryGallery">{shown.map((photo,index)=><button key={photo.id} onClick={()=>setViewer({list:shown,index})} title="Tap to enlarge"><img src={photo.url} loading="lazy" alt="Substandard condition"/></button>)}</div>:<p className="hint">No pictures for this category on this date.</p>)}
      </div>})}
    </div>}
   </React.Fragment>})}
 </div></div>
 {!storeSummaries.length&&<div className="analyticsEmpty">No substandard findings are available yet.</div>}
</section>;

 const pictureDays=(()=>{const map=new Map();for(const row of storeRows){const day=localDayKey(row.created_at);if(!map.has(day))map.set(day,{day,times:[],counts:{BUFFER:0,AISLE:0,DISPLAY:0,SHELF_TAG:0,OTHER:0},total:0,notes:new Set()});const entry=map.get(day),category=getSubstandardCategory(row),count=pictureCounts[row.id]||0;entry.counts[category]=(entry.counts[category]||0)+count;entry.total+=count;entry.times.push(new Date(row.created_at).getTime());if(String(row.remark||'').trim())entry.notes.add(String(row.remark).trim())}return [...map.values()].map(entry=>({...entry,notes:[...entry.notes],first:Math.min(...entry.times),last:Math.max(...entry.times)}))})();
 const sortedDays=[...pictureDays].sort((a,b)=>{const{key,dir}=daySort;if(key==='day')return (a.first-b.first)*dir;if(key==='notes')return (a.notes.length-b.notes.length)*dir||(a.first-b.first)*-1;if(key==='total')return (a.total-b.total)*dir||(a.first-b.first)*-1;return ((a.counts[key]||0)-(b.counts[key]||0))*dir||(a.first-b.first)*-1});
 const pictureDayPanel=<section className="panel substandardDays"><div className="sectionHead"><div><span className="eyebrow">Picture footprint</span><h2>Pictures per BADS Category by Date</h2></div><small>Every picture recorded on each date, counted by category. Kept even after the full-size pictures are cleared.</small></div>{pictureDays.length?<div className="findingsTableWrap"><div className="dayTable"><div className="dayRow header">{[['day','Date and Time',false],['BUFFER','Buffer',true],['AISLE','Aisle',true],['DISPLAY','Display',true],['SHELF_TAG','Shelf Tag',true],['OTHER','Others',true],['total','Total',true],['notes','Notes',true]].map(([column,text,numeric])=><SortHead key={column} state={daySort} setState={setDaySort} column={column} text={text} numeric={numeric}/>)}</div>{sortedDays.map(entry=><div className="dayRow" key={entry.day}><span><strong>{fmt(entry.first)}</strong><small>{fmtTime(entry.first)}{entry.last!==entry.first?' – '+fmtTime(entry.last):''}</small></span>{['BUFFER','AISLE','DISPLAY','SHELF_TAG','OTHER'].map(category=><span className={'dayCount'+(entry.counts[category]?'':' zero')} key={category}>{entry.counts[category]||0}</span>)}<span className={'dayCount '+(visitLevel(entry.total)||'')}><b>{entry.total}</b></span><span className="footprintRemarks">{entry.notes.length?entry.notes.map(text=><em key={text}>{text}</em>):<em className="muted">—</em>}</span></div>)}</div></div>:<div className="analyticsEmpty">No pictures have been recorded for this store yet.</div>}</section>;
 const footprintPanel=<section className="panel substandardFootprint"><div className="sectionHead"><div><span className="eyebrow">Retention footprint</span><h2>Picture History by BADS Category</h2></div><small>Kept permanently. Full-size pictures are cleared {SUBSTANDARD_PHOTO_TTL_DAYS} days after the record was created; thumbnails, remarks and these counts remain.</small></div><div className="footprintTable"><div className="footprintRow header"><span>BADS Category</span><span>Records</span><span>Pictures</span><span>Remarks recorded</span></div>{SUBSTANDARD_CATEGORIES.map(([value,label])=>{const categoryRows=storeRows.filter(row=>getSubstandardCategory(row)===value),categoryGroups=groupSubstandards(categoryRows),pictureCount=categoryRows.reduce((sum,row)=>sum+(pictureCounts[row.id]||0),0),remarks=[...new Set(categoryRows.map(row=>String(row.remark||'').trim()).filter(Boolean))];return <div className="footprintRow" key={value}><span><strong>{label}</strong></span><span>{categoryGroups.length}</span><span>{pictureCount}</span><span className="footprintRemarks">{remarks.length?remarks.map(text=><em key={text}>{text}</em>):<em className="muted">No records yet</em>}</span></div>})}</div></section>;
 const recordList=<><div className="settingsTabs findingTabs" role="tablist"><button className={status==='ALL'?'active':''} onClick={()=>setStatus('ALL')}>All ({groups.length})</button><button className={status==='OPEN'?'active':''} onClick={()=>setStatus('OPEN')}>Open ({groups.length-done})</button><button className={status==='DONE'?'active':''} onClick={()=>setStatus('DONE')}>Done ({done})</button></div><div className="filters"><div className="search"><Search/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search category, remark, or officer"/></div></div>{filtered.length?<><section className="panel substandardTablePanel"><div className="findingsTableWrap"><table className="findingsTable substandardTable"><thead><tr><th>Date & Time</th><th>Store</th><th>BADS Category</th><th>Remark</th><th>Officers on Duty</th><th>Status</th><th>Picture</th></tr></thead><tbody>{filtered.map(row=>{const store=stores.find(s=>s.id===row.store_id),ids=substandardIds(row),picture=ids.map(id=>pictures[id]).find(Boolean)||'',count=ids.reduce((sum,id)=>sum+(pictureCounts[id]||0),0);return <tr key={row.id} onClick={()=>onOpen(row)} tabIndex="0" onKeyDown={e=>e.key==='Enter'&&onOpen(row)}><td>{fmtDateTime(row._lastAt||row.created_at)}{row._entries>1&&<small>{row._entries} entries merged</small>}</td><td><strong>{store?.store_name||'—'}</strong><small>{store?.store_code||''}</small></td><td><strong>{substandardCategoryName(getSubstandardCategory(row))}</strong></td><td>{(row._remarks||[row.remark]).map(text=><span className="mergedRemark" key={text}>{text}</span>)}</td><td>{row.officers_on_duty}</td><td><SubstandardStatus status={row.status}/></td><td>{picture?<div className="substandardThumb"><img className="findingRowPicture" src={picture} loading="lazy" alt={row.remark}/><b>{count}</b></div>:<span className="noRowPicture"><ImagePlus/><small>No picture</small></span>}</td></tr>})}</tbody></table></div></section><section className="substandardCards">{filtered.map(row=>{const store=stores.find(s=>s.id===row.store_id),ids=substandardIds(row),picture=ids.map(id=>pictures[id]).find(Boolean)||'',count=ids.reduce((sum,id)=>sum+(pictureCounts[id]||0),0);return <button className="panel" key={row.id} onClick={()=>onOpen(row)}><div><span className="eyebrow">{store?.store_code} · {store?.store_name} · {substandardCategoryName(getSubstandardCategory(row))}</span><SubstandardStatus status={row.status}/></div>{picture&&<div className="substandardCardMedia"><img className="substandardCardPicture" src={picture} loading="lazy" alt={row.remark}/><b>{count} picture{count===1?'':'s'}</b></div>}<strong>{(row._remarks||[row.remark]).join(' · ')}</strong><small>{row.officers_on_duty}</small><time>{fmtDateTime(row._lastAt||row.created_at)}{row._entries>1?' · '+row._entries+' entries merged':''}</time></button>})}</section></>:<div className="panel analyticsEmpty">No substandard findings match this category folder.</div>}</>;
 const closeViewer=()=>setViewer(null);
  const viewerPhoto=viewer&&viewer.list[viewer.index];
  return <main className="content substandardPage"><div className="pageTitle"><div>{selectedCategory?<button className="back folderBack" onClick={closeCategory}><ArrowLeft/> {selectedStoreRecord?.store_name} categories</button>:selectedStore&&<button className="back folderBack" onClick={closeFolder}><ArrowLeft/> All store folders</button>}<span className="eyebrow">{selectedCategory?'BADS category folder':selectedStore?'Store category folders':'Organized by store'}</span><h1>{selectedCategory?selectedStoreRecord?.store_name+' · '+substandardCategoryName(selectedCategory):selectedStoreRecord?.store_name||'Substandard Findings'}</h1><p>{selectedCategory?'All '+substandardCategoryName(selectedCategory)+' findings and pictures for this store.':selectedStore?'Choose Buffer, Aisle, Display, Shelf Tag, or Others.':'Open a store folder to review its complete substandard history.'}</p></div>{user.role==='regional_manager'&&<button className="primary desktopAdd" onClick={onAdd}><Plus/> Add Substandard Finding</button>}</div>{!ready&&<div className="notice"><AlertTriangle/><p>Substandard Findings setup is required. Run the generated substandard SQL in Supabase, then refresh this page.</p></div>}<div className="stats substandardStats"><Stat label="Total Records" value={groups.length}/><Stat label="Substandard Pictures" value={pictureTotal} tone="red"/><Stat label="Open" value={groups.length-done} tone="orange"/><Stat label="Fixed / Done" value={done} tone="green"/><Stat label="Picture Completion KPI" value={score===null?'—':score+'%'} tone="blue"/></div>{selectedCategory?recordList:selectedStore?<>{pictureDayPanel}{recordList}{footprintPanel}</>:<>{storeSummary}<CategoryKpiMatrix rows={rows} stores={stores} pictureCounts={pictureCounts}/><CompletionSummary rows={rows} stores={stores} user={user} counts={pictureCounts} onOpen={(storeId,category)=>{setSelectedStore(storeId);setSelectedCategory(category||'')}}/>{user.role!=='store_manager'&&<AreaManagerKra rows={rows} stores={stores} people={people} access={access} user={user} counts={pictureCounts}/>}</>}{user.role==='regional_manager'&&<button className="fab" aria-label="Add substandard finding" onClick={onAdd}><Plus/></button>}
  {viewerPhoto&&<div className="imageViewer" role="dialog" aria-modal="true" onClick={closeViewer}>
   <button className="viewerClose" onClick={closeViewer} aria-label="Close picture"><X/></button>
   {viewer.list.length>1&&<button className="viewerPrev" onClick={event=>{event.stopPropagation();setViewer({...viewer,index:(viewer.index-1+viewer.list.length)%viewer.list.length})}} aria-label="Previous"><ArrowLeft/></button>}
   <img src={viewerPhoto.fullUrl||viewerPhoto.url} alt="Substandard condition" onClick={event=>event.stopPropagation()}/>
   {viewer.list.length>1&&<button className="viewerNext" onClick={event=>{event.stopPropagation();setViewer({...viewer,index:(viewer.index+1)%viewer.list.length})}} aria-label="Next"><ChevronRight/></button>}
   <div className="viewerCaption">Picture {viewer.index+1} of {viewer.list.length}{viewerPhoto.purged_at?' · thumbnail kept, full picture cleared':''}</div>
  </div>}</main>
}

function EditFinding({finding,stores,cats,people,access,onClose,onSave,notify}){
 const areaManagerFor=storeId=>people.find(p=>p.role==='area_manager'&&access.some(a=>a.user_id===p.id&&a.store_id===storeId));
 const[form,setForm]=useState({store_id:finding.store_id,assigned_to:finding.assigned_to||'',category_id:finding.category_id||'',priority:finding.priority,title:finding.title,description:finding.description,due_date:finding.due_date||''}),[saving,setSaving]=useState(false);
 const set=(k,v)=>setForm(x=>({...x,[k]:v}));
 function changeStore(storeId){const am=areaManagerFor(storeId);setForm(x=>({...x,store_id:storeId,assigned_to:am?.id||''}))}
 async function submit(e){e.preventDefault();if(!form.title.trim()||!form.description.trim()||!form.store_id){notify('Please complete the store, title, and observation.',true);return}if(!form.assigned_to){notify('This store has no Area Manager assignment.',true);return}setSaving(true);try{await onSave(form);onClose()}catch(err){notify(err.message||'Finding could not be updated.',true)}finally{setSaving(false)}}
 return <div className="sheetWrap"><div className="sheet"><header><button className="iconBtn" onClick={onClose}><X/></button><div><span className="eyebrow">Regional Manager</span><h2>Edit Store Project</h2></div></header><form onSubmit={submit}><div className="field"><label>Store</label><select value={form.store_id} onChange={e=>changeStore(e.target.value)}>{stores.map(s=><option value={s.id} key={s.id}>{s.store_name}</option>)}</select></div><div className="field"><label>Assigned Area Manager</label><input className="autoAssigned" readOnly value={people.find(p=>p.id===form.assigned_to)?.full_name||'No Area Manager assigned'}/></div><div className="field"><label>Category</label><select value={form.category_id} onChange={e=>set('category_id',e.target.value)}>{cats.map(c=><option value={c.id} key={c.id}>{c.name}</option>)}</select></div><div className="field"><label>Priority</label><div className="segmented">{['LOW','MEDIUM','HIGH','CRITICAL'].map(p=><button type="button" className={form.priority===p?'active '+p.toLowerCase():''} onClick={()=>set('priority',p)} key={p}>{p}</button>)}</div></div><div className="field"><label>Title</label><input maxLength="120" value={form.title} onChange={e=>set('title',e.target.value)} required/></div><div className="field"><label>Observation</label><textarea rows="4" value={form.description} onChange={e=>set('description',e.target.value)} required/></div><div className="field"><label>Due date</label><input type="date" value={form.due_date} onChange={e=>set('due_date',e.target.value)}/></div><button className="primary submit" disabled={saving}>{saving?'Saving…':'Save Changes'}</button></form></div></div>
}

function Detail({finding,stores,cats,people,user,onBack,onStatus,onComment,onPhoto,onEdit,onDelete,notify}){
 const [comment,setComment]=useState(''),[timeline,setTimeline]=useState([]),[busy,setBusy]=useState(false),[proofs,setProofs]=useState([]),[confirmationCount,setConfirmationCount]=useState(0),[gallery,setGallery]=useState([]),[viewer,setViewer]=useState(null);
 useEffect(()=>{if(!supabase){setTimeline([{id:'a',description:'Finding created by Regional Manager',created_at:finding.created_at,profiles:{full_name:people.find(p=>p.id===finding.created_by)?.full_name}}]);return}(async()=>{const[a,p]=await Promise.all([supabase.from('finding_activity').select('*,profiles(full_name,role)').eq('finding_id',finding.id).order('created_at'),supabase.from('finding_photos').select('*').eq('finding_id',finding.id).order('created_at')]);setTimeline(a.data||[]);const rows=p.data||[];setConfirmationCount(rows.filter(x=>x.photo_type==='AFTER').length);if(rows.length){let urls=[];try{urls=await signedUrlsFor(rows.map(x=>x.storage_path))}catch(err){notify('Photos could not be opened: '+err.message,true);return}setGallery(rows.map((x,i)=>({...x,url:urls[i]||''})).filter(x=>x.url))}else setGallery([])})()},[finding.id]);
 async function addComment(){if(!comment.trim())return;setBusy(true);try{await onComment(finding,comment);setTimeline(x=>[...x,{id:crypto.randomUUID(),description:comment,created_at:new Date().toISOString(),profiles:{full_name:user.full_name}}]);setComment('')}catch(e){notify(e.message,true)}finally{setBusy(false)}}
 async function uploadProof(){if(!proofs.length)return;setBusy(true);try{await onPhoto(finding,proofs);const now=new Date().toISOString();setGallery(x=>[...x,...proofs.map((p,i)=>({id:'new-'+now+i,photo_type:'AFTER',caption:'Confirmation photo',created_at:now,url:p.url}))]);setConfirmationCount(x=>x+proofs.length);setProofs([])}catch(e){notify(e.message,true)}finally{setBusy(false)}}
 function confirmStatus(next){const text=next==='CLOSED'?'Validate this correction and mark it Done?':next==='IN_PROGRESS'&&finding.status==='OPEN'?'Acknowledge this finding and release it to the Store Manager?':next==='IN_PROGRESS'?'Return this finding for correction?':'Submit this completed correction to the Regional Manager?';if(confirm(text))onStatus(finding,next)}
 const action=finding.status==='OPEN'?(user.role==='area_manager'?<button className="primary" onClick={()=>confirmStatus('IN_PROGRESS')}><CheckCircle2/> Acknowledge Store Project</button>:<p className="hint">Waiting for the assigned Area Manager to acknowledge this finding.</p>):finding.status==='IN_PROGRESS'?(user.role==='store_manager'?<><PhotoPicker photos={proofs} setPhotos={setProofs} label="New correction photo required" photoType="AFTER"/><button className="primary" disabled={!proofs.length||busy} onClick={uploadProof}><ImagePlus/> Upload & Submit for Validation</button><p className="hint">{confirmationCount?'This finding was returned for correction. Upload a new confirmation picture to submit it again.':'Upload at least one confirmation photo to submit this finding automatically.'}</p></>:<p className="hint">Correction is in progress. It will return to For Verification only after the Store Manager uploads and submits a new confirmation picture.</p>):finding.status==='FOR_VERIFICATION'?(user.role==='regional_manager'?<><button className="primary" onClick={()=>confirmStatus('CLOSED')}><ShieldCheck/> Validate & Mark Done</button><button className="secondary" onClick={()=>confirmStatus('IN_PROGRESS')}><RefreshCw/> Return for Correction</button></>:<p className="hint">Submitted. Waiting for Regional Manager validation.</p>):user.role==='regional_manager'?<button className="secondary" onClick={()=>confirmStatus('OPEN')}>Reopen Store Project</button>:<p className="hint">This finding is Done and was validated by the Regional Manager.</p>;
 const photoGroups=[['BEFORE','Before Photos'],['PROGRESS','Progress Photos'],['AFTER','Confirmation Photos']].map(([type,label])=>({type,label,items:gallery.map((p,index)=>({...p,index})).filter(p=>p.photo_type===type)})).filter(g=>g.items.length);
 return <><main className="content detail"><button className="back" onClick={onBack}><ArrowLeft/> Back to findings</button><div className="detailHead"><div><span className="eyebrow">{stores.find(s=>s.id===finding.store_id)?.store_name} · {finding.finding_no}</span><h1>{finding.title}</h1><div className="badges"><Badge type="priority" value={finding.priority}/><Badge type="status" value={finding.status}/>{overdue(finding)&&<span className="badge overdue">OVERDUE</span>}</div></div>{user.role==='regional_manager'&&<div className="detailActions"><button className="secondary" onClick={onEdit}><Pencil/> Edit</button><button className="secondary danger" onClick={onDelete}><Trash2/> Delete</button></div>}</div><div className="detailGrid"><section className="panel"><h2>Observation</h2><p className="observation">{finding.description}</p><dl><div><dt>Category</dt><dd>{cats.find(c=>c.id===finding.category_id)?.name}</dd></div><div><dt>Observed</dt><dd>{fmt(finding.date_observed)}</dd></div><div><dt>Assigned to</dt><dd>{people.find(p=>p.id===finding.assigned_to)?.full_name||'Store team'}</dd></div><div><dt>Due date</dt><dd>{fmt(finding.due_date)}</dd></div></dl></section><section className="panel actionPanel"><h2>Next action</h2>{action}<p className="hint">Workflow: Regional or activated Store creates → Area acknowledges → Store confirms → Regional validates.</p></section></div><section className="panel photosPanel"><h2>Finding Photos</h2>{photoGroups.length?photoGroups.map(g=><div className="photoGroup" key={g.type}><div className="photoGroupHead"><strong>{g.label}</strong><span>{g.items.length}</span></div><div className="recordGallery">{g.items.map(p=><button key={p.id} onClick={()=>setViewer(p.index)} aria-label={'Open '+g.label}><img src={p.url} loading="lazy" alt={p.caption||g.label}/><span>{fmt(p.created_at)}</span></button>)}</div></div>):<div className="photoEmpty"><ImagePlus/><p>No photos have been attached to this finding.</p></div>}</section><section className="panel"><h2>Updates & Timeline</h2><div className="commentBox"><textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Add a progress update…"/><button className="primary" disabled={busy} onClick={addComment}><MessageSquare/> Add update</button></div><div className="timeline">{timeline.map(t=><div className="event" key={t.id}><span></span><div><strong>{t.profiles?.full_name||'Store Notes Ver.3.0'}</strong><p>{t.description||statusName(t.activity_type||'Update')}</p><small>{fmt(t.created_at)}</small></div></div>)}</div></section></main>{viewer!==null&&gallery[viewer]&&<div className="imageViewer" role="dialog" aria-modal="true"><button className="viewerClose" onClick={()=>setViewer(null)} aria-label="Close photo"><X/></button><button className="viewerPrev" onClick={()=>setViewer((viewer-1+gallery.length)%gallery.length)} aria-label="Previous photo"><ArrowLeft/></button><img src={gallery[viewer].url} alt={gallery[viewer].caption||'Finding photo'}/><button className="viewerNext" onClick={()=>setViewer((viewer+1)%gallery.length)} aria-label="Next photo"><ChevronRight/></button><div className="viewerCaption">{statusName(gallery[viewer].photo_type)} · {viewer+1} of {gallery.length}</div></div>}</>
}

function Login(){const[loginId,setLoginId]=useState(''),[password,setPassword]=useState(''),[msg,setMsg]=useState('');async function login(e){e.preventDefault();setMsg('Signing in…');const value=loginId.trim();const email=value.includes('@')?value:value.toLowerCase()+'@accounts.storenotes.app';const{error}=await supabase.auth.signInWithPassword({email,password});setMsg(error?'Incorrect User ID or password.':'')}return <div className="login"><div className="loginBrand"><div className="logo">SN</div><h1>Store Notes Ver.3.0</h1><p>Retail visit findings, action tracking, and verification.</p></div><form onSubmit={login}><h2>Welcome back</h2><label>Store / User ID<input type="text" autoCapitalize="none" autoComplete="username" value={loginId} onChange={e=>setLoginId(e.target.value)} placeholder="Example: 105 or AM-SARAHG" required/></label><label>Password<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/></label><button className="primary">Sign in</button>{msg&&<p className="formMsg">{msg}</p>}<small>Regional Managers may continue signing in with their email address.</small></form></div>}

// Admin lives inside App, so any App re-render remounts it. Keep this panel's state
// outside React so a scan survives the remount that its own toast triggers.
const usageStore={db:null,measured:null,busy:'',error:''};
const formatBytes=bytes=>{
 const value=Number(bytes)||0;
 if(value>=1073741824)return (value/1073741824).toFixed(2)+' GB';
 if(value>=1048576)return (value/1048576).toFixed(1)+' MB';
 if(value>=1024)return Math.round(value/1024)+' KB';
 return value+' B';
};
function StorageUsage({notify}){
 const[,render]=useState(0);
 const set=patch=>{Object.assign(usageStore,patch);render(n=>n+1)};
 const{db,measured,busy,error}=usageStore;
 useEffect(()=>{if(!usageStore.db&&!usageStore.busy)loadCounts()},[]);
 async function readAll(table,columns){
  const rows=[];let from=0;
  while(true){const{data,error:readError}=await supabase.from(table).select(columns).range(from,from+999);if(readError)throw readError;rows.push(...(data||[]));if(!data||data.length<1000)break;from+=1000}
  return rows;
 }
 async function loadCounts(){
  if(!supabase)return;
  set({busy:'db',error:''});
  try{
   let substandard;
   try{substandard=await readAll('substandard_photos','file_size,purged_at')}
   catch{substandard=(await readAll('substandard_photos','file_size')).map(row=>({...row,purged_at:null}))}
   const findings=await readAll('finding_photos','file_size');
   const sum=rows=>rows.reduce((total,row)=>total+(Number(row.file_size)||0),0);
   const live=substandard.filter(row=>!row.purged_at),cleared=substandard.filter(row=>row.purged_at);
   set({busy:'',db:{
    substandardCount:substandard.length,substandardBytes:sum(live),
    clearedCount:cleared.length,clearedBytes:sum(cleared),
    findingCount:findings.length,findingBytes:sum(findings),
    totalCount:substandard.length+findings.length,totalBytes:sum(live)+sum(findings)}});
  }catch(loadError){set({busy:'',error:loadError.message||'Usage could not be read.'})}
 }
 // Walks every photo folder and adds up what the bucket really holds. No image data is
 // downloaded, so this costs nothing in egress.
 async function measure(){
  if(!supabase)return;
  set({busy:'measure',error:''});
  try{
   const paths=[];
   for(const table of ['substandard_photos','finding_photos','store_issue_photos'])
    for(const row of await readAll(table,'storage_path'))if(row.storage_path)paths.push(row.storage_path);
   const dirs=new Set();
   for(const path of paths){const cut=path.lastIndexOf('/');if(cut>0)dirs.add(path.slice(0,cut))}
   let photoBytes=0,photoCount=0,thumbBytes=0,thumbCount=0,scanned=0;
   for(const dir of dirs){
    const{data:entries,error:listError}=await supabase.storage.from('store-findings').list(dir,{limit:1000});
    if(listError)throw listError;
    for(const entry of entries||[]){
     if(!entry.name||entry.id===null&&!entry.metadata)continue;
     const size=Number(entry.metadata&&entry.metadata.size)||0;
     if(entry.name.endsWith('.t.webp')){thumbBytes+=size;thumbCount++}else{photoBytes+=size;photoCount++}
    }
    scanned++;set({measured:{partial:true,scanned,folders:dirs.size,photoBytes,photoCount,thumbBytes,thumbCount}});
   }
   set({busy:'',measured:{partial:false,scanned,folders:dirs.size,photoBytes,photoCount,thumbBytes,thumbCount,at:new Date().toISOString()}});
   notify('Storage measured: '+formatBytes(photoBytes+thumbBytes)+' across '+(photoCount+thumbCount)+' files.');
  }catch(measureError){set({busy:'',error:measureError.message||'Storage could not be measured.'})}
 }
 const measuredTotal=measured&&!measured.partial?measured.photoBytes+measured.thumbBytes:null;
 const headline=measuredTotal!==null?measuredTotal:(db?db.totalBytes:null);
 const allowance=1073741824;
 const percent=headline===null?null:Math.round(headline/allowance*1000)/10;
 return <div className="usageBlock">
  <div className="storage usageHeadline"><HardDrive/><div>
   <strong>{headline===null?(busy?'Reading…':'—'):formatBytes(headline)}</strong>
   <span>{measuredTotal!==null?'Measured from the store-findings bucket':'Recorded upload sizes'}{percent!==null?' · '+percent+'% of the 1 GB free-plan storage':''}</span>
  </div></div>
  {percent!==null&&<div className="usageMeter"><span style={{width:Math.min(100,percent)+'%'}} className={percent>=80?'weak':percent>=50?'good':'excellent'}></span></div>}
  {db&&<div className="usageGrid">
   <div className="usageStat"><span>Substandard photos</span><b>{db.substandardCount}</b><em>{formatBytes(db.substandardBytes)} held</em></div>
   <div className="usageStat"><span>Finding photos</span><b>{db.findingCount}</b><em>{formatBytes(db.findingBytes)} held</em></div>
   <div className="usageStat"><span>All photos</span><b>{db.totalCount}</b><em>{formatBytes(db.totalBytes)} held</em></div>
   <div className="usageStat"><span>Cleared after 7 days</span><b>{db.clearedCount}</b><em>{formatBytes(db.clearedBytes)} freed</em></div>
  </div>}
  {measured&&<div className="usageGrid measuredGrid">
   <div className="usageStat"><span>Full-size files</span><b>{measured.photoCount}</b><em>{formatBytes(measured.photoBytes)}</em></div>
   <div className="usageStat"><span>Thumbnails</span><b>{measured.thumbCount}</b><em>{formatBytes(measured.thumbBytes)}</em></div>
   <div className="usageStat"><span>Files in bucket</span><b>{measured.photoCount+measured.thumbCount}</b><em>{formatBytes(measured.photoBytes+measured.thumbBytes)}</em></div>
   <div className="usageStat"><span>Folders checked</span><b>{measured.scanned}{measured.folders?' / '+measured.folders:''}</b><em>{measured.partial?'measuring…':'complete'}</em></div>
  </div>}
  {error&&<div className="notice"><AlertTriangle/><p>{error}</p></div>}
  <div className="stack">
   <button className="secondary" disabled={!!busy} onClick={loadCounts}>{busy==='db'?'Reading…':'Refresh counts'}</button>
   <button className="secondary" disabled={!!busy} onClick={measure}>{busy==='measure'?'Measuring…':'Measure exact storage'}</button>
  </div>
  <p className="hint">Counts come from the photo records and are instant. Measuring walks every photo folder to add up the real file sizes, including thumbnails; it reads no image data, so it costs nothing in egress.</p>
 </div>;
}
const backfillStore={scan:null,progress:null,busy:'',stop:false};
let adminTab='categories';
function ThumbnailBackfill({notify}){
 const[,render]=useState(0);
 const set=patch=>{Object.assign(backfillStore,patch);render(n=>n+1)};
 const{scan,progress,busy}=backfillStore;
 async function allPhotoPaths(){
  const out=[];
  for(const table of ['substandard_photos','finding_photos','store_issue_photos']){
   let from=0;
   while(true){const{data,error}=await supabase.from(table).select('storage_path').range(from,from+999);if(error)throw error;out.push(...(data||[]).map(row=>row.storage_path).filter(Boolean));if(!data||data.length<1000)break;from+=1000}
  }
  return [...new Set(out)];
 }
 // One list call per folder, so finding what is missing costs no image egress
 async function missingThumbs(paths){
  const byDir=new Map(),missing=[];
  for(const path of paths){const cut=path.lastIndexOf('/');if(cut<0)continue;const dir=path.slice(0,cut);if(!byDir.has(dir))byDir.set(dir,[]);byDir.get(dir).push(path)}
  let scanned=0;
  for(const[dir,list] of byDir){
   const{data:entries,error}=await supabase.storage.from('store-findings').list(dir,{limit:1000});
   if(error)throw error;
   const names=new Set((entries||[]).map(entry=>entry.name));
   for(const path of list){const name=path.slice(dir.length+1);if(!names.has(thumbPathFor(name)))missing.push(path)}
   scanned++;set({progress:{done:scanned,total:byDir.size,made:0,failed:0,label:'folders checked'}});
  }
  return missing;
 }
 async function runScan(){
  if(!supabase)return;set({busy:'scan',progress:null});
  try{const paths=await allPhotoPaths(),missing=await missingThumbs(paths);set({scan:{total:paths.length,missing},progress:null,busy:''});notify(missing.length?missing.length+' of '+paths.length+' photos still need a thumbnail.':'Every photo already has a thumbnail.')}
  catch(error){set({scan:null,progress:null,busy:''});notify(error.message||'The scan could not finish.',true)}
 }
 async function runBackfill(limit){
  const current=backfillStore.scan;
  if(!supabase||!current||!current.missing.length)return;
  const queue=current.missing.slice(0,limit===null?current.missing.length:limit);
  set({stop:false,busy:'build',progress:{done:0,made:0,failed:0,total:queue.length,label:'processed'}});
  let done=0,made=0,failed=0;
  for(const path of queue){
   if(backfillStore.stop)break;
   try{
    const{data:blob,error}=await supabase.storage.from('store-findings').download(path);
    if(error||!blob)throw error||new Error('download failed');
    const thumb=await makeThumb(blob);
    if(!thumb)throw new Error('could not render a thumbnail');
    const{error:uploadError}=await supabase.storage.from('store-findings').upload(thumbPathFor(path),thumb,{contentType:'image/webp',upsert:true});
    if(uploadError)throw uploadError;
    made++;
   }catch{failed++}
   done++;set({progress:{done,made,failed,total:queue.length,label:'processed'}});
  }
  const processed=new Set(queue.slice(0,done)),stopped=backfillStore.stop;
  set({busy:'',scan:{...current,missing:current.missing.filter(path=>!processed.has(path))}});
  notify(made+' thumbnail'+(made===1?'':'s')+' created'+(failed?', '+failed+' failed':'')+(stopped?' (stopped early)':'')+'. Run the scan again to confirm.');
 }
 return <section className="panel settingsPanel"><h2>Thumbnail Backfill</h2>
  <p>Photos uploaded before thumbnails existed are still served at full size in every list, which is the main driver of monthly egress. This creates the missing <code>.t.webp</code> thumbnails one batch at a time. Nothing is deleted and photos that already have one are skipped, so it is safe to stop and resume.</p>
  <div className="stack"><button className="secondary" disabled={!!busy} onClick={runScan}>{busy==='scan'?'Scanning…':'Scan for missing thumbnails'}</button></div>
  {scan&&<div className="notice"><AlertTriangle/><p><strong>{scan.missing.length}</strong> of {scan.total} photos have no thumbnail. Building them all downloads roughly {Math.max(1,Math.round(scan.missing.length*0.17))} MB once, then cuts list egress for those photos by about eight times.</p></div>}
  {scan&&scan.missing.length>0&&<div className="stack">
   <button className="secondary" disabled={!!busy} onClick={()=>runBackfill(10)}>Build 10 (test run)</button>
   <button className="secondary" disabled={!!busy} onClick={()=>runBackfill(100)}>Build 100</button>
   <button className="primary" disabled={!!busy} onClick={()=>runBackfill(null)}>Build all {scan.missing.length}</button>
   {busy==='build'&&<button className="secondary danger" onClick={()=>set({stop:true})}>Stop</button>}
  </div>}
  {progress&&<div className="notice good"><CheckCircle2/><p>{progress.done} of {progress.total} {progress.label}{progress.label==='processed'?' · '+progress.made+' created'+(progress.failed?' · '+progress.failed+' failed':''):''}</p></div>}
 </section>;
}
const ISSUE_PHOTO_MAX=6;
const ISSUE_CATEGORIES=[['OPERATIONS','Operations'],['EQUIPMENT','Equipment'],['MANPOWER','Manpower'],['SUPPLY','Supply'],['FACILITY','Facility'],['SAFETY','Safety'],['OTHER','Others']];
const ISSUE_STATUSES=[['OPEN','Open'],['IN_PROGRESS','In Progress'],['RESOLVED','Resolved']];
const issueCategoryName=(row,cats)=>{const found=(cats||[]).find(entry=>entry.id===(row&&row.category_id));if(found)return found.name;const legacy=row&&row.category;return(ISSUE_CATEGORIES.find(([id])=>id===legacy)||[,'Others'])[1]};
const issueStatusName=value=>(ISSUE_STATUSES.find(([id])=>id===value)||[,'Open'])[1];
const issueAge=row=>Math.max(0,Math.floor((Date.now()-new Date(row.created_at).getTime())/86400000));
function IssueBadge({status}){return <span className={'issueStatus '+String(status||'OPEN').toLowerCase()}>{issueStatusName(status)}</span>}
function IssuePriority({value}){return <span className={'badge priority '+String(value||'MEDIUM').toLowerCase()}>{value||'MEDIUM'}</span>}

function AddStoreIssue({stores,cats,user,onClose,onSave,notify}){
 const only=stores.length===1?stores[0].id:'';
 const[form,setForm]=useState({store_id:only,title:'',details:'',category_id:'',priority:'MEDIUM'}),[photos,setPhotos]=useState([]),[saving,setSaving]=useState(false),submitting=useRef(false);
 const set=(key,value)=>setForm(current=>({...current,[key]:value}));
 async function submit(event){
  event.preventDefault();
  if(!form.store_id||!form.category_id||!form.title.trim()||!form.details.trim()){notify('Complete the store, category, title, and details.',true);return}
  if(submitting.current)return;submitting.current=true;setSaving(true);
  try{await onSave(form,photos);photos.forEach(photo=>URL.revokeObjectURL(photo.url));onClose()}catch(error){notify(error.message||'The issue could not be saved.',true)}finally{submitting.current=false;setSaving(false)}
 }
 return <div className="sheetWrap"><div className="sheet"><header><button className="iconBtn" onClick={onClose}><X/></button><div><span className="eyebrow">{roleName(user.role)}</span><h2>Raise an Issue or Concern</h2></div></header><form onSubmit={submit}>
  <div className="field"><label>Store</label><select value={form.store_id} onChange={event=>set('store_id',event.target.value)} required><option value="" disabled>Select Store</option>{stores.map(store=><option value={store.id} key={store.id}>{store.store_code} · {store.store_name}</option>)}</select></div>
  <div className="field"><label>Category</label><select value={form.category_id} onChange={event=>set('category_id',event.target.value)} required><option value="" disabled>Select Category</option>{(cats||[]).map(cat=><option value={cat.id} key={cat.id}>{cat.name}</option>)}</select>{!(cats||[]).length&&<small className="hint">Add categories in Settings &rarr; Categories.</small>}</div>
  <div className="field"><label>Priority</label><div className="segmented">{['LOW','MEDIUM','HIGH','CRITICAL'].map(value=><button type="button" key={value} className={form.priority===value?'active '+value.toLowerCase():''} onClick={()=>set('priority',value)}>{value}</button>)}</div></div>
  <div className="field"><label>Title</label><input maxLength="200" value={form.title} onChange={event=>set('title',event.target.value)} placeholder="What is the issue?"/></div>
  <div className="field"><label>Details</label><textarea rows="5" maxLength="4000" value={form.details} onChange={event=>set('details',event.target.value)} placeholder="Describe the issue, what has been tried, and what support is needed…"/></div>
  <PhotoPicker photos={photos} setPhotos={setPhotos} label="Pictures (optional, up to 2)" photoType="ISSUE" maxPhotos={2}/>
  <button className="primary submit" disabled={saving}>{saving?'Saving…':'Submit Issue'}</button>
 </form></div></div>;
}

let swReloaded=false;
const PUSH_PUBLIC_KEY=import.meta.env.VITE_VAPID_PUBLIC_KEY||'';
const pushCapable=()=>typeof navigator!=='undefined'&&'serviceWorker'in navigator&&typeof window!=='undefined'&&'PushManager'in window&&'Notification'in window;
const pushReady=()=>pushCapable()&&!!PUSH_PUBLIC_KEY;
function vapidKeyBytes(key){const padded=(key+'='.repeat((4-key.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/');const raw=atob(padded),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);return bytes}
function swRegistration(){
 return Promise.race([navigator.serviceWorker.ready,new Promise((resolve,reject)=>setTimeout(()=>reject(new Error('The background service is not running yet. Reload the page once, then try again.')),8000))]);
}
async function currentPushSubscription(){
 if(!pushCapable())return null;
 try{const registration=await swRegistration();return await registration.pushManager.getSubscription()}catch(error){return null}
}
async function enablePush(user){
 if(!pushCapable())throw new Error('This browser cannot show notifications. On an iPhone, use Share then Add to Home Screen, open the app from there, and try again.');
 if(!PUSH_PUBLIC_KEY)throw new Error('Push is not configured for this build. Set VITE_VAPID_PUBLIC_KEY and build again.');
 const permission=await Notification.requestPermission();
 if(permission!=='granted')throw new Error(permission==='denied'?'Notifications are blocked for this site. Allow them in the browser site settings, then try again.':'Permission was not granted.');
 const registration=await swRegistration();
 let subscription=await registration.pushManager.getSubscription();
 if(subscription){
  const existing=subscription.options&&subscription.options.applicationServerKey;
  const wanted=vapidKeyBytes(PUSH_PUBLIC_KEY);
  const same=existing&&new Uint8Array(existing).length===wanted.length&&new Uint8Array(existing).every((byte,index)=>byte===wanted[index]);
  if(!same){await subscription.unsubscribe().catch(()=>{});subscription=null}
 }
 if(!subscription)subscription=await registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:vapidKeyBytes(PUSH_PUBLIC_KEY)});
 const json=subscription.toJSON();
 if(!json||!json.endpoint||!json.keys)throw new Error('This device did not return a usable subscription.');
 if(supabase){
  const{error}=await supabase.from('push_subscriptions').upsert({user_id:user.id,endpoint:json.endpoint,p256dh:json.keys.p256dh,auth:json.keys.auth,user_agent:String(navigator.userAgent||'').slice(0,300),last_seen_at:new Date().toISOString()},{onConflict:'endpoint'});
  if(error)throw error;
 }
 return true;
}
async function disablePush(){
 const subscription=await currentPushSubscription();
 if(!subscription)return;
 const json=subscription.toJSON();
 await subscription.unsubscribe().catch(()=>{});
 if(supabase&&json&&json.endpoint)await supabase.from('push_subscriptions').delete().eq('endpoint',json.endpoint);
}
function PushPrompt({user,notify}){
 const[state,setState]=useState('hide'),[busy,setBusy]=useState(false),[failed,setFailed]=useState(false);
 const key='sn_push_prompt:'+(user.id||'anon');
 useEffect(()=>{let cancelled=false,timer=null;
  (async()=>{
   if(!PUSH_PUBLIC_KEY||!pushCapable())return;
   try{if(sessionStorage.getItem(key))return}catch(error){}
   let until=0;try{until=Number(localStorage.getItem(key)||0)}catch(error){}
   if(until>Date.now())return;
   const blocked=Notification.permission==='denied';
   const subscription=blocked?null:await currentPushSubscription();
   if(cancelled)return;
   if(!blocked&&subscription&&Notification.permission==='granted')return;
   timer=setTimeout(()=>{if(!cancelled)setState(blocked?'blocked':'ask')},1500);
  })();
  return()=>{cancelled=true;if(timer)clearTimeout(timer)}},[user.id]);
 function laterThisSession(){try{sessionStorage.setItem(key,'1')}catch(error){}setState('hide')}
 function laterForAWeek(){try{localStorage.setItem(key,String(Date.now()+7*86400000))}catch(error){}setState('hide')}
 async function turnOn(){setBusy(true);
  try{await enablePush(user);setState('hide');notify('Notifications are on for this device.')}
  catch(error){if(typeof Notification!=='undefined'&&Notification.permission==='denied'){setState('blocked')}else setFailed(true);notify(error.message||'Notifications could not be turned on.',true)}
  finally{setBusy(false)}
 }
 if(state==='hide')return null;
 return <div className="pushModalWrap" role="dialog" aria-modal="true">
  <div className="pushModal">
   <div className="pushModalIcon"><Bell/></div>
   {state==='ask'?<>
    <h2>Turn on notifications</h2>
    <p>Get a pop-up the moment somebody replies to an issue or raises a new one, even when Store Notes is closed.</p>
    <p className="pushModalNote">This is required. Do it once on each device you use; your phone and your computer are separate.</p>
    <button className="primary" disabled={busy} onClick={turnOn}>{busy?'Turning on\u2026':'Turn on notifications'}</button>
    {failed&&<><p className="pushModalNote">This device could not register with the push service. Check the internet connection and try again, or carry on and set it up later.</p><button className="linkBtn" disabled={busy} onClick={laterThisSession}>Continue without notifications</button></>}
   </>:<>
    <h2>Notifications are blocked</h2>
    <p>This device refused notifications earlier, so the app can no longer ask. You can still switch them back on yourself.</p>
    <p className="pushModalNote">On a computer: click the padlock at the left of the address bar, set Notifications to Allow, then reload. On a phone: browser menu, Settings, Site settings, Notifications, then allow this site.</p>
    <button className="primary" onClick={laterForAWeek}>Got it</button>
   </>}
  </div>
 </div>;
}

function PushCard({user,notify}){
 const[state,setState]=useState('checking'),[busy,setBusy]=useState(false);
 useEffect(()=>{let cancelled=false;
  (async()=>{
   if(!pushCapable()){if(!cancelled)setState('unsupported');return}
   if(!PUSH_PUBLIC_KEY){if(!cancelled)setState('unconfigured');return}
   if(Notification.permission==='denied'){if(!cancelled)setState('blocked');return}
   const subscription=await currentPushSubscription();
   if(!cancelled)setState(subscription&&Notification.permission==='granted'?'on':'off');
  })();
  return()=>{cancelled=true}},[]);
 async function turnOn(){setBusy(true);try{await enablePush(user);setState('on');notify('Notifications are on for this device.')}catch(error){if(typeof Notification!=='undefined'&&Notification.permission==='denied')setState('blocked');notify(error.message||'Notifications could not be turned on.',true)}finally{setBusy(false)}}
 async function turnOff(){setBusy(true);try{await disablePush();setState('off');notify('Notifications are off for this device.')}catch(error){notify(error.message||'Notifications could not be turned off.',true)}finally{setBusy(false)}}
 if(state==='checking')return null;
 if(state==='unconfigured'&&user.role!=='regional_manager')return null;
 const copy={
  on:['Notifications are on for this device','Replies and new issues reach you even when Store Notes is closed.'],
  off:['Turn on notifications for this device','Get a pop-up when somebody comments or raises an issue, even when Store Notes is closed.'],
  blocked:['Notifications are blocked for this device','Open the padlock in the address bar, or Site settings on the phone, allow Notifications, then reload this page.'],
  unsupported:['Notifications are not available in this browser','On an iPhone, open Share then Add to Home Screen and open the app from there. On Android use Chrome.'],
  unconfigured:['Push is not set up for this build','Generate the VAPID keys, set VITE_VAPID_PUBLIC_KEY before npm run build, and deploy the notify-comment function. See PUSH_SETUP.md.']
 }[state];
 return <section className={'panel pushCard '+state}>
  <div className="pushIcon"><Bell/></div>
  <div className="pushText"><strong>{copy[0]}</strong><small>{copy[1]}</small></div>
  {state==='off'&&<button className="primary" disabled={busy} onClick={turnOn}>{busy?'Turning on\u2026':'Turn on notifications'}</button>}
  {state==='on'&&<button className="secondary" disabled={busy} onClick={turnOff}>{busy?'Please wait\u2026':'Turn off'}</button>}
 </section>;
}

function StoreIssueDetail({item,stores,cats,people,user,onBack,onComment,onStatus,onUpdate,onDelete,onAddPhotos,onCategory,notify}){
 const[comments,setComments]=useState([]),[comment,setComment]=useState(''),[update,setUpdate]=useState(''),[busy,setBusy]=useState(false),[gallery,setGallery]=useState([]),[viewer,setViewer]=useState(null),[extra,setExtra]=useState([]),[picker,setPicker]=useState(false),[uploading,setUploading]=useState(false);
 const store=stores.find(entry=>entry.id===item.store_id),owns=user.role==='store_manager'||user.role==='regional_manager',canAddPhotos=['store_manager','area_manager','regional_manager'].includes(user.role),slotsLeft=Math.max(0,ISSUE_PHOTO_MAX-gallery.length);
 async function loadGallery(){
  if(!supabase)return;
  try{
   const{data,error}=await supabase.from('store_issue_photos').select('*').eq('issue_id',item.id).order('created_at');
   if(error)throw error;
   const list=data||[];
   if(!list.length){setGallery([]);return}
   const thumbs=await pictureUrls(list.map(row=>row.storage_path)),fulls=await signedUrlsFor(list.map(row=>row.storage_path));
   setGallery(list.map((row,index)=>({...row,url:thumbs[index]||fulls[index]||'',fullUrl:fulls[index]||thumbs[index]||''})).filter(row=>row.url));
  }catch(error){}
 }
 async function submitPhotos(){
  if(!extra.length)return;setUploading(true);
  try{await onAddPhotos(item,extra);extra.forEach(photo=>URL.revokeObjectURL(photo.url));setExtra([]);setPicker(false);await loadGallery();notify('Pictures added to this issue.')}
  catch(error){notify(error.message||'The pictures could not be added.',true)}finally{setUploading(false)}
 }
 useEffect(()=>{let cancelled=false;if(!supabase)return;
  supabase.from('store_issue_comments').select('*,profiles(full_name,role)').eq('issue_id',item.id).order('created_at')
   .then(({data,error})=>{if(error)throw error;if(!cancelled)setComments(data||[])})
   .catch(error=>!cancelled&&notify(error.message,true));
  loadGallery();
  return()=>{cancelled=true}},[item.id]);
 useEffect(()=>{if(!supabase)return;
  const channel=supabase.channel('issue-comments-'+item.id)
   .on('postgres_changes',{event:'INSERT',schema:'public',table:'store_issue_comments',filter:'issue_id=eq.'+item.id},({new:row})=>{
    if(!row)return;
    const author=(people||[]).find(entry=>entry.id===row.user_id);
    setComments(current=>current.some(entry=>entry.id===row.id)?current:[...current,{...row,profiles:author?{full_name:author.full_name,role:author.role}:row.profiles}]);
   }).subscribe();
  return()=>{supabase.removeChannel(channel)}},[item.id,people]);
 async function addComment(){
  if(!comment.trim())return;setBusy(true);
  try{const saved=await onComment(item,comment.trim());const row={id:saved&&saved.id||crypto.randomUUID(),comment:comment.trim(),created_at:saved&&saved.created_at||new Date().toISOString(),...(saved||{}),profiles:{full_name:user.full_name,role:user.role}};setComments(current=>current.some(entry=>entry.id===row.id)?current:[...current,row]);setComment('')}
  catch(error){notify(error.message,true)}finally{setBusy(false)}
 }
 async function postUpdate(){
  if(!update.trim())return;setBusy(true);
  try{await onUpdate(item,update.trim());setUpdate('')}catch(error){notify(error.message,true)}finally{setBusy(false)}
 }
 async function changeCategory(categoryId){
  if(!categoryId||categoryId===item.category_id)return;setBusy(true);
  try{await onCategory(item,categoryId)}catch(error){notify(error.message,true)}finally{setBusy(false)}
 }
 async function changeStatus(status){
  setBusy(true);
  try{await onStatus(item,status)}catch(error){notify(error.message,true)}finally{setBusy(false)}
 }
 return <main className="content detail"><button className="back" onClick={onBack}><ArrowLeft/> Back to issues</button>
  <div className="detailHead"><div><span className="eyebrow">{store?.store_code} · {store?.store_name}</span><h1>{item.title}</h1>
   <div className="badges"><span className="badge">{issueCategoryName(item,cats)}</span><IssuePriority value={item.priority}/><IssueBadge status={item.status}/>{item.status!=='RESOLVED'&&issueAge(item)>=7&&<span className="badge overdue">{issueAge(item)} DAYS OPEN</span>}</div></div>
   {user.role==='regional_manager'&&<div className="detailActions"><button className="secondary danger" onClick={onDelete}><Trash2/> Delete</button></div>}</div>
  <div className="detailGrid">
   <section className="panel"><h2>Details</h2><p className="observation">{item.details}</p>
    <dl><div><dt>Category</dt><dd>{owns?<select className="inlineSelect" value={item.category_id||''} disabled={busy} onChange={event=>changeCategory(event.target.value)}><option value="" disabled>{issueCategoryName(item,cats)}</option>{(cats||[]).map(cat=><option value={cat.id} key={cat.id}>{cat.name}</option>)}</select>:issueCategoryName(item,cats)}</dd></div><div><dt>Priority</dt><dd>{item.priority}</dd></div><div><dt>Raised</dt><dd>{fmtDateTime(item.created_at)}</dd></div><div><dt>Status</dt><dd><IssueBadge status={item.status}/></dd></div><div><dt>Resolved</dt><dd>{fmtDateTime(item.resolved_at)}</dd></div></dl>
    {item.latest_update&&<div className="latestUpdate"><strong>Latest update</strong><p>{item.latest_update}</p></div>}
    {gallery.length>0&&<div className="issueGallery">{gallery.map((photo,index)=><button key={photo.id} onClick={()=>setViewer(index)} aria-label={'Open picture '+(index+1)}><img src={photo.url} loading="lazy" alt="Issue picture"/></button>)}</div>}
    {canAddPhotos&&<div className="issuePhotoAdd">{picker?<>
     <PhotoPicker photos={extra} setPhotos={setExtra} label={'Add pictures ('+gallery.length+' of '+ISSUE_PHOTO_MAX+' used)'} photoType="ISSUE" maxPhotos={slotsLeft}/>
     <div className="stack"><button className="primary" disabled={uploading||!extra.length} onClick={submitPhotos}>{uploading?'Uploading…':'Upload pictures'}</button><button className="secondary" disabled={uploading} onClick={()=>{extra.forEach(photo=>URL.revokeObjectURL(photo.url));setExtra([]);setPicker(false)}}>Cancel</button></div>
    </>:slotsLeft?<button className="secondary addPics" onClick={()=>setPicker(true)}><Camera/> Add pictures</button>:<p className="hint">Picture limit reached ({ISSUE_PHOTO_MAX} pictures).</p>}</div>}
   </section>
   <section className="panel actionPanel"><h2>Store action</h2>
    {owns?<>
     <div className="stack">
      {item.status==='OPEN'&&<button className="primary" disabled={busy} onClick={()=>changeStatus('IN_PROGRESS')}><RefreshCw/> Mark In Progress</button>}
      {item.status!=='RESOLVED'&&<button className="secondary" disabled={busy} onClick={()=>changeStatus('RESOLVED')}><CheckCircle2/> Mark Resolved</button>}
      {item.status==='RESOLVED'&&<button className="secondary" disabled={busy} onClick={()=>changeStatus('OPEN')}><RefreshCw/> Reopen Issue</button>}
     </div>
     <div className="commentBox"><textarea value={update} onChange={event=>setUpdate(event.target.value)} placeholder="Post a progress update the managers will see…"/><button className="secondary" disabled={busy||!update.trim()} onClick={postUpdate}>Post update</button></div>
    </>:<p className="hint">The Store Manager owns this issue. Add a comment below to reply or give direction.</p>}
   </section>
  </div>
  <section className="panel"><h2>Comments and replies</h2>
   <div className="commentBox"><textarea value={comment} onChange={event=>setComment(event.target.value)} placeholder="Reply to the store…"/><button className="primary" disabled={busy||!comment.trim()} onClick={addComment}><MessageSquare/> Add comment</button></div>
   <div className="timeline">{comments.map(row=><div className="event" key={row.id}><span></span><div><strong>{row.profiles?.full_name||'Store Notes user'}</strong><em className="commentRole">{roleName(row.profiles?.role)}</em><p>{row.comment}</p><small>{fmtDateTime(row.created_at)}</small></div></div>)}</div>
   {!comments.length&&<p className="hint">No comments yet.</p>}
  </section>
  {viewer!==null&&gallery[viewer]&&<div className="imageViewer" role="dialog" aria-modal="true"><button className="viewerClose" onClick={()=>setViewer(null)} aria-label="Close picture"><X/></button>{gallery.length>1&&<button className="viewerPrev" onClick={()=>setViewer((viewer-1+gallery.length)%gallery.length)} aria-label="Previous"><ArrowLeft/></button>}<img src={gallery[viewer].fullUrl||gallery[viewer].url} alt={'Issue picture '+(viewer+1)}/>{gallery.length>1&&<button className="viewerNext" onClick={()=>setViewer((viewer+1)%gallery.length)} aria-label="Next"><ChevronRight/></button>}<div className="viewerCaption">Picture {viewer+1} of {gallery.length}</div></div>}
 </main>;
}

function StoreIssuesPage({rows,stores,cats,user,ready,onAdd,onOpen}){
 const[search,setSearch]=useState(''),[openStore,setOpenStore]=useState(''),[statusFilter,setStatusFilter]=useState('ALL'),[cardView,setCardView]=useState(''),[exporting,setExporting]=useState(false),cardRef=useRef(null);
 const term=search.trim().toLowerCase();
 const matches=row=>!term||[row.title,row.details,row.latest_update,issueCategoryName(row,cats),stores.find(entry=>entry.id===row.store_id)?.store_name,stores.find(entry=>entry.id===row.store_id)?.store_code].join(' ').toLowerCase().includes(term);
 const visible=rows.filter(matches);
 const counts={OPEN:visible.filter(row=>row.status==='OPEN').length,IN_PROGRESS:visible.filter(row=>row.status==='IN_PROGRESS').length,RESOLVED:visible.filter(row=>row.status==='RESOLVED').length};
 const lines=stores.map(store=>{
  const storeRows=visible.filter(row=>row.store_id===store.id);
  if(!storeRows.length)return null;
  const open=storeRows.filter(row=>row.status!=='RESOLVED');
  return {store,rows:storeRows,
   OPEN:storeRows.filter(row=>row.status==='OPEN').length,
   IN_PROGRESS:storeRows.filter(row=>row.status==='IN_PROGRESS').length,
   RESOLVED:storeRows.filter(row=>row.status==='RESOLVED').length,
   total:storeRows.length,
   oldest:open.length?Math.max(...open.map(issueAge)):0,
   worst:open.map(row=>({CRITICAL:4,HIGH:3,MEDIUM:2,LOW:1}[row.priority]||0)).sort((a,b)=>b-a)[0]||0};
 }).filter(Boolean).sort((a,b)=>(b.OPEN+b.IN_PROGRESS)-(a.OPEN+a.IN_PROGRESS)||b.oldest-a.oldest||a.store.store_name.localeCompare(b.store.store_name));
 const canRaise=user.role==='store_manager'||user.role==='regional_manager';
 const openCell=(storeId,status)=>{
  if(openStore===storeId&&statusFilter===status){setOpenStore('');return}
  setOpenStore(storeId);setStatusFilter(status);
 };
 const priorityRank={CRITICAL:4,HIGH:3,MEDIUM:2,LOW:1};
 return <main className="content">
  <div className="pageTitle"><div><span className="eyebrow">Store voice</span><h1>Store Major Issues and Concerns</h1><p>Raised by the store. Area and Regional Managers reply here.</p></div>{canRaise&&<button className="primary desktopAdd" onClick={onAdd}><Plus/> Raise Issue</button>}</div>
  {!ready&&<div className="notice"><AlertTriangle/><p>Store Issues setup is required. Run the generated substandard SQL in Supabase, then refresh this page.</p></div>}
  <div className="stats"><Stat label="Open" value={counts.OPEN} tone="orange" active={cardView==='OPEN'} onClick={()=>setCardView(cardView==='OPEN'?'':'OPEN')}/><Stat label="In Progress" value={counts.IN_PROGRESS} tone="blue" active={cardView==='IN_PROGRESS'} onClick={()=>setCardView(cardView==='IN_PROGRESS'?'':'IN_PROGRESS')}/><Stat label="Resolved" value={counts.RESOLVED} tone="green" active={cardView==='RESOLVED'} onClick={()=>setCardView(cardView==='RESOLVED'?'':'RESOLVED')}/><Stat label="Total" value={visible.length} active={cardView==='TOTAL'} onClick={()=>setCardView(cardView==='TOTAL'?'':'TOTAL')}/></div>
  <div className="filters"><div className="search"><Search/><input value={search} onChange={event=>setSearch(event.target.value)} placeholder="Search title, details, store, or category"/></div></div>
  {cardView?(()=>{
   const picked=visible.filter(row=>cardView==='TOTAL'||row.status===cardView)
    .sort((a,b)=>issueAge(b)-issueAge(a)||(priorityRank[b.priority]||0)-(priorityRank[a.priority]||0));
   const state=cardView==='TOTAL'?'(all statuses)':cardView==='RESOLVED'?'resolved':cardView==='IN_PROGRESS'?'in progress':'still open';
   const heading='CMNV Stores Major Issues and Concerns '+state+' as of '+fmt(new Date());
   return <section className="panel storeSummaryPanel issueExportPanel" ref={cardRef}>
    <div className="sectionHead"><div><span className="eyebrow">Across all stores</span><h2>{heading}</h2><span className="eyebrow">{picked.length} issue{picked.length===1?'':'s'} · longest pending first</span></div>
     <button className="secondary exportPng" data-export-hide="1" disabled={exporting||!picked.length} onClick={async()=>{setExporting(true);try{await exportNodeToPng(cardRef.current,'store-issues-'+cardView.toLowerCase()+'-'+localDayKey(new Date())+'.png')}catch(error){alert(error.message||'The picture could not be created.')}finally{setExporting(false)}}}><Download/> {exporting?'Saving…':'Export PNG'}</button>
     <button className="secondary" data-export-hide="1" onClick={()=>setCardView('')}><ArrowLeft/> Back to stores</button></div>
    {picked.length?<div className="findingsTableWrap"><div className="issueExportTable">
     <div className="issueExportRow header"><span>No.</span><span className="pendingNum">Days Pending</span><span>Store</span><span>Category</span><span>Issue and Details</span><span>Priority</span><span>Status</span></div>
     {picked.map((row,index)=>{const store=stores.find(entry=>entry.id===row.store_id);
      return <div className="issueExportRow" key={row.id} onClick={()=>onOpen(row)} tabIndex="0" onKeyDown={event=>event.key==='Enter'&&onOpen(row)}>
       <span className="perfRank">{index+1}</span>
       <span className={'pendingNum'+(issueAge(row)>=7&&row.status!=='RESOLVED'?' bad':'')}><b>{issueAge(row)}</b></span>
       <span><strong>{store?.store_name}</strong><small>{store?.store_code}</small></span>
       <span>{issueCategoryName(row,cats)}</span>
       <span className="issueTextCell"><strong>{row.title}</strong><small>{row.latest_update||row.details}</small></span>
       <span><IssuePriority value={row.priority}/></span>
       <span><IssueBadge status={row.status}/></span>
      </div>})}
    </div></div>:<div className="analyticsEmpty">Nothing with this status.</div>}
   </section>;
  })():lines.length?<section className="panel storeSummaryPanel">
   <div className="sectionHead"><div><span className="eyebrow">Organized by store</span><h2>Issues by Store</h2></div><small>Click a number to see those issues. Click a store to open it.</small></div>
   <div className="findingsTableWrap"><div className="issueTable">
    <div className="issueRow header"><span>Store</span><span className="countHead">Open</span><span className="countHead">In Progress</span><span className="countHead">Resolved</span><span className="countHead">Total</span><span className="pendingNum">Oldest Open</span></div>
    {lines.map(line=>{
     const isOpen=openStore===line.store.id;
     const shown=line.rows.filter(row=>statusFilter==='ALL'||row.status===statusFilter)
      .sort((a,b)=>(a.status==='RESOLVED')-(b.status==='RESOLVED')||(priorityRank[b.priority]||0)-(priorityRank[a.priority]||0)||issueAge(b)-issueAge(a));
     return <React.Fragment key={line.store.id}>
      <div className={'issueRow store'+(isOpen?' open':'')}>
       <span className="summaryStore"><button className="rowToggle" aria-expanded={isOpen} aria-label={'Show issues for '+line.store.store_name} onClick={()=>openCell(line.store.id,'ALL')}><ChevronRight/></button>
        <button className="summaryName" onClick={()=>openCell(line.store.id,'ALL')}><strong>{line.store.store_name}</strong><small>{line.store.store_code} · {line.store.area}</small></button></span>
       {['OPEN','IN_PROGRESS','RESOLVED'].map(status=><span className={'summaryCell'+(isOpen&&statusFilter===status?' active':'')} key={status}>
        {line[status]?<button onClick={()=>openCell(line.store.id,status)}><b>{line[status]}</b></button>:<em>—</em>}</span>)}
       <span className={'summaryCell total'+(isOpen&&statusFilter==='ALL'?' active':'')}><button onClick={()=>openCell(line.store.id,'ALL')}><b>{line.total}</b></button></span>
       <span className={'pendingNum'+(line.oldest>=7?' bad':'')}>{line.OPEN+line.IN_PROGRESS?line.oldest+'d':'—'}</span>
      </div>
      {isOpen&&<div className="issueExpand">
       {shown.length?shown.map(row=><button className="issueLine" key={row.id} onClick={()=>onOpen(row)}>
        <span className={'issueAge'+(issueAge(row)>=7&&row.status!=='RESOLVED'?' late':'')}>{issueAge(row)}d</span>
        <span className="issueBody"><strong>{row.title}</strong><small>{issueCategoryName(row,cats)}{row.latest_update?' · '+row.latest_update:row.details?' · '+row.details:''}</small></span>
        <IssuePriority value={row.priority}/><IssueBadge status={row.status}/><ChevronRight/>
       </button>):<p className="hint">No issues with this status.</p>}
      </div>}
     </React.Fragment>})}
   </div></div>
  </section>:<div className="panel analyticsEmpty">{term?'No issues match this search.':'No issues have been raised yet.'}</div>}
  {canRaise&&<button className="fab" aria-label="Raise issue" onClick={onAdd}><Plus/></button>}
 </main>;
}

const KRA_WEIGHTS={correction:.6,acknowledge:.2,speed:.2};
const KRA_ACK_HOURS=24,KRA_FIX_TARGET_DAYS=3,KRA_MIN_PICTURES=5;
const medianOf=list=>{if(!list.length)return null;const sorted=[...list].sort((a,b)=>a-b),middle=Math.floor(sorted.length/2);return sorted.length%2?sorted[middle]:Math.round((sorted[middle-1]+sorted[middle])/2*10)/10};
const speedScore=days=>days===null?null:days<=KRA_FIX_TARGET_DAYS?100:Math.max(0,Math.round(100-(days-KRA_FIX_TARGET_DAYS)*20));
function AreaManagerKra({rows:allRows,stores,people,access,user,counts}){
 const[range,setRange]=useState('MONTH'),[open,setOpen]=useState(''),[exporting,setExporting]=useState(false),panelRef=useRef();
 const rows=filterRange(allRows,range);
 const picturesOf=list=>list.reduce((sum,row)=>sum+(counts[row.id]||0),0);
 const managerFor=storeId=>people.find(person=>person.role==='area_manager'&&access.some(entry=>entry.user_id===person.id&&entry.store_id===storeId));
 const lines=stores.map(store=>{
  const storeRows=rows.filter(row=>row.store_id===store.id),manager=managerFor(store.id),cells={};
  for(const[value] of SUBSTANDARD_CATEGORIES)cells[value]=picturesOf(storeRows.filter(row=>getSubstandardCategory(row)===value));
  const checks=countSubstandardDates(storeRows);
  const pictures=picturesOf(storeRows),done=picturesOf(storeRows.filter(row=>row.status==='DONE'));
  const correction=pictures?Math.round(done/pictures*100):null;
  const ackOnTime=storeRows.filter(row=>row.acknowledged_at&&(new Date(row.acknowledged_at)-new Date(row.created_at))<=KRA_ACK_HOURS*3600000).length;
  const acknowledge=storeRows.length?Math.round(ackOnTime/storeRows.length*100):null;
  const fixDays=storeRows.filter(row=>row.status==='DONE'&&row.resolved_at).map(row=>Math.max(0,(new Date(row.resolved_at)-new Date(row.created_at))/86400000));
  const median=fixDays.length?medianOf(fixDays):null,speed=speedScore(median);
  const visited=storeRows.length>0,scored=visited&&pictures>=KRA_MIN_PICTURES;
  let score=null;
  if(scored){
   const weight=KRA_WEIGHTS.correction+KRA_WEIGHTS.acknowledge+(speed===null?0:KRA_WEIGHTS.speed);
   score=Math.round(((correction||0)*KRA_WEIGHTS.correction+(acknowledge||0)*KRA_WEIGHTS.acknowledge+(speed===null?0:speed*KRA_WEIGHTS.speed))/weight);
  }
  return {store,manager,cells,checks,pictures,done,correction,acknowledge,median,speed,score,visited,scored,records:storeRows.length};
 });
 const mine=user.role==='area_manager'?lines.filter(line=>line.manager&&line.manager.id===user.id):lines;
 const notVisited=mine.filter(line=>!line.visited),thin=mine.filter(line=>line.visited&&!line.scored);
 let managers=[];
 for(const line of mine){
  const key=line.manager?line.manager.id:'none';
  let bucket=managers.find(entry=>entry.key===key);
  if(!bucket){bucket={key,name:line.manager?line.manager.full_name:'Unassigned',stores:[],scoredStores:[]};managers.push(bucket)}
  bucket.stores.push(line);
  if(line.scored)bucket.scoredStores.push(line);
 }
 for(const bucket of managers){
  bucket.scoredStores.sort((a,b)=>b.score-a.score||b.correction-a.correction);
  bucket.cells={};
  for(const[value] of SUBSTANDARD_CATEGORIES)bucket.cells[value]=bucket.stores.reduce((sum,line)=>sum+line.cells[value],0);
  bucket.checks=bucket.stores.reduce((sum,line)=>sum+line.checks,0);
  bucket.pictures=bucket.stores.reduce((sum,line)=>sum+line.pictures,0);
  bucket.done=bucket.stores.reduce((sum,line)=>sum+line.done,0);
  bucket.correction=bucket.pictures?Math.round(bucket.done/bucket.pictures*100):null;
  const avg=key=>{const values=bucket.scoredStores.map(line=>line[key]).filter(value=>value!==null);return values.length?Math.round(values.reduce((sum,value)=>sum+value,0)/values.length):null};
  bucket.acknowledge=avg('acknowledge');bucket.score=avg('score');
 }
 // a store with no Area Manager assigned lands in 'Unassigned'; only worth showing when it actually has findings
 const visibleManagers=managers.filter(bucket=>bucket.key!=='none'||bucket.stores.some(line=>line.visited));
 managers=visibleManagers;
 managers.sort((a,b)=>(b.score??-1)-(a.score??-1));
 const totals={cells:{},checks:0,pictures:0,done:0};
 for(const[value] of SUBSTANDARD_CATEGORIES)totals.cells[value]=managers.reduce((sum,bucket)=>sum+bucket.cells[value],0);
 totals.checks=managers.reduce((sum,bucket)=>sum+bucket.checks,0);
 totals.pictures=managers.reduce((sum,bucket)=>sum+bucket.pictures,0);
 totals.done=managers.reduce((sum,bucket)=>sum+bucket.done,0);
 totals.correction=totals.pictures?Math.round(totals.done/totals.pictures*100):null;
 const ackValues=managers.map(bucket=>bucket.acknowledge).filter(value=>value!==null);
 totals.acknowledge=ackValues.length?Math.round(ackValues.reduce((sum,value)=>sum+value,0)/ackValues.length):null;
 const scoreValues=managers.map(bucket=>bucket.score).filter(value=>value!==null);
 totals.score=scoreValues.length?Math.round(scoreValues.reduce((sum,value)=>sum+value,0)/scoreValues.length):null;
 async function exportPng(){
  setExporting(true);
  try{await exportNodeToPng(panelRef.current,'area-manager-kra-'+range.toLowerCase()+'-'+localDayKey(new Date())+'.png')}
  catch(error){alert(error.message||'The picture could not be created.')}
  finally{setExporting(false)}
 }
 if(!lines.some(line=>line.visited))return null;
 return <section className="panel pendingPanel" ref={panelRef}>
  <div className="sectionHead"><div><span className="panelKicker">Sub-Standard Findings</span><span className="eyebrow">Area Manager KRA · {rangeLabel(range)}</span><h2>Compliance Scorecard</h2></div>
   <div className="summaryActions" data-export-hide="1">
    <div className="rangePick"><label>Dates</label><select value={range} onChange={event=>setRange(event.target.value)}>{DATE_RANGES.map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></div>
    <button className="secondary exportPng" disabled={exporting} onClick={exportPng}><Download/> {exporting?'Saving…':'Export PNG'}</button>
   </div></div>
  <p className="hint">Score = correction rate 60% + acknowledged within {KRA_ACK_HOURS} hours 20% + speed against a {KRA_FIX_TARGET_DAYS}-day target 20%. Only stores visited in this period and holding at least {KRA_MIN_PICTURES} pictures are scored, so an unvisited store neither helps nor hurts. Compliance Days No. counts distinct store visit dates; pictures are counted per BADS category.</p>
  <div className="findingsTableWrap"><div className="kraTable">
   <div className="kraRow header"><span>Area Manager</span>{SUBSTANDARD_CATEGORIES.map(([value,label])=><span className="pendingNum" key={value}>{label}</span>)}<span className="pendingNum">Compliance Days No.</span><span className="pendingNum">Correction</span><span className="pendingNum">Acknowledged by Area Manager</span><span className="pendingNum">KRA</span></div>
   {managers.map(bucket=>{
    const isOpen=open===bucket.key;
    return <React.Fragment key={bucket.key}>
     <div className={'kraRow manager'+(isOpen?' open':'')} onClick={()=>setOpen(isOpen?'':bucket.key)}>
      <span className="kraName"><button type="button" className="rowToggle" aria-expanded={isOpen} aria-label={'Show stores for '+bucket.name}><ChevronRight/></button>
       <span><strong>{bucket.name}</strong><small>{bucket.scoredStores.length} of {bucket.stores.length} stores scored</small></span></span>
      {SUBSTANDARD_CATEGORIES.map(([value])=><span className={'pendingNum'+(bucket.cells[value]?'':' muted')} key={value}>{bucket.cells[value]||'—'}</span>)}
      <span className="pendingNum">{bucket.checks}</span>
      <span className={'pendingNum band '+kpiBand(bucket.correction)}>{bucket.correction===null?'—':bucket.correction+'%'}</span>
      <span className={'pendingNum band '+kpiBand(bucket.acknowledge)}>{bucket.acknowledge===null?'—':bucket.acknowledge+'%'}</span>
      <span className={'pendingNum band '+kpiBand(bucket.score)}>{bucket.score===null?'—':bucket.score}</span>
     </div>
     {isOpen&&bucket.stores.slice().sort((a,b)=>(b.score??-1)-(a.score??-1)).map((line,index)=><div className={'kraRow store'+(line.scored?'':' unscored')} key={line.store.id}>
      <span className="kraName nested"><span className="kraRank">{line.scored?index+1:'–'}</span><span><strong>{line.store.store_name}</strong><small>{line.store.store_code}{line.visited?'':' · not visited'}{line.visited&&!line.scored?' · under '+KRA_MIN_PICTURES+' pictures':''}</small></span></span>
      {SUBSTANDARD_CATEGORIES.map(([value])=><span className={'pendingNum'+(line.cells[value]?'':' muted')} key={value}>{line.cells[value]||'—'}</span>)}
      <span className="pendingNum">{line.checks||'—'}</span>
      <span className={'pendingNum band '+kpiBand(line.correction)}>{line.correction===null?'—':line.correction+'%'}</span>
      <span className={'pendingNum band '+kpiBand(line.acknowledge)}>{line.acknowledge===null?'—':line.acknowledge+'%'}</span>
      <span className={'pendingNum band '+kpiBand(line.score)}>{line.score===null?'—':line.score}</span>
     </div>)}
    </React.Fragment>})}
   <div className="kraRow totals"><span className="kraName"><strong>All area managers</strong><small>{managers.length} listed</small></span>
    {SUBSTANDARD_CATEGORIES.map(([value])=><span className="pendingNum" key={value}><b>{totals.cells[value]||'—'}</b></span>)}
    <span className="pendingNum"><b>{totals.checks}</b></span>
    <span className={'pendingNum band '+kpiBand(totals.correction)}>{totals.correction===null?'—':totals.correction+'%'}</span>
    <span className={'pendingNum band '+kpiBand(totals.acknowledge)}>{totals.acknowledge===null?'—':totals.acknowledge+'%'}</span>
    <span className={'pendingNum band '+kpiBand(totals.score)}>{totals.score===null?'—':totals.score}</span>
   </div>
  </div></div>
  {(notVisited.length>0||thin.length>0)&&<div className="kraExcluded">
   {notVisited.length>0&&<p><strong>Not visited this period ({notVisited.length}):</strong> {notVisited.map(line=>line.store.store_name).join(', ')} — excluded from the score, not counted as perfect.</p>}
   {thin.length>0&&<p><strong>Too little data ({thin.length}):</strong> {thin.map(line=>line.store.store_name+' ('+line.pictures+' pic'+(line.pictures===1?'':'s')+')').join(', ')} — under the {KRA_MIN_PICTURES}-picture minimum.</p>}
  </div>}
 </section>;
}
const PERF_WEIGHTS={projects:.4,substandard:.4,onTime:.2};
function StorePerformanceKpi({findings,substandards,stores,counts}){
 const[range,setRange]=useState('MONTH'),[exporting,setExporting]=useState(false),panelRef=useRef();
 const projectRows=filterRange(findings,range),subRows=filterRange(substandards,range);
 const picturesOf=list=>list.reduce((sum,row)=>sum+(counts[row.id]||0),0);
 const lines=stores.map(store=>{
  const projects=projectRows.filter(row=>row.store_id===store.id);
  const closed=projects.filter(row=>row.status==='CLOSED').length;
  const late=projects.filter(overdue).length;
  const projectScore=projects.length?Math.round(closed/projects.length*100):null;
  const onTimeScore=projects.length?Math.round((1-late/projects.length)*100):null;
  const subs=subRows.filter(row=>row.store_id===store.id);
  const pictures=picturesOf(subs),fixed=picturesOf(subs.filter(row=>row.status==='DONE'));
  const subScore=pictures?Math.round(fixed/pictures*100):null;
  const parts=[[projectScore,PERF_WEIGHTS.projects],[subScore,PERF_WEIGHTS.substandard],[onTimeScore,PERF_WEIGHTS.onTime]].filter(([value])=>value!==null);
  const weight=parts.reduce((sum,[,w])=>sum+w,0);
  const score=weight?Math.round(parts.reduce((sum,[value,w])=>sum+value*w,0)/weight):null;
  return {store,projects:projects.length,closed,late,projectScore,onTimeScore,pictures,fixed,subScore,score,
   active:projects.length>0||subs.length>0};
 });
 const ranked=lines.filter(line=>line.active&&line.score!==null).sort((a,b)=>b.score-a.score||b.projects+b.pictures-(a.projects+a.pictures)||a.store.store_name.localeCompare(b.store.store_name));
 const idle=lines.filter(line=>!line.active);
 const total={projects:ranked.reduce((sum,l)=>sum+l.projects,0),closed:ranked.reduce((sum,l)=>sum+l.closed,0),
  late:ranked.reduce((sum,l)=>sum+l.late,0),pictures:ranked.reduce((sum,l)=>sum+l.pictures,0),fixed:ranked.reduce((sum,l)=>sum+l.fixed,0)};
 total.projectScore=total.projects?Math.round(total.closed/total.projects*100):null;
 total.subScore=total.pictures?Math.round(total.fixed/total.pictures*100):null;
 const scores=ranked.map(l=>l.score);
 total.score=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):null;
 async function exportPng(){
  setExporting(true);
  try{await exportNodeToPng(panelRef.current,'store-performance-'+range.toLowerCase()+'-'+localDayKey(new Date())+'.png')}
  catch(error){alert(error.message||'The picture could not be created.')}
  finally{setExporting(false)}
 }
 if(!ranked.length)return null;
 return <section className="panel pendingPanel overduePanel perfPanel" ref={panelRef}>
  <div className="sectionHead"><div><span className="panelKicker">Store Performance</span><span className="eyebrow">Projects and substandard · {rangeLabel(range)}</span><h2>Store Ranking by KPI</h2></div>
   <div className="summaryActions" data-export-hide="1">
    <div className="rangePick"><label>Dates</label><select value={range} onChange={event=>setRange(event.target.value)}>{DATE_RANGES.map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></div>
    <button className="secondary exportPng" disabled={exporting} onClick={exportPng}><Download/> {exporting?'Saving…':'Export PNG'}</button>
   </div></div>
  <p className="hint">KPI = store projects completed 40% + substandard pictures corrected 40% + projects not overdue 20%. A store scoring on only one of the two is weighted on what it has, so it is never penalised for an area it had no records in.</p>
  <div className="findingsTableWrap"><div className="overdueTable perfTable">
   <div className="overdueRow header"><span>Rank</span><span>Store</span><span className="pendingNum">Projects</span><span className="pendingNum">Overdue</span><span className="pendingNum">Projects Done</span><span className="pendingNum">Substandard Pictures</span><span className="pendingNum">Pictures Fixed</span><span className="pendingNum">KPI</span></div>
   {ranked.map((line,index)=><div className={'overdueRow'+(index<3?' best':'')+(index>=ranked.length-3&&ranked.length>6?' worst':'')} key={line.store.id}>
    <span className="perfRank">{index+1}</span>
    <span><strong>{line.store.store_name}</strong></span>
    <span className="pendingNum">{line.projects||'—'}</span>
    <span className={'pendingNum'+(line.late?' bad':' muted')}>{line.late||'—'}</span>
    <span className={'pendingNum band '+kpiBand(line.projectScore)}>{line.projectScore===null?'—':line.projectScore+'%'}</span>
    <span className="pendingNum">{line.pictures||'—'}</span>
    <span className={'pendingNum band '+kpiBand(line.subScore)}>{line.subScore===null?'—':line.subScore+'%'}</span>
    <span className={'pendingNum band '+kpiBand(line.score)}><b>{line.score}</b></span>
   </div>)}
   <div className="overdueRow totals"><span className="perfRank"></span><span><strong>All stores</strong></span>
    <span className="pendingNum"><b>{total.projects}</b></span>
    <span className={'pendingNum'+(total.late?' bad':'')}><b>{total.late||'—'}</b></span>
    <span className={'pendingNum band '+kpiBand(total.projectScore)}>{total.projectScore===null?'—':total.projectScore+'%'}</span>
    <span className="pendingNum"><b>{total.pictures}</b></span>
    <span className={'pendingNum band '+kpiBand(total.subScore)}>{total.subScore===null?'—':total.subScore+'%'}</span>
    <span className={'pendingNum band '+kpiBand(total.score)}><b>{total.score}</b></span>
   </div>
  </div></div>
  {idle.length>0&&<div className="kraExcluded"><p><strong>No records in this range ({idle.length}):</strong> {idle.map(line=>line.store.store_name).join(', ')} — not ranked, and not counted as perfect.</p></div>}
 </section>;
}

function CompletionSummary({rows:allRows,stores,user,counts,onOpen}){
 const[exporting,setExporting]=useState(false),[scope,setScope]=useState('ALL'),[range,setRange]=useState('ALL'),panelRef=useRef();
 const rows=filterRange(allRows,range);
 const picturesOf=list=>list.reduce((sum,row)=>sum+(counts[row.id]||0),0);
 const lines=stores.map(store=>{
  const storeRows=rows.filter(row=>row.store_id===store.id);
  if(!storeRows.length)return null;
  const cells={};
  for(const[value] of SUBSTANDARD_CATEGORIES){
   const categoryRows=storeRows.filter(row=>getSubstandardCategory(row)===value);
   const pictures=picturesOf(categoryRows),done=picturesOf(categoryRows.filter(row=>row.status==='DONE'));
   cells[value]={pictures,done,pending:pictures-done,completion:pictures?Math.round(done/pictures*100):null};
  }
  const pictures=picturesOf(storeRows),done=picturesOf(storeRows.filter(row=>row.status==='DONE'));
  const groups=groupSubstandards(storeRows),openGroups=groups.filter(group=>group.status!=='DONE');
  return {store,cells,records:groups.length,pictures,done,pending:pictures-done,days:countSubstandardDates(storeRows),
   completion:pictures?Math.round(done/pictures*100):null,
   oldest:openGroups.length?Math.max(...openGroups.map(substandardAge)):0,
   ackPending:storeRows.filter(row=>!row.acknowledged_at).length};
 }).filter(Boolean);
 const shown=(scope==='PENDING'?lines.filter(line=>line.pending>0):lines)
  .sort((a,b)=>(a.completion??101)-(b.completion??101)||b.pending-a.pending||a.store.store_name.localeCompare(b.store.store_name));
 const total={days:lines.reduce((sum,line)=>sum+line.days,0),records:lines.reduce((sum,line)=>sum+line.records,0),pictures:lines.reduce((sum,line)=>sum+line.pictures,0),
  done:lines.reduce((sum,line)=>sum+line.done,0),pending:lines.reduce((sum,line)=>sum+line.pending,0),
  ackPending:lines.reduce((sum,line)=>sum+line.ackPending,0),cells:{}};
 for(const[value] of SUBSTANDARD_CATEGORIES){
  const pictures=lines.reduce((sum,line)=>sum+line.cells[value].pictures,0),done=lines.reduce((sum,line)=>sum+line.cells[value].done,0);
  total.cells[value]={pictures,done,pending:pictures-done,completion:pictures?Math.round(done/pictures*100):null};
 }
 total.completion=total.pictures?Math.round(total.done/total.pictures*100):null;
 async function exportPng(){
  setExporting(true);
  try{await exportNodeToPng(panelRef.current,'substandard-summary-'+range.toLowerCase()+'-'+localDayKey(new Date())+'.png')}
  catch(error){alert(error.message||'The picture could not be created.')}
  finally{setExporting(false)}
 }
 const cell=(entry,key)=>{
  const data=entry.cells[key];
  if(!data.pictures)return <span className="catCell none" key={key}><em>—</em></span>;
  return <span className={'catCell '+kpiBand(data.completion)} key={key} title={data.done+' of '+data.pictures+' pictures completed'}>
   <b>{data.pictures}</b><small>{data.completion}%</small></span>;
 };
 if(!lines.length)return <section className="panel"><div className="sectionHead"><div><span className="eyebrow">Completion summary · {rangeLabel(range)}</span><h2>Substandard Findings by Store</h2></div><div className="rangePick"><label>Dates</label><select value={range} onChange={event=>setRange(event.target.value)}>{DATE_RANGES.map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></div></div><div className="allClear"><CheckCircle2/><p>No substandard findings in this date range.</p></div></section>;
 return <section className="panel pendingPanel" ref={panelRef}>
  <div className="sectionHead"><div><span className="panelKicker">Sub-Standard Findings</span><span className="eyebrow">Summary as of {fmt(new Date())} · {rangeLabel(range)}</span><h2>Completion by Store and Category</h2></div>
   <div className="summaryActions" data-export-hide="1">
    <div className="settingsTabs metricTabs"><button className={scope==='ALL'?'active':''} onClick={()=>setScope('ALL')}>All stores</button><button className={scope==='PENDING'?'active':''} onClick={()=>setScope('PENDING')}>With pending</button></div><div className="rangePick"><label>Dates</label><select value={range} onChange={event=>setRange(event.target.value)}>{DATE_RANGES.map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></div>
    <button className="secondary exportPng" disabled={exporting} onClick={exportPng}><Download/> {exporting?'Saving…':'Export PNG'}</button>
   </div></div>
  <div className="pendingTotals"><span><b>{shown.length}</b> stores</span><span><b>{total.records}</b> records</span><span><b>{total.pictures}</b> pictures</span><span><b>{total.done}</b> completed</span><span><b>{total.pending}</b> pending</span><span><b>{total.completion===null?'—':total.completion+'%'}</b> completion</span><span><b>{total.ackPending}</b> not acknowledged</span></div>
  <div className="findingsTableWrap"><div className="pivotTable">
   <div className="pivotRow header"><span>Store</span>{SUBSTANDARD_CATEGORIES.map(([value,label])=><span className="catCell" key={value}>{label}</span>)}<span className="pendingNum">Total Pictures</span><span className="pendingNum">Compliance Days No.</span><span className="pendingNum">Pending</span><span className="pendingNum">Oldest</span><span className="pendingNum">KPI</span></div>
   {shown.map(line=><div className={'pivotRow'+(line.pending>0?' hasPending':'')+(line.oldest>=SUBSTANDARD_SLA_DAYS?' late':'')} key={line.store.id} onClick={()=>onOpen&&onOpen(line.store.id,'')}>
    <span><strong>{line.store.store_name}</strong><small>{line.store.store_code}{line.store.area?' · '+line.store.area:''}</small></span>
    {SUBSTANDARD_CATEGORIES.map(([value])=>cell(line,value))}
    <span className="pendingNum">{line.pictures}</span>
    <span className="pendingNum">{line.days||'—'}</span>
    <span className={'pendingNum'+(line.pending>0?' bad':'')}><b>{line.pending||'—'}</b></span>
    <span className="pendingNum">{line.pending>0?line.oldest+'d':'—'}</span>
    <span className={'pendingNum band '+kpiBand(line.completion)}>{line.completion===null?'—':line.completion+'%'}</span>
   </div>)}
   <div className="pivotRow totals"><span><strong>All stores</strong><small>{shown.length} listed</small></span>
    {SUBSTANDARD_CATEGORIES.map(([value])=>cell(total,value))}
    <span className="pendingNum"><b>{total.pictures}</b></span>
    <span className="pendingNum"><b>{total.days||'—'}</b></span>
    <span className={'pendingNum'+(total.pending>0?' bad':'')}><b>{total.pending||'—'}</b></span>
    <span className="pendingNum"></span>
    <span className={'pendingNum band '+kpiBand(total.completion)}>{total.completion===null?'—':total.completion+'%'}</span>
   </div>
  </div></div>
  <p className="hint">Each category cell shows total pictures with its completion underneath. Colour follows the KPI: green 90% and above, amber 75–89%, red below 75%.</p>
 </section>;
}
function StoreIssuesSummary({rows,stores,cats,user,onOpen,onOpenPage}){
 const open=rows.filter(row=>row.status!=='RESOLVED');
 const ranked=[...open].sort((a,b)=>issueAge(b)-issueAge(a)||({CRITICAL:4,HIGH:3,MEDIUM:2,LOW:1}[b.priority]||0)-({CRITICAL:4,HIGH:3,MEDIUM:2,LOW:1}[a.priority]||0));
 return <section className="panel attention"><div className="sectionHead"><div><span className="eyebrow">Store voice</span><h2>Major Issues and Concerns</h2></div><button className="link" onClick={onOpenPage}>View all</button></div>
  {ranked.length?ranked.slice(0,5).map(row=>{const store=stores.find(entry=>entry.id===row.store_id);
   return <button key={row.id} onClick={()=>onOpen(row)}>
    <span className={'rank'+(issueAge(row)>=7?' late':'')}>{issueAge(row)}d</span>
    <div><strong>{row.title}</strong><small>{store?.store_name} · {issueCategoryName(row,cats)} · {issueStatusName(row.status)}</small></div>
    <IssuePriority value={row.priority}/><ChevronRight/></button>})
   :<div className="allClear"><CheckCircle2/><p>{user.role==='store_manager'?'You have no open issues raised.':'No store has an open issue.'}</p></div>}
 </section>;
}

function App(){
 const[session,setSession]=useState(null),[authReady,setAuthReady]=useState(!configured),[user,setUser]=useState({id:'',full_name:'Loading user…',role:'store_manager'}),[stores,setStores]=useState([]),[storeLookup,setStoreLookup]=useState([]),[cats,setCats]=useState([]),[people,setPeople]=useState([]),[access,setAccess]=useState([]),[findings,setFindings]=useState([]),[substandards,setSubstandards]=useState([]),[substandardReady,setSubstandardReady]=useState(true),[selectedSubstandard,setSelectedSubstandard]=useState(null),[addSubstandard,setAddSubstandard]=useState(false),[editingSubstandard,setEditingSubstandard]=useState(false),[page,setPage]=useState('home'),[selected,setSelected]=useState(null),[add,setAdd]=useState(false),[storeContext,setStoreContext]=useState(''),[online,setOnline]=useState(navigator.onLine),[toast,setToast]=useState(null),[search,setSearch]=useState(''),[filter,setFilter]=useState('ALL'),[findingTab,setFindingTab]=useState('ALL'),[sidebar,setSidebar]=useState(false),[notifications,setNotifications]=useState([]),[unread,setUnread]=useState(0),[notifOpen,setNotifOpen]=useState(false),[editing,setEditing]=useState(false);
 const notify=(text,error=false)=>{setToast({text,error});setTimeout(()=>setToast(null),3200)};
 async function sendManyFindings(storeIds,shared,photos){if(user.role!=='regional_manager')throw new Error('Only the Regional Manager can send notes to many stores.');let completed=0;for(const storeId of storeIds){const manager=people.find(p=>p.role==='area_manager'&&access.some(a=>a.user_id===p.id&&a.store_id===storeId));if(!manager)throw new Error((stores.find(s=>s.id===storeId)?.store_name||'A selected store')+' has no Area Manager assignment.');try{await saveFinding({...shared,store_id:storeId,assigned_to:manager.id},photos);completed++}catch(error){throw new Error('Sent to '+completed+' of '+storeIds.length+' stores. '+error.message)}}notify('Note sent to '+completed+' stores. Each store has an independent required finding.')}
 useEffect(()=>{const on=()=>setOnline(navigator.onLine);addEventListener('online',on);addEventListener('offline',on);if('serviceWorker'in navigator){if(import.meta.env.PROD){const hadWorker=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('/sw.js').catch(()=>{});navigator.serviceWorker.addEventListener('controllerchange',()=>{if(swReloaded||!hadWorker)return;swReloaded=true;setTimeout(()=>location.reload(),150)})}else navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(r=>r.unregister())).catch(()=>{})}return()=>{removeEventListener('online',on);removeEventListener('offline',on)}},[]);
 useEffect(()=>{if(!supabase)return;supabase.auth.getSession().then(({data})=>{setSession(data.session);setAuthReady(true)});const{data:{subscription}}=supabase.auth.onAuthStateChange((_e,s)=>setSession(s));return()=>subscription.unsubscribe()},[]);
 useEffect(()=>{if(!supabase||!session)return;(async()=>{const[{data:p},{data:s},{data:c},{data:f}]=await Promise.all([supabase.from('profiles').select('*').eq('id',session.user.id).single(),supabase.from('stores').select('*').order('store_name'),supabase.from('categories').select('*').eq('is_active',true).order('sort_order'),supabase.from('findings').select('*').eq('is_archived',false).order('created_at',{ascending:false})]);if(p)setUser(p);if(s){setStoreLookup(s);setStores(s.filter(store=>store.is_active))}if(c)setCats(c);if(f)setFindings(f);if(p&&p.role!=='regional_manager'){const seen=localStorage.getItem('storeNotesSeen:'+p.id),items=(f||[]).filter(x=>x.status!=='CLOSED'&&(!seen||new Date(x.created_at)>new Date(seen)));setNotifications(items);setUnread(items.length)}const[{data:users},{data:accessRows}]=await Promise.all([supabase.from('profiles').select('id,full_name,role').eq('is_active',true),supabase.from('user_store_access').select('user_id,store_id')]);if(users)setPeople(users);if(accessRows)setAccess(accessRows)})().catch(e=>notify(e.message,true))},[session]);
 useEffect(()=>{if(!supabase||!session)return;reloadFindings().catch(e=>notify('Could not load the complete findings history: '+e.message,true))},[session?.user?.id]);
 useEffect(()=>{if(!supabase||!session)return;reloadSubstandards()},[session?.user?.id]);
 useEffect(()=>{if(!supabase||!session||!user.id)return;const ch=supabase.channel('findings-live-'+user.id).on('postgres_changes',{event:'*',schema:'public',table:'findings'},payload=>{reloadFindings();if(payload.eventType==='INSERT'&&user.role!=='regional_manager'&&payload.new.created_by!==user.id){const f=payload.new;setNotifications(x=>x.some(n=>n.id===f.id)?x:[f,...x]);setUnread(x=>x+1);notify('New finding received: '+f.title)}}).subscribe();return()=>{supabase.removeChannel(ch)}},[session,user.id,user.role]);
 useEffect(()=>{if(!supabase||!session||!user.id||!substandardReady)return;const channel=supabase.channel('substandard-live-'+user.id).on('postgres_changes',{event:'*',schema:'public',table:'substandard_findings'},()=>reloadSubstandards()).subscribe();return()=>{supabase.removeChannel(channel)}},[session,user.id,substandardReady]);
 async function reloadFindings(){if(!supabase)return;let all=[],from=0;while(true){const{data,error}=await supabase.from('findings').select('*').eq('is_archived',false).order('created_at',{ascending:false}).range(from,from+999);if(error)throw error;all=all.concat(data||[]);if(!data||data.length<1000)break;from+=1000}setFindings(all)}
 async function reloadSubstandards(){if(!supabase)return;let all=[],from=0;try{while(true){const{data,error}=await supabase.from('substandard_findings').select('*').order('created_at',{ascending:false}).range(from,from+999);if(error)throw error;all=all.concat(data||[]);if(!data||data.length<1000)break;from+=1000}setSubstandards(all);setSubstandardReady(true)}catch(error){setSubstandards([]);setSubstandardReady(false)}}
 // Substandard only: 7 days after the record was created the full-size picture is cleared and the thumbnail kept
 async function purgeAgedSubstandardPhotos(rows){
  if(!supabase||user.role!=='regional_manager'||!online)return;
  const stamp='sn_substandard_purge_'+localDayKey(new Date());
  try{if(sessionStorage.getItem(stamp))return}catch{}
  const cutoff=Date.now()-SUBSTANDARD_PHOTO_TTL_DAYS*86400000,aged=(rows||[]).filter(row=>new Date(row.created_at).getTime()<cutoff).map(row=>row.id);
  try{
   let cleared=0;const listings=new Map();
   for(let i=0;i<aged.length;i+=100){
    const{data,error}=await supabase.from('substandard_photos').select('id,storage_path').in('substandard_id',aged.slice(i,i+100)).is('purged_at',null);
    if(error)throw error;
    for(const photo of data||[]){
     const path=String(photo.storage_path||''),cut=path.lastIndexOf('/');if(cut<0)continue;
     const dir=path.slice(0,cut),name=path.slice(cut+1);
     if(!listings.has(dir)){const{data:entries}=await supabase.storage.from('store-findings').list(dir,{limit:200});listings.set(dir,new Set((entries||[]).map(entry=>entry.name)))}
     if(!listings.get(dir).has(thumbPathFor(name)))continue;
     const{error:removeError}=await supabase.storage.from('store-findings').remove([path]);
     if(removeError)continue;
     const{error:markError}=await supabase.from('substandard_photos').update({purged_at:new Date().toISOString()}).eq('id',photo.id);
     if(markError)throw markError;
     signedCache.delete(path);cleared++;
    }
   }
   try{sessionStorage.setItem(stamp,'1')}catch{}
   if(cleared){persistSignedCache();notify(cleared+' full-size substandard picture'+(cleared===1?'':'s')+' older than '+SUBSTANDARD_PHOTO_TTL_DAYS+' days were cleared. Thumbnails, remarks and picture counts were kept.')}
  }catch{}
 }
 useEffect(()=>{if(substandardReady&&substandards.length)purgeAgedSubstandardPhotos(substandards)},[substandardReady,substandards.length,user.role,online]);
 const[subCounts,setSubCounts]=useState({}),[substandardFocus,setSubstandardFocus]=useState(null);
 const[storeIssues,setStoreIssues]=useState([]),[storeIssuesReady,setStoreIssuesReady]=useState(false),[selectedIssue,setSelectedIssue]=useState(null),[addIssue,setAddIssue]=useState(false);
 async function reloadStoreIssues(){
  if(!supabase)return;
  try{
   let all=[],from=0;
   while(true){const{data,error}=await supabase.from('store_issues').select('*').order('created_at',{ascending:false}).range(from,from+999);if(error)throw error;all=all.concat(data||[]);if(!data||data.length<1000)break;from+=1000}
   setStoreIssues(all);setStoreIssuesReady(true);
  }catch{setStoreIssues([]);setStoreIssuesReady(false)}
 }
 useEffect(()=>{if(session&&user.id)reloadStoreIssues()},[session,user.id]);
 useEffect(()=>{if(!supabase||!session||!user.id)return;
  const channel=supabase.channel('issue-comment-alerts-'+user.id)
   .on('postgres_changes',{event:'INSERT',schema:'public',table:'store_issue_comments'},({new:row})=>{
    if(!row||row.user_id===user.id)return;
    const author=people.find(entry=>entry.id===row.user_id);
    notify((author?author.full_name:'Someone')+' replied on a store issue.');
   }).subscribe();
  return()=>{supabase.removeChannel(channel)}},[session,user.id,people]);
 useEffect(()=>{if(!storeIssues.length)return;
  const wanted=new URLSearchParams(location.search).get('issue');
  if(!wanted)return;
  const found=storeIssues.find(row=>row.id===wanted);
  if(found){setSelectedIssue(found);setPage('issues')}
  try{history.replaceState(null,'',location.pathname)}catch(error){}
 },[storeIssues]);
 useEffect(()=>{if(!supabase||!session||!user.id||!storeIssuesReady)return;const channel=supabase.channel('store-issues-live-'+user.id).on('postgres_changes',{event:'*',schema:'public',table:'store_issues'},()=>reloadStoreIssues()).subscribe();return()=>{supabase.removeChannel(channel)}},[session,user.id,storeIssuesReady]);
 async function saveStoreIssue(form,photos=[]){
  if(user.role!=='store_manager'&&user.role!=='regional_manager')throw new Error('Only a Store Manager or Regional Manager can raise an issue.');
  if(!online)throw new Error('An internet connection is required to save this issue.');
  const payload={store_id:form.store_id,title:form.title.trim(),details:form.details.trim(),category_id:form.category_id||null,priority:form.priority,created_by:user.id};
  if(!supabase){setStoreIssues(x=>[{...payload,id:crypto.randomUUID(),status:'OPEN',created_at:new Date().toISOString()},...x]);return}
  const{data,error}=await supabase.from('store_issues').insert(payload).select().single();
  if(error)throw error;
  for(const photo of (photos||[]).slice(0,2)){
   const path=form.store_id+'/issues/'+data.id+'/'+crypto.randomUUID()+'.webp';
   const{error:uploadError}=await supabase.storage.from('store-findings').upload(path,photo.file,{contentType:'image/webp'});
   if(uploadError)throw uploadError;
   await uploadThumb(path,photo.file);
   const{error:photoError}=await supabase.from('store_issue_photos').insert({issue_id:data.id,uploaded_by:user.id,storage_path:path,file_size:photo.file.size});
   if(photoError)throw photoError;
  }
  setStoreIssues(x=>[data,...x]);notify('Issue raised. Your managers can now reply.');
 }
 async function changeIssueCategory(item,categoryId){
  if(user.role!=='store_manager'&&user.role!=='regional_manager')throw new Error('Only the store or the Regional Manager can change this category.');
  let updated={...item,category_id:categoryId};
  if(supabase){const{data,error}=await supabase.from('store_issues').update({category_id:categoryId}).eq('id',item.id).select().single();if(error)throw error;updated=data}
  setStoreIssues(x=>x.map(row=>row.id===item.id?updated:row));setSelectedIssue(updated);
  notify('Category updated.');
 }
 async function addStoreIssuePhotos(item,photos=[]){
  if(!online)throw new Error('An internet connection is required to add pictures.');
  if(!supabase)throw new Error('Adding pictures needs the online database.');
  for(const photo of (photos||[]).slice(0,ISSUE_PHOTO_MAX)){
   const path=item.store_id+'/issues/'+item.id+'/'+crypto.randomUUID()+'.webp';
   const{error:uploadError}=await supabase.storage.from('store-findings').upload(path,photo.file,{contentType:'image/webp'});
   if(uploadError)throw uploadError;
   await uploadThumb(path,photo.file);
   const{error:photoError}=await supabase.from('store_issue_photos').insert({issue_id:item.id,uploaded_by:user.id,storage_path:path,file_size:photo.file.size});
   if(photoError)throw photoError;
  }
 }
 async function changeIssueStatus(item,status){
  if(user.role!=='store_manager'&&user.role!=='regional_manager')throw new Error('Only the store can change this issue status.');
  const patch=status==='RESOLVED'?{status,resolved_at:new Date().toISOString(),resolved_by:user.id}:{status,resolved_at:null,resolved_by:null};
  let updated={...item,...patch};
  if(supabase){const{data,error}=await supabase.from('store_issues').update(patch).eq('id',item.id).select().single();if(error)throw error;updated=data}
  setStoreIssues(x=>x.map(row=>row.id===item.id?updated:row));setSelectedIssue(updated);
  notify(status==='RESOLVED'?'Issue marked Resolved.':status==='IN_PROGRESS'?'Issue marked In Progress.':'Issue reopened.');
 }
 async function postIssueUpdate(item,text){
  if(user.role!=='store_manager'&&user.role!=='regional_manager')throw new Error('Only the store can post a progress update.');
  let updated={...item,latest_update:text};
  if(supabase){const{data,error}=await supabase.from('store_issues').update({latest_update:text}).eq('id',item.id).select().single();if(error)throw error;updated=data}
  setStoreIssues(x=>x.map(row=>row.id===item.id?updated:row));setSelectedIssue(updated);notify('Update posted.');
 }
 async function addIssueComment(item,comment){
  let saved=null;
  if(supabase){const{data,error}=await supabase.from('store_issue_comments').insert({issue_id:item.id,user_id:user.id,comment}).select().single();if(error)throw error;saved=data}
  notify('Comment added.');
  return saved;
 }
 async function deleteStoreIssue(){
  if(user.role!=='regional_manager'){notify('Only the Regional Manager can delete an issue.',true);return}
  const target=selectedIssue;
  if(!confirm('Permanently delete this issue and its comments? This cannot be undone.'))return;
  try{
   if(supabase){const{error}=await supabase.from('store_issues').delete().eq('id',target.id);if(error)throw error}
   setStoreIssues(x=>x.filter(row=>row.id!==target.id));setSelectedIssue(null);notify('Issue deleted.');
  }catch(error){notify(error.message,true)}
 }
 useEffect(()=>{
  if(!supabase||!substandardReady||!substandards.length){setSubCounts({});return}
  let cancelled=false;
  (async()=>{
   const ids=substandards.map(row=>row.id),counts={};
   for(let i=0;i<ids.length;i+=100){
    const{data,error}=await supabase.from('substandard_photos').select('substandard_id').in('substandard_id',ids.slice(i,i+100));
    if(error)throw error;
    for(const row of data||[])counts[row.substandard_id]=(counts[row.substandard_id]||0)+1;
   }
   if(!cancelled)setSubCounts(counts);
  })().catch(()=>{});
  return()=>{cancelled=true};
 },[substandardReady,substandards.length]);
 async function saveSubstandard(form,photos,recordId){
  if(user.role!=='regional_manager')throw new Error('Only the Regional Manager can add substandard findings.');
  if(!online)throw new Error('An internet connection is required to save this record.');
  if(!photos.length)throw new Error('At least one evidence picture is required.');
  const payload={store_id:form.store_id,category:form.category,remark:form.remark.trim(),officers_on_duty:form.officers_on_duty.trim(),created_by:user.id};
  if(recordId)payload.id=recordId;
  if(!supabase){const record={...payload,id:payload.id||crypto.randomUUID(),status:'OPEN',created_at:new Date().toISOString()};setSubstandards(x=>[record,...x]);return}
  let record;
  const{data:inserted,error}=await supabase.from('substandard_findings').insert(payload).select().single();
  if(error){
   // a retry after a half-finished save would hit the same id; adopt the existing record instead of duplicating it
   if(error.code==='23505'&&payload.id){const{data:existing,error:readError}=await supabase.from('substandard_findings').select('*').eq('id',payload.id).single();if(readError)throw error;record=existing}
   else throw error;
  }else record=inserted;
  const rows=photos.filter(photo=>photo.path).map(photo=>({substandard_id:record.id,uploaded_by:user.id,storage_path:photo.path,file_size:photo.file?photo.file.size:null}));
  if(rows.length){const{error:photoError}=await supabase.from('substandard_photos').insert(rows);if(photoError)throw photoError}
  setSubstandards(x=>[record,...x]);
 }
 async function addSubstandardComment(item,comment){if(supabase){const{error}=await supabase.from('substandard_comments').insert({substandard_id:item.id,user_id:user.id,comment});if(error)throw error}notify('Comment added.')}
 async function changeSubstandardStatus(item,status){const allowed=user.role==='store_manager'&&item.status==='OPEN'&&status==='DONE'||user.role==='regional_manager'&&item.status==='DONE'&&status==='OPEN';if(!allowed)throw new Error('This substandard action is not permitted for your role.');if(status==='DONE'&&!item.acknowledged_at)throw new Error('This finding must be acknowledged by the Area Manager before it can be marked Fixed / Done.');const patch=status==='DONE'?{status,resolved_at:new Date().toISOString(),resolved_by:user.id}:{status,resolved_at:null,resolved_by:null};const members=item._members&&item._members.length?item._members:[item],ids=members.filter(row=>status==='DONE'?row.status!=='DONE':row.status==='DONE').map(row=>row.id);if(!ids.length)return;let updated={...item,...patch};if(supabase){const{error}=await supabase.from('substandard_findings').update(patch).in('id',ids);if(error)throw error}updated={...item,...patch,_members:members.map(row=>ids.includes(row.id)?{...row,...patch}:row)};setSubstandards(x=>x.map(row=>ids.includes(row.id)?{...row,...patch}:row));setSelectedSubstandard(updated);notify(status==='DONE'?'Substandard finding marked Fixed / Done.':'Substandard finding reopened.')}
 // Move every substandard record a store recorded on one date to another store.
 // Photos are renamed first because the storage policy authorises on the store id in the path.
 async function moveSubstandardDate(storeId,day,targetStoreId){
  if(user.role!=='regional_manager')throw new Error('Only the Regional Manager can move findings between stores.');
  if(!online)throw new Error('An internet connection is required to move these records.');
  if(!targetStoreId||targetStoreId===storeId)throw new Error('Choose a different store.');
  const records=substandards.filter(row=>row.store_id===storeId&&localDayKey(row.created_at)===day),ids=records.map(row=>row.id);
  if(!ids.length)throw new Error('Nothing to move for that date.');
  if(supabase){
   const photos=[];
   for(let i=0;i<ids.length;i+=100){const{data,error}=await supabase.from('substandard_photos').select('id,storage_path,purged_at').in('substandard_id',ids.slice(i,i+100));if(error)throw error;photos.push(...(data||[]))}
   let moved=0,failed=0,firstError='';
   for(const photo of photos){
    const path=String(photo.storage_path||''),cut=path.indexOf('/');
    if(cut<0){failed++;continue}
    if(path.startsWith(targetStoreId+'/')){moved++;continue}
    const newPath=targetStoreId+path.slice(cut);
    // After the 7-day purge only the thumbnail survives, so a move succeeds if EITHER file moves.
    let movedAny=false,lastError='';
    if(!photo.purged_at){
     const{error:moveError}=await supabase.storage.from('store-findings').move(path,newPath);
     if(moveError)lastError=moveError.message||String(moveError);else movedAny=true;
    }
    const{error:thumbError}=await supabase.storage.from('store-findings').move(thumbPathFor(path),thumbPathFor(newPath));
    if(!thumbError)movedAny=true;else if(!lastError)lastError=thumbError.message||String(thumbError);
    if(!movedAny){failed++;if(!firstError)firstError=lastError;continue}
    const{error:rowError}=await supabase.from('substandard_photos').update({storage_path:newPath}).eq('id',photo.id);
    if(rowError)throw rowError;
    signedCache.delete(path);signedCache.delete(thumbPathFor(path));
    moved++;
   }
   persistSignedCache();
   if(failed){const hint=/policy|permission|denied|unauthor/i.test(firstError)?' This usually means the storage update policy has not been run yet — run the latest substandard SQL in Supabase, then try again.':'';throw new Error(moved+' picture'+(moved===1?'':'s')+' moved, '+failed+' could not be moved. The records stay with the original store.'+(firstError?' First error: '+firstError+'.':'')+hint)}
   const{error}=await supabase.from('substandard_findings').update({store_id:targetStoreId}).in('id',ids);
   if(error)throw error;
  }
  setSubstandards(x=>x.map(row=>ids.includes(row.id)?{...row,store_id:targetStoreId}:row));
  const target=storeLookup.find(store=>store.id===targetStoreId);
  notify(records.length+' record'+(records.length===1?'':'s')+' moved to '+(target?target.store_name:'the new store')+'.');
 }
 async function fixSubstandardDate(storeId,day,category){
  if(user.role!=='store_manager')throw new Error('Only the Store Manager can mark a substandard finding Fixed / Done.');
  if(!online)throw new Error('An internet connection is required to update these records.');
  const inScope=substandards.filter(row=>row.store_id===storeId&&localDayKey(row.created_at)===day&&row.status!=='DONE'&&(!category||category==='ALL'||getSubstandardCategory(row)===category));
  const records=inScope.filter(row=>row.acknowledged_at);
  if(!records.length)throw new Error('The Area Manager must acknowledge this first before it can be marked Fixed / Done.');
  const ids=records.map(row=>row.id),patch={status:'DONE',resolved_at:new Date().toISOString(),resolved_by:user.id};
  if(supabase){const{error}=await supabase.from('substandard_findings').update(patch).in('id',ids);if(error)throw error}
  setSubstandards(x=>x.map(row=>ids.includes(row.id)?{...row,...patch}:row));
  const held=inScope.length-records.length;
  notify(records.length+' record'+(records.length===1?'':'s')+' marked Fixed / Done.'+(held?' '+held+' still waiting for acknowledgement.':''));
 }
 async function acknowledgeSubstandardDate(storeId,day,category){
  if(user.role!=='area_manager')throw new Error('Only the Area Manager can acknowledge a substandard finding.');
  if(!online)throw new Error('An internet connection is required to acknowledge.');
  const records=substandards.filter(row=>row.store_id===storeId&&localDayKey(row.created_at)===day&&!row.acknowledged_at&&(!category||category==='ALL'||getSubstandardCategory(row)===category));
  if(!records.length)return;
  const ids=records.map(row=>row.id),patch={acknowledged_at:new Date().toISOString(),acknowledged_by:user.id};
  if(supabase){const{error}=await supabase.from('substandard_findings').update(patch).in('id',ids);if(error)throw error}
  setSubstandards(x=>x.map(row=>ids.includes(row.id)?{...row,...patch}:row));
  notify(records.length+' record'+(records.length===1?'':'s')+' acknowledged.');
 }
 async function acknowledgeSubstandard(item){
  if(user.role!=='area_manager')throw new Error('Only the Area Manager can acknowledge a substandard finding.');
  if(!online)throw new Error('An internet connection is required to acknowledge this record.');
  const members=item._members&&item._members.length?item._members:[item],ids=members.filter(row=>!row.acknowledged_at).map(row=>row.id);
  if(!ids.length)return;
  const patch={acknowledged_at:new Date().toISOString(),acknowledged_by:user.id};
  if(supabase){const{error}=await supabase.from('substandard_findings').update(patch).in('id',ids);if(error)throw error}
  setSubstandards(x=>x.map(row=>ids.includes(row.id)?{...row,...patch}:row));
  setSelectedSubstandard(current=>current?{...current,...patch,_ackPending:0,_members:(current._members||[]).map(row=>ids.includes(row.id)?{...row,...patch}:row)}:current);
  notify('Substandard finding acknowledged.');
 }
 async function updateSubstandard(form,newPhotos=[],removedPhotos=[]){if(user.role!=='regional_manager')throw new Error('Only the Regional Manager can edit substandard findings.');if(!online)throw new Error('An internet connection is required to update this record.');const target=selectedSubstandard,patch={category:form.category,remark:form.remark.trim(),officers_on_duty:form.officers_on_duty.trim()},mixedRemarks=(target._remarks||[]).length>1,groupPatch=mixedRemarks?{category:patch.category,officers_on_duty:patch.officers_on_duty}:patch;let updated={...target,...patch};if(supabase){const targetIds=substandardIds(target),{error}=await supabase.from('substandard_findings').update(groupPatch).in('id',targetIds);if(error)throw error;if(mixedRemarks){const{error:leadError}=await supabase.from('substandard_findings').update({remark:patch.remark}).eq('id',target.id);if(leadError)throw leadError}updated={...target,...patch,_members:(target._members||[]).map(row=>row.id===target.id?{...row,...patch}:{...row,...groupPatch})};for(const photo of newPhotos){const path=target.store_id+'/substandard/'+substandardFolder(form.category)+'/'+target.id+'/'+crypto.randomUUID()+'.webp';const{error:uploadError}=await supabase.storage.from('store-findings').upload(path,photo.file,{contentType:'image/webp'});await uploadThumb(path,photo.file);if(uploadError)throw uploadError;const{error:photoError}=await supabase.from('substandard_photos').insert({substandard_id:target.id,uploaded_by:user.id,storage_path:path,file_size:photo.file.size});if(photoError)throw photoError}if(removedPhotos.length){const ids=removedPhotos.map(photo=>photo.id),paths=removedPhotos.map(photo=>photo.storage_path);const{error:deleteError}=await supabase.from('substandard_photos').delete().in('id',ids);if(deleteError)throw deleteError;const{error:storageError}=await supabase.storage.from('store-findings').remove(withThumbs(paths));if(storageError)notify('Changes saved, but some removed picture files need manual storage cleanup.',true)}}updated={...updated,_photoVersion:Date.now()};const editedIds=substandardIds(target);setSubstandards(x=>x.map(row=>editedIds.includes(row.id)?(row.id===target.id?{...row,...patch}:{...row,...groupPatch}):row));setSelectedSubstandard(updated);notify('Substandard finding and pictures updated.')}
 async function deleteSubstandard(){if(user.role!=='regional_manager'){notify('Only the Regional Manager can delete substandard findings.',true);return}const target=selectedSubstandard,targetIds=substandardIds(target);if(!confirm('Permanently delete this substandard finding'+(targetIds.length>1?' ('+targetIds.length+' merged entries)':'')+', its pictures, and comments? This cannot be undone.'))return;try{if(supabase){const{data:photoRows,error:photoError}=await supabase.from('substandard_photos').select('storage_path').in('substandard_id',targetIds);if(photoError)throw photoError;const{data:deleted,error}=await supabase.from('substandard_findings').delete().in('id',targetIds).select('id');if(error)throw error;if(!deleted||!deleted.length)throw new Error('Delete was blocked. Run the latest substandard SQL in Supabase first.');const paths=(photoRows||[]).map(photo=>photo.storage_path);if(paths.length){const{error:storageError}=await supabase.storage.from('store-findings').remove(withThumbs(paths));if(storageError)notify('Record deleted, but some stored picture files need manual cleanup.',true)}}setSubstandards(x=>x.filter(row=>!targetIds.includes(row.id)));setSelectedSubstandard(null);setEditingSubstandard(false);notify('Substandard finding permanently deleted.')}catch(error){notify(error.message,true)}}
 async function saveFinding(form,photos){const permitted=user.role==='regional_manager'||user.role==='store_manager'&&stores.some(s=>s.id===form.store_id&&s.notes_entry_enabled);if(!permitted)throw new Error('Note entry is not activated for this store.');if(!online)throw new Error('You are offline. Your text draft is saved on this device.');if(!supabase){const st=stores.find(s=>s.id===form.store_id);const f={...form,id:crypto.randomUUID(),finding_no:(st?.store_code||'SN')+'-'+new Date().getFullYear()+'-'+String(findings.length+16).padStart(4,'0'),created_by:user.id,status:'OPEN',created_at:new Date().toISOString()};setFindings(x=>[f,...x]);notify('Finding created successfully.');return}const payload={...form,assigned_to:form.assigned_to||null,due_date:form.due_date||null,category_id:form.category_id||null,created_by:user.id};const{data:f,error}=await supabase.from('findings').insert(payload).select().single();if(error)throw error;for(let i=0;i<photos.length;i++){const p=photos[i],path=form.store_id+'/'+f.id+'/before/'+crypto.randomUUID()+'.webp';const{error:upErr}=await supabase.storage.from('store-findings').upload(path,p.file,{contentType:'image/webp'});await uploadThumb(path,p.file);if(upErr)throw upErr;await supabase.from('finding_photos').insert({finding_id:f.id,uploaded_by:user.id,storage_path:path,photo_type:'BEFORE',file_size:p.file.size})}setFindings(x=>[f,...x]);notify('Finding created successfully.')}
 async function updateFinding(form){if(user.role!=='regional_manager')throw new Error('Only the Regional Manager can edit findings.');const patch={store_id:form.store_id,assigned_to:form.assigned_to||null,category_id:form.category_id||null,priority:form.priority,title:form.title.trim(),description:form.description.trim(),due_date:form.due_date||null};let updated={...selected,...patch};if(supabase){const{data,error}=await supabase.from('findings').update(patch).eq('id',selected.id).select().single();if(error)throw error;updated=data}setFindings(x=>x.map(f=>f.id===updated.id?updated:f));setSelected(updated);notify('Finding updated successfully.')}
 async function deleteFinding(){if(user.role!=='regional_manager'){notify('Only the Regional Manager can delete findings.',true);return}if(!confirm('Permanently delete this finding, its comments, activity, and photos? This cannot be undone.'))return;try{const target=selected;if(supabase){const{data:photoRows,error:photoError}=await supabase.from('finding_photos').select('storage_path').eq('finding_id',target.id);if(photoError)throw photoError;const{data:deleted,error}=await supabase.from('findings').delete().eq('id',target.id).select('id').maybeSingle();if(error)throw error;if(!deleted)throw new Error('Delete was blocked. Run the latest workflow SQL in Supabase first.');const paths=(photoRows||[]).map(p=>p.storage_path);if(paths.length){const{error:storageError}=await supabase.storage.from('store-findings').remove(withThumbs(paths));if(storageError)notify('Finding deleted, but some stored photo files need manual cleanup.',true)}}setFindings(x=>x.filter(f=>f.id!==target.id));setSelected(null);setEditing(false);notify('Finding permanently deleted.')}catch(e){notify(e.message,true)}}
 async function logout(){setSidebar(false);setSelected(null);setSelectedSubstandard(null);setEditing(false);setEditingSubstandard(false);if(supabase)await supabase.auth.signOut()}
 async function changeStatus(f,status){try{const allowed=user.role==='regional_manager'||user.role==='area_manager'&&f.status==='OPEN'&&status==='IN_PROGRESS'||user.role==='store_manager'&&f.status==='IN_PROGRESS'&&status==='FOR_VERIFICATION';if(!allowed)throw new Error('This workflow action is not permitted for your role.');if(supabase){const patch={status};if(status==='CLOSED')Object.assign(patch,{closed_at:new Date().toISOString(),closed_by:user.id,verified_at:new Date().toISOString(),verified_by:user.id});if(status!=='CLOSED'&&f.status==='CLOSED')Object.assign(patch,{closed_at:null,closed_by:null,verified_at:null,verified_by:null});const{error}=await supabase.from('findings').update(patch).eq('id',f.id);if(error)throw error}setFindings(x=>x.map(y=>y.id===f.id?{...y,status}:y));setSelected(x=>({...x,status}));notify(status==='CLOSED'?'Finding validated and marked Done.':status==='IN_PROGRESS'&&f.status==='OPEN'?'Finding acknowledged.':'Status updated.')}catch(e){notify(e.message,true)}}
 async function uploadConfirmation(f,photos){if(user.role!=='store_manager')throw new Error('Only the Store Manager can upload correction confirmation photos.');if(!supabase){setFindings(x=>x.map(y=>y.id===f.id?{...y,status:'FOR_VERIFICATION'}:y));setSelected(x=>({...x,status:'FOR_VERIFICATION'}));notify('Confirmation uploaded and submitted for Regional validation.');return}for(const p of photos){const path=f.store_id+'/'+f.id+'/after/'+crypto.randomUUID()+'.webp';const{error:upErr}=await supabase.storage.from('store-findings').upload(path,p.file,{contentType:'image/webp'});await uploadThumb(path,p.file);if(upErr)throw upErr;const{error:rowErr}=await supabase.from('finding_photos').insert({finding_id:f.id,uploaded_by:user.id,storage_path:path,photo_type:'AFTER',file_size:p.file.size});if(rowErr)throw rowErr}const{error:statusError}=await supabase.from('findings').update({status:'FOR_VERIFICATION'}).eq('id',f.id);if(statusError)throw new Error('The confirmation picture was uploaded, but automatic submission failed: '+statusError.message);setFindings(x=>x.map(y=>y.id===f.id?{...y,status:'FOR_VERIFICATION'}:y));setSelected(x=>({...x,status:'FOR_VERIFICATION'}));notify('Confirmation uploaded and submitted for Regional validation.')}
 async function addComment(f,comment){if(supabase){const{error}=await supabase.from('finding_comments').insert({finding_id:f.id,user_id:user.id,comment});if(error)throw error}notify('Comment added.')}
 async function addCategory(name){try{if(user.role!=='regional_manager')throw new Error('Only the Regional Manager can add categories.');if(supabase){const{data,error}=await supabase.from('categories').insert({name,sort_order:cats.length+1,is_active:true}).select().single();if(error)throw error;setCats(x=>[...x,data])}else setCats(x=>[...x,{id:'c'+Date.now(),name,is_active:true,sort_order:x.length+1}]);notify('Category added.')}catch(e){notify(e.message,true);throw e}}
 async function renameCategory(id,name){try{if(user.role!=='regional_manager')throw new Error('Only the Regional Manager can edit categories.');if(supabase){const{data,error}=await supabase.from('categories').update({name}).eq('id',id).select().single();if(error)throw error;setCats(x=>x.map(c=>c.id===id?data:c))}else setCats(x=>x.map(c=>c.id===id?{...c,name}:c));notify('Category updated.')}catch(e){notify(e.message,true);throw e}}
 const visible=useMemo(()=>findings.filter(f=>(filter==='ALL'||f.status===filter||filter==='OVERDUE'&&overdue(f))&&(!search||f.title.toLowerCase().includes(search.toLowerCase())||f.description.toLowerCase().includes(search.toLowerCase()))),[findings,filter,search]);
 const counts={OPEN:findings.filter(f=>f.status==='OPEN').length,IN_PROGRESS:findings.filter(f=>f.status==='IN_PROGRESS').length,FOR_VERIFICATION:findings.filter(f=>f.status==='FOR_VERIFICATION').length,CRITICAL:findings.filter(f=>f.priority==='CRITICAL'&&f.status!=='CLOSED').length,OVERDUE:findings.filter(overdue).length,CLOSED:findings.filter(f=>f.status==='CLOSED').length};
 const entryStores=user.role==='regional_manager'?stores:user.role==='store_manager'?stores.filter(s=>s.notes_entry_enabled):[],canCreateFinding=entryStores.length>0;
 const nav=[['home','Dashboard',Home],['stores','Stores',Store],['findings','Store Project',ClipboardList],['substandard','Substandard Findings',AlertTriangle],['issues','Store Issues',MessageSquare],['tasks','My Tasks',CheckCircle2],['verification','For Verification',ShieldCheck],['analytics','Analytics',BarChart3],['manual','Instruction Manual',BookOpen],...(user.role==='regional_manager'?[['send-many','Send to Many Stores',ClipboardList],['notes-entry','Activate Notes Entry',CheckCircle2],['users','Users',Users],['settings','Settings',Settings]]:[])];
 function navigate(p){setPage(p);setSelected(null);setSelectedSubstandard(null);setEditingSubstandard(false);setSidebar(false)}
 if(!configured)return <div className="login"><div className="loginBrand"><div className="logo">SN</div><h1>Supabase connection required</h1><p>Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, then restart npm run dev.</p></div></div>;
 if(!authReady)return <div className="splash"><div className="logo">SN</div><p>Opening Store Notes Ver.3.0…</p></div>;
 if(!session)return <Login/>;
 if(selected)return <><Shell/><Detail finding={selected} stores={storeLookup} cats={cats} people={people} user={user} onBack={()=>{setSelected(null);setEditing(false)}} onStatus={changeStatus} onComment={addComment} onPhoto={uploadConfirmation} onEdit={()=>setEditing(true)} onDelete={deleteFinding} notify={notify}/>{editing&&user.role==='regional_manager'&&<EditFinding finding={selected} stores={stores} cats={cats} people={people} access={access} onClose={()=>setEditing(false)} onSave={updateFinding} notify={notify}/>}<Toast toast={toast}/></>;
 if(selectedIssue)return <><Shell/><StoreIssueDetail item={selectedIssue} stores={storeLookup} cats={cats} people={people} user={user} onBack={()=>setSelectedIssue(null)} onComment={addIssueComment} onStatus={changeIssueStatus} onUpdate={postIssueUpdate} onDelete={deleteStoreIssue} onAddPhotos={addStoreIssuePhotos} onCategory={changeIssueCategory} notify={notify}/><Toast toast={toast}/></>;
  if(selectedSubstandard)return <><Shell/><SubstandardDetail item={selectedSubstandard} stores={storeLookup} user={user} onBack={()=>{setSelectedSubstandard(null);setEditingSubstandard(false)}} onComment={addSubstandardComment} onStatus={changeSubstandardStatus} onEdit={()=>setEditingSubstandard(true)} onDelete={deleteSubstandard} onAcknowledge={acknowledgeSubstandard} notify={notify}/>{editingSubstandard&&user.role==='regional_manager'&&<EditSubstandard item={selectedSubstandard} store={storeLookup.find(store=>store.id===selectedSubstandard.store_id)} onClose={()=>setEditingSubstandard(false)} onSave={updateSubstandard} notify={notify}/>}<Toast toast={toast}/></>;
 function Shell(){function toggleNotifications(){const next=!notifOpen;setNotifOpen(next);if(next){setUnread(0);localStorage.setItem('storeNotesSeen:'+user.id,new Date().toISOString())}}return <><aside className={'sidebar '+(sidebar?'open':'')}><div className="brand"><div className="logo">SN</div><div><strong>Store Notes Ver.3.0</strong><small>Retail Operations</small></div></div><nav>{nav.map(([id,label,I])=><button className={page===id?'active':''} key={id} onClick={()=>navigate(id)}><I/>{label}{id==='verification'&&counts.FOR_VERIFICATION>0&&<b>{counts.FOR_VERIFICATION}</b>}</button>)}</nav><div className="profile"><div className="avatar">{user.full_name.split(' ').map(x=>x[0]).join('').slice(0,2)}</div><div><strong>{user.full_name}</strong><small>{roleName(user.role)}</small></div><button className="logoutBtn" aria-label="Log out" onClick={logout}><LogOut/><span>Log out</span></button></div></aside><header className="topbar"><button className="iconBtn menuBtn" onClick={()=>setSidebar(x=>!x)}><Menu/></button><div><span>Store Notes Ver.3.0</span><small>{roleName(user.role)}</small></div><div className="topActions">{user.role!=='regional_manager'&&<div className="notificationWrap"><button className="notificationBell" onClick={toggleNotifications} aria-label={unread+' unread findings'}><Bell/>{unread>0&&<b>{unread>99?'99+':unread}</b>}</button>{notifOpen&&<div className="notificationPanel"><div className="notificationHead"><strong>New Store Projects</strong><span>{notifications.length}</span></div>{notifications.length?notifications.slice(0,8).map(n=><button key={n.id} onClick={()=>{setSelected(n);setNotifOpen(false)}}><span className={'notifPriority '+String(n.priority||'medium').toLowerCase()}></span><div><strong>{n.title}</strong><small>{storeLookup.find(s=>s.id===n.store_id)?.store_name||'Assigned store'} · {fmt(n.created_at)}</small></div><ChevronRight/></button>):<div className="notificationEmpty"><CheckCircle2/><span>No new findings.</span></div>}</div>}</div>}<div className="online">{online?<><i></i> Online</>:<><WifiOff/> Offline — drafts saved</>}</div></div></header></>}
 function Dashboard(){const scores=stores.map(s=>{const fs=findings.filter(f=>f.store_id===s.id&&f.status!=='CLOSED');return{...s,open:fs.length,critical:fs.filter(f=>f.priority==='CRITICAL').length,late:fs.filter(overdue).length,score:fs.reduce((n,f)=>n+({CRITICAL:10,HIGH:5,MEDIUM:2,LOW:1}[f.priority]||0)+(overdue(f)?5:0),0)}}).filter(s=>s.open).sort((a,b)=>b.score-a.score),today=new Intl.DateTimeFormat('en-PH',{weekday:'long',month:'short',day:'numeric',timeZone:'Asia/Manila'}).format(new Date());return <main className="content"><div className="pageTitle"><div><span className="eyebrow">{today}</span><h1>Good morning, {user.full_name.split(' ')[0]}</h1><p>Here’s what needs attention across your stores.</p></div>{canCreateFinding&&<button className="primary desktopAdd" onClick={()=>setAdd(true)}><Plus/> Add Store Project</button>}</div><div className="stats"><Stat label="Open" value={counts.OPEN}/><Stat label="In Progress" value={counts.IN_PROGRESS} tone="blue"/><Stat label="For Verification" value={counts.FOR_VERIFICATION} tone="gold"/><Stat label="Critical" value={counts.CRITICAL} tone="red"/><Stat label="Done This Month" value={counts.CLOSED} tone="green"/><Stat label="Overdue" value={counts.OVERDUE} tone="orange"/></div><PushCard user={user} notify={notify}/><div className="dashboardGrid"><StoreIssuesSummary rows={storeIssues} stores={storeLookup} cats={cats} user={user} onOpen={setSelectedIssue} onOpenPage={()=>navigate('issues')}/></div><div className="dashboardGrid"><section className="panel attention"><div className="sectionHead"><div><span className="eyebrow">Priority queue</span><h2>Stores Needing Attention</h2></div><small>Score = priority + 5 per overdue</small></div>{scores.slice(0,5).map((s,i)=><button key={s.id} onClick={()=>{setStoreContext(s.id);setPage('findings')}}><span className="rank">{i+1}</span><div><strong>{s.store_name}</strong><small>{s.open} open · {s.critical} critical · {s.late} overdue</small></div><b>{s.score}</b><ChevronRight/></button>)}</section><section className="panel recent"><div className="sectionHead"><div><span className="eyebrow">Latest activity</span><h2>Recent Store Projects</h2></div><button className="link" onClick={()=>navigate('findings')}>View all</button></div>{findings.slice(0,4).map(f=><FindingCard key={f.id} f={f} onOpen={setSelected} stores={storeLookup} cats={cats} people={people}/>)}</section></div></main>}
 function StoresPage(){return <main className="content"><div className="pageTitle"><div><span className="eyebrow">{stores.length} accessible stores</span><h1>Stores</h1><p>Choose a store to review its findings and progress.</p></div></div><div className="storeGrid">{stores.map(s=>{const fs=findings.filter(f=>f.store_id===s.id&&f.status!=='CLOSED');return <button className="storeCard" key={s.id} onClick={()=>{setStoreContext(s.id);setPage('findings')}}><div className="storeIcon"><Store/></div><div><span className="eyebrow">{s.store_code} · {s.area}</span><h2>{s.store_name}</h2><p>{fs.length} active · {fs.filter(overdue).length} overdue</p></div><ChevronRight/></button>})}</div></main>}
function FindingsPage({mode='all'}){
  const[search,setSearch]=useState(''),[tablePictures,setTablePictures]=useState({}),[exporting,setExporting]=useState(false),[exportingSummary,setExportingSummary]=useState(false),tableRef=useRef(),overdueRef=useRef();const isAll=mode==='all',matchesSearch=f=>{const term=search.trim().toLowerCase(),store=storeLookup.find(s=>s.id===f.store_id),cat=cats.find(c=>c.id===f.category_id);return!term||String(f.title||'').toLowerCase().includes(term)||String(f.description||'').toLowerCase().includes(term)||String(f.finding_no||'').toLowerCase().includes(term)||String(store?.store_name||'').toLowerCase().includes(term)||String(store?.store_code||'').toLowerCase().includes(term)||String(cat?.name||'').toLowerCase().includes(term)},tabMatch=(f,id)=>id==='ALL'||id==='OPEN'&&f.status==='OPEN'||id==='IN_PROGRESS'&&['IN_PROGRESS','FOR_VERIFICATION'].includes(f.status)||id==='CLOSED'&&f.status==='CLOSED'||id==='OVERDUE'&&overdue(f);
  let list=isAll?findings.filter(matchesSearch):visible;if(storeContext)list=list.filter(f=>f.store_id===storeContext);const tabBase=list,tabCounts=Object.fromEntries(['ALL','OPEN','IN_PROGRESS','OVERDUE','CLOSED'].map(id=>[id,tabBase.filter(f=>tabMatch(f,id)).length]));if(isAll)list=list.filter(f=>tabMatch(f,findingTab));if(mode==='tasks')list=list.filter(f=>f.assigned_to===user.id);if(mode==='verification')list=list.filter(f=>f.status==='FOR_VERIFICATION');const tabs=[['ALL','All'],['OPEN','Open'],['IN_PROGRESS','In Progress'],['OVERDUE','Overdue'],['CLOSED','Done']],isAcknowledged=f=>f.status!=='OPEN';
  const overdueAll=tabBase.filter(overdue);
  const overdueByStore=storeLookup.map(store=>{
   const storeRows=overdueAll.filter(f=>f.store_id===store.id);
   if(!storeRows.length)return null;
   return {store,count:storeRows.length,oldest:Math.max(...storeRows.map(f=>Number(overdueDays(f))||0)),
    critical:storeRows.filter(f=>f.priority==='CRITICAL').length,high:storeRows.filter(f=>f.priority==='HIGH').length};
  }).filter(Boolean).sort((a,b)=>b.count-a.count||b.oldest-a.oldest||a.store.store_name.localeCompare(b.store.store_name));
  const overdueTotal=overdueByStore.reduce((sum,line)=>sum+line.count,0);
  function exportExcel(){
   const head=['Project No','Store','Store Code','Area','Category','Title','Remarks','Priority','Status','Assigned To','Observed','Due Date','Days Overdue'];
   const rows=list.map(f=>{
    const store=storeLookup.find(entry=>entry.id===f.store_id),cat=cats.find(entry=>entry.id===f.category_id);
    return [f.finding_no,store?.store_name,store?.store_code,store?.area,cat?.name,f.title,f.description,f.priority,f.status,
     people.find(person=>person.id===f.assigned_to)?.full_name,fmt(f.date_observed||f.created_at),f.due_date?fmt(f.due_date):'',overdue(f)?overdueDays(f):''];
   });
   downloadSheet(head,rows,'store-projects-'+(isAll?findingTab.toLowerCase():mode)+'-'+localDayKey(new Date())+'.csv');
  }
  const listKey=list.map(f=>f.id).join('|');useEffect(()=>{if(!supabase||!list.length){setTablePictures({});return}let cancelled=false;(async()=>{try{const ids=list.map(f=>f.id),rows=[];for(let i=0;i<ids.length;i+=100){const{data,error}=await supabase.from('finding_photos').select('finding_id,storage_path,created_at').in('finding_id',ids.slice(i,i+100)).order('created_at',{ascending:true});if(error)throw error;rows.push(...(data||[]))}const first=[],seen=new Set();for(const row of rows)if(!seen.has(row.finding_id)){seen.add(row.finding_id);first.push(row)}if(!first.length){if(!cancelled)setTablePictures({});return}const urls=await pictureUrls(first.map(x=>x.storage_path));const pictures={};first.forEach((row,i)=>pictures[row.finding_id]=urls[i]||'');if(!cancelled)setTablePictures(pictures)}catch(e){if(!cancelled)setTablePictures({})}})();return()=>{cancelled=true}},[listKey]);
  return <main className="content"><div className="pageTitle"><div><span className="eyebrow">Operational tracker</span><h1>{mode==='tasks'?'My Assignments':mode==='verification'?'For Verification':storeContext?storeLookup.find(s=>s.id===storeContext)?.store_name:'All Store Projects'}</h1><p>{list.length} records shown</p></div>{canCreateFinding&&<button className="primary desktopAdd" onClick={()=>setAdd(true)}><Plus/> Add Store Project</button>}</div>{isAll&&<div className="settingsTabs findingTabs" role="tablist" aria-label="Finding status"><>{tabs.map(([id,label])=><button role="tab" aria-selected={findingTab===id} className={(findingTab===id?'active':'')+(id==='OVERDUE'&&tabCounts[id]?' lateTab':'')} onClick={()=>setFindingTab(id)} key={id}>{label} ({tabCounts[id]})</button>)}</></div>}<div className="filters"><div className="search"><Search/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search title, remarks, store, or category"/></div>{!isAll&&<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="ALL">All statuses</option><option value="OPEN">Open</option><option value="IN_PROGRESS">In Progress</option><option value="FOR_VERIFICATION">For Verification</option><option value="CLOSED">Done</option><option value="OVERDUE">Overdue only</option></select>}{storeContext&&<button className="secondary" onClick={()=>setStoreContext('')}><X/> All stores</button>}</div>{isAll&&findingTab==='OVERDUE'&&overdueByStore.length>0&&<section className="panel pendingPanel overduePanel" ref={overdueRef}>
    <div className="sectionHead"><div><span className="panelKicker">Store Projects</span><span className="eyebrow">Overdue by store · as of {fmt(new Date())}</span><h2>{overdueTotal} overdue across {overdueByStore.length} store{overdueByStore.length===1?'':'s'}</h2></div>
     <button className="secondary exportPng" data-export-hide="1" disabled={exportingSummary} onClick={async()=>{setExportingSummary(true);try{await exportNodeToPng(overdueRef.current,'store-projects-overdue-by-store-'+localDayKey(new Date())+'.png')}catch(error){alert(error.message||'The picture could not be created.')}finally{setExportingSummary(false)}}}><Download/> {exportingSummary?'Saving…':'Export PNG'}</button></div>
    <div className="findingsTableWrap"><div className="overdueTable">
     <div className="overdueRow header"><span>Store</span><span className="pendingNum">No. of Overdue Projects</span><span className="pendingNum">Critical</span><span className="pendingNum">High</span><span className="pendingNum">Oldest</span></div>
     {overdueByStore.map(line=><div className="overdueRow" key={line.store.id} onClick={()=>setStoreContext(line.store.id)}>
      <span><strong>{line.store.store_name}</strong></span>
      <span className="pendingNum bad"><b>{line.count}</b></span>
      <span className={'pendingNum'+(line.critical?' bad':' muted')}>{line.critical||'—'}</span>
      <span className={'pendingNum'+(line.high?'':' muted')}>{line.high||'—'}</span>
      <span className="pendingNum">{line.oldest}d</span>
     </div>)}
     <div className="overdueRow totals"><span><strong>All stores</strong></span>
      <span className="pendingNum bad"><b>{overdueTotal}</b></span>
      <span className="pendingNum"><b>{overdueByStore.reduce((sum,line)=>sum+line.critical,0)||'—'}</b></span>
      <span className="pendingNum"><b>{overdueByStore.reduce((sum,line)=>sum+line.high,0)||'—'}</b></span>
      <span className="pendingNum"><b>{Math.max(...overdueByStore.map(line=>line.oldest))}d</b></span>
     </div>
    </div></div>
   </section>}
   {list.length?<><section className="panel findingsTablePanel" ref={tableRef}><div className="sectionHead"><div><span className="panelKicker">Store Projects</span><span className="eyebrow">{mode==='tasks'?'My assignments':mode==='verification'?'For verification':storeContext?storeLookup.find(s=>s.id===storeContext)?.store_name:'All stores'} · {isAll?(tabs.find(([id])=>id===findingTab)||[,'All'])[1]:'All statuses'} · as of {fmt(new Date())}</span><h2>{list.length} record{list.length===1?'':'s'}</h2></div><button className="secondary exportPng" data-export-hide="1" disabled={exporting} onClick={async()=>{setExporting(true);try{await exportNodeToPng(tableRef.current,'store-projects-'+(isAll?findingTab.toLowerCase():mode)+'-'+localDayKey(new Date())+'.png')}catch(error){alert(error.message||'The picture could not be created.')}finally{setExporting(false)}}}><Download/> {exporting?'Saving…':'Export PNG'}</button><button className="secondary exportPng" data-export-hide="1" onClick={exportExcel}><Download/> Export Excel</button></div><div className="findingsTableWrap"><table className="findingsTable"><thead><tr><th>Date</th><th>Store</th><th>Category</th><th>Remarks</th><th>AM Acknowledgment</th><th>Due Date</th><th>Status</th><th>Picture</th></tr></thead><tbody>{list.map(f=>{const store=storeLookup.find(s=>s.id===f.store_id),cat=cats.find(c=>c.id===f.category_id),ack=isAcknowledged(f),picture=tablePictures[f.id];return <tr key={f.id} onClick={()=>setSelected(f)} tabIndex="0" onKeyDown={e=>e.key==='Enter'&&setSelected(f)}><td>{fmt(f.date_observed||f.created_at)}</td><td><strong>{store?.store_name||'Unknown store'}</strong><small>{store?.store_code||String(f.store_id||'').slice(0,8)}</small></td><td>{cat?.name||'—'}</td><td><strong>{f.title}</strong><small>{f.description}</small><small>{f.finding_no}</small></td><td><span className={'ackMark '+(ack?'acknowledged':'waiting')}>{ack?'Acknowledged by AM':'Not yet acknowledged by AM'}</span></td><td>{fmt(f.due_date)}</td><td><div className="tableStatus"><Badge type="status" value={f.status}/>{overdue(f)&&<span className="badge overdue">OVERDUE</span>}</div></td><td>{picture?<img className="findingRowPicture" src={picture} loading="lazy" alt={f.title}/>:<span className="noRowPicture"><ImagePlus/><small>No picture</small></span>}</td></tr>})}</tbody></table></div></section><section className="list panel findingsCards">{list.map(f=><FindingCard key={f.id} f={f} onOpen={setSelected} stores={storeLookup} cats={cats} people={people}/>)}</section></>:<section className="list panel"><Empty filtered={!!search||isAll&&findingTab!=='ALL'||!isAll&&filter!=='ALL'}/></section>}</main>
 }
 function Analytics(){
  const[period,setPeriod]=useState('THIS_MONTH'),[customStart,setCustomStart]=useState(''),[customEnd,setCustomEnd]=useState(''),[sort,setSort]=useState({key:'resolutionRate',dir:'desc'}),[chartMode,setChartMode]=useState('ALL'),[selectedPerformance,setSelectedPerformance]=useState(null),[analyticsFindings,setAnalyticsFindings]=useState(findings),[loadingAll,setLoadingAll]=useState(!!supabase);
  useEffect(()=>{if(!supabase){setAnalyticsFindings(findings);setLoadingAll(false);return}let cancelled=false;(async()=>{try{let all=[],from=0;while(true){const{data,error}=await supabase.from('findings').select('id,finding_no,store_id,title,category_id,status,priority,created_at,closed_at,due_date').eq('is_archived',false).order('created_at',{ascending:false}).range(from,from+999);if(error)throw error;all=all.concat(data||[]);if(!data||data.length<1000)break;from+=1000}if(!cancelled)setAnalyticsFindings(all)}catch(e){if(!cancelled){setAnalyticsFindings(findings);notify('Analytics could not load all findings: '+e.message,true)}}finally{if(!cancelled)setLoadingAll(false)}})();return()=>{cancelled=true}},[session?.user?.id]);
  const now=new Date(),bounds=reportingBounds(period,customStart,customEnd,now);
  // Version 1 cohort methodology: include findings created within the reporting period.
  const cohort=analyticsFindings.filter(f=>(!bounds.from||new Date(f.created_at)>=bounds.from)&&(!bounds.to||new Date(f.created_at)<=bounds.to));
  const performance=stores.map(s=>calculateStorePerformance(s,cohort.filter(f=>f.store_id===s.id),now)),eligible=performance.filter(x=>x.eligible&&x.resolved>0).sort((a,b)=>b.score-a.score),resolutionLeaders=[...eligible].sort((a,b)=>b.resolutionRate-a.resolutionRate||(a.avgResolution??Infinity)-(b.avgResolution??Infinity)||b.resolved-a.resolved),rankById=new Map(resolutionLeaders.map((x,i)=>[x.id,i+1]));
  const sorted=[...performance].sort((a,b)=>{if(a.eligible!==b.eligible)return a.eligible?-1:1;let av=a[sort.key],bv=b[sort.key];if(typeof av==='string')return(sort.dir==='asc'?1:-1)*av.localeCompare(bv);av=av===null?(sort.dir==='asc'?Infinity:-Infinity):av;bv=bv===null?(sort.dir==='asc'?Infinity:-Infinity):bv;return(sort.dir==='asc'?1:-1)*(av-bv)});
  const setSorting=key=>setSort(x=>({key,dir:x.key===key&&x.dir==='desc'?'asc':'desc'})),arrow=key=>sort.key===key?(sort.dir==='desc'?' ↓':' ↑'):'';
  const bestStore=resolutionLeaders[0],best=bestStore?{...bestStore,score:Math.round(bestStore.resolutionRate)}:undefined,highestRate=resolutionLeaders[0],bestDue=[...eligible].filter(x=>x.dueDatePerformance!==null).sort((a,b)=>b.dueDatePerformance-a.dueDatePerformance||b.score-a.score)[0];
  const risk=x=>x.overdue*20+x.critical*25+x.pending*5+(x.avgPendingAge||0),attention=performance.filter(x=>x.total&&(x.score<70||x.overdue>=3||(x.avgPendingAge||0)>=7||x.critical>0)).sort((a,b)=>risk(b)-risk(a)),needsAttention=attention[0]||[...performance].filter(x=>x.total).sort((a,b)=>(a.score??101)-(b.score??101))[0];
  const byCat=cats.map(c=>({name:c.name,n:cohort.filter(f=>f.category_id===c.id).length})).filter(x=>x.n).sort((a,b)=>b.n-a.n),max=Math.max(1,...byCat.map(x=>x.n)),active=cohort.filter(f=>f.status!=='CLOSED'),ages=active.map(f=>Math.max(0,(now-new Date(f.created_at))/DAY_MS)),aging=[ages.filter(x=>x<=3).length,ages.filter(x=>x>3&&x<=7).length,ages.filter(x=>x>7&&x<=14).length,ages.filter(x=>x>14).length],overallAvg=calculateAverageResolutionDays(cohort),closed=cohort.filter(f=>f.status==='CLOSED').length,late=cohort.filter(f=>f.status!=='CLOSED'&&f.due_date&&new Date(f.due_date+'T23:59:59')<now).length;
  const chartSource=eligible,chartRows=chartMode==='TOP'?chartSource.slice(0,10):chartMode==='BOTTOM'?[...chartSource].sort((a,b)=>a.score-b.score).slice(0,10):chartSource;
  function downloadPerformance(){const head=['Store','Area','Total Store Projects','Resolved','Pending','Overdue','Resolution Performance','Meeting Due Date Performance','Total Performance','Performance Classification'],rows=performance.map(x=>[x.store_name,x.area,x.total,x.resolved,x.pending,x.overdue,x.resolutionRate===null?'N/A':x.resolutionRate.toFixed(1),x.dueDatePerformance===null?'N/A':x.dueDatePerformance.toFixed(1),x.score??'',x.classification]),csv=[head,...rows].map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='store-performance-'+period.toLowerCase()+'.csv';a.click();URL.revokeObjectURL(a.href)}
  const PerfKpi=({label,item,value,caption,tone=''})=><article className={'perfKpi '+tone}><span>{label}</span><strong>{item?.store_name||'No qualifying store'}</strong><b>{value||'—'}</b><small>{caption}</small></article>;
  const columns=[['store_name','Store'],['total','Total'],['resolved','Resolved'],['pending','Pending'],['overdue','Overdue'],['resolutionRate','Resolution Performance'],['dueDatePerformance','Meeting Due Date Performance'],['score','Total Performance']];
  return <main className="content">
   <div className="pageTitle analyticsTitle"><div><span className="eyebrow">Performance overview</span><h1>Analytics</h1><p>Operational trends across every accessible store and finding.</p></div><div className="analyticsActions"><button className="secondary" onClick={exportCsv}><Download/> Findings CSV</button><button className="secondary" onClick={downloadPerformance}><Download/> Store Performance CSV</button></div></div>
   <div className="periodBar"><label>Period<select value={period} onChange={e=>setPeriod(e.target.value)}><option value="THIS_MONTH">This Month</option><option value="LAST_MONTH">Last Month</option><option value="LAST_30">Last 30 Days</option><option value="LAST_90">Last 90 Days</option><option value="YTD">Year to Date</option><option value="ALL">All Time</option><option value="CUSTOM">Custom</option></select></label>{period==='CUSTOM'&&<><label>From<input type="date" value={customStart} onChange={e=>setCustomStart(e.target.value)}/></label><label>To<input type="date" value={customEnd} onChange={e=>setCustomEnd(e.target.value)}/></label></>}<small>{loadingAll?'Loading all accessible findings…':'Cohort: findings created during the selected period'}</small></div>
   <div className="stats"><Stat label="Total Findings" value={cohort.length}/><Stat label="Open vs Closed" value={(cohort.length-closed)+' / '+closed} tone="green"/><Stat label="Avg. Resolution" value={overallAvg===null?'—':overallAvg.toFixed(1)+' days'} tone="blue"/><Stat label="Overdue" value={late} tone="orange"/></div>
   <div className="dashboardGrid"><section className="panel"><h2>Findings by Category</h2>{byCat.length?<div className="bars">{byCat.map(x=><div key={x.name}><span>{x.name}</span><i><b style={{width:(x.n/max*100)+'%'}}></b></i><strong>{x.n}</strong></div>)}</div>:<div className="analyticsEmpty">No findings in this period.</div>}</section><section className="panel"><h2>Active Aging</h2><div className="donutWrap"><div className="donut"><span>{active.length}<small>active</small></span></div><ul><li><i className="g1"></i>0–3 days <b>{aging[0]}</b></li><li><i className="g2"></i>4–7 days <b>{aging[1]}</b></li><li><i className="g3"></i>8–14 days <b>{aging[2]}</b></li><li><i className="g4"></i>15+ days <b>{aging[3]}</b></li></ul></div></section></div>
   <section className="storePerformanceSection">
    <div className="performanceHeading"><span className="eyebrow">Store Performance</span><h2>Resolution and due-date performance by store.</h2><p>Total Performance is the average of Resolution Performance and Meeting Due Date Performance. If no due-date item is assessable yet, Resolution Performance is used alone. At least {PERFORMANCE_MIN_FINDINGS} findings are required for ranking.</p></div>
    <div className="perfKpis"><PerfKpi label="Best Performing Store" item={best} value={best&&best.score+'%'} caption="Highest resolved ÷ total findings" tone="green"/><PerfKpi label="Resolution Performance Leader" item={highestRate} value={highestRate&&Math.round(highestRate.resolutionRate)+'%'} caption="Resolved ÷ Total Findings"/><PerfKpi label="Meeting Due Date Leader" item={bestDue} value={bestDue&&Math.round(bestDue.dueDatePerformance)+'%'} caption="On-time closures among assessable due items" tone="gold"/><PerfKpi label="Store Needing Attention" item={needsAttention} value={needsAttention&&needsAttention.pending+' Pending'} caption={needsAttention?needsAttention.overdue+' Overdue':'No operational risk'} tone="red"/></div>
    <section className="panel performancePanel"><div className="sectionHead"><div><span className="eyebrow">All accessible stores</span><h2>Store Resolution Performance</h2></div><small>Click a row for score details</small></div>
     <div className="perfTableWrap desktopPerf"><table className="perfTable"><thead><tr><th>Rank</th>{columns.map(([key,label])=><th key={key}><button onClick={()=>setSorting(key)}>{label}{arrow(key)}</button></th>)}<th>Performance</th></tr></thead><tbody>{sorted.map(x=><tr key={x.id} onClick={()=>setSelectedPerformance(x)} tabIndex="0" onKeyDown={e=>e.key==='Enter'&&setSelectedPerformance(x)}><td>{rankById.get(x.id)||'—'}</td><td><strong>{x.store_name}</strong><small>{x.store_code} · {x.area}</small></td><td>{x.total}</td><td>{x.resolved}</td><td>{x.pending}</td><td className={x.overdue?'riskText':''}>{x.overdue}</td><td>{x.resolutionRate===null?'N/A':Math.round(x.resolutionRate)+'%'}</td><td>{x.dueDatePerformance===null?'N/A':Math.round(x.dueDatePerformance)+'%'}</td><td><div className="performanceBar"><i><b style={{width:(x.score||0)+'%'}}></b></i><strong>{x.score===null?'—':x.score+'%'}</strong></div></td><td><PerformanceBadge item={x}/></td></tr>)}</tbody></table></div>
     <div className="mobilePerf">{sorted.map(x=><button className="mobilePerfCard" key={x.id} onClick={()=>setSelectedPerformance(x)}><div><span className="eyebrow">{x.store_code} · {x.area}</span><h3>{x.store_name}</h3></div><div className="mobileScore"><strong>{x.score===null?'—':x.score+'%'}</strong><PerformanceBadge item={x}/></div><dl><div><dt>Resolution Performance</dt><dd>{x.resolved} / {x.total} · {x.resolutionRate===null?'N/A':Math.round(x.resolutionRate)+'%'}</dd></div><div><dt>Meeting Due Date</dt><dd>{x.dueDatePerformance===null?'N/A':Math.round(x.dueDatePerformance)+'%'}</dd></div><div><dt>Pending</dt><dd>{x.pending}</dd></div><div><dt>Overdue</dt><dd>{x.overdue}</dd></div></dl><span className="viewPerformance">View Performance <ChevronRight/></span></button>)}</div>
    </section>
    <div className="performanceCharts"><section className="panel"><div className="sectionHead"><div><span className="eyebrow">Total performance</span><h2>Store Performance Ranking</h2></div><div className="chartToggles">{[['ALL','All Stores'],['TOP','Top 10'],['BOTTOM','Bottom 10']].map(([id,label])=><button className={chartMode===id?'active':''} onClick={()=>setChartMode(id)} key={id}>{label}</button>)}</div></div><div className="rankingChart">{chartRows.map(x=><button key={x.id} onClick={()=>setSelectedPerformance(x)}><span>{x.store_name}</span><i><b style={{width:(x.score||0)+'%'}}></b></i><strong>{x.score===null?'—':x.score}</strong></button>)}</div></section><section className="panel"><span className="eyebrow">Completion mix</span><h2>Resolution Rate by Store</h2><div className="resolutionChart">{chartRows.map(x=><button key={x.id} onClick={()=>setSelectedPerformance(x)}><span>{x.store_name}</span><i><b style={{width:(x.resolutionRate||0)+'%'}}></b></i><strong>{x.resolutionRate===null?'N/A':Math.round(x.resolutionRate)+'%'}</strong></button>)}</div></section></div>
    <div className="performanceLists"><section className="panel"><span className="eyebrow">Operational risk</span><h2>Stores Requiring Attention</h2>{attention.length?<div className="attentionList">{attention.map(x=><button key={x.id} onClick={()=>setSelectedPerformance(x)}><div><strong>{x.store_name}</strong><small>{x.pending} pending · {x.overdue} overdue · {x.critical} critical</small></div><b>{x.score}</b><ChevronRight/></button>)}</div>:<div className="analyticsEmpty"><CheckCircle2/> No stores currently meet the attention thresholds.</div>}</section><section className="panel"><span className="eyebrow">Positive performance</span><h2>Top Responsive Stores</h2>{eligible.length?<ol className="responsiveList">{eligible.slice(0,5).map(x=><li key={x.id}><button onClick={()=>setSelectedPerformance(x)}><span>{x.store_name}</span><strong>{x.score}</strong></button></li>)}</ol>:<div className="analyticsEmpty">At least {PERFORMANCE_MIN_FINDINGS} findings per store are required.</div>}</section></div>
    </section>{selectedPerformance&&<StorePerformanceDetails item={selectedPerformance} cats={cats} onClose={()=>setSelectedPerformance(null)}/>}
    <StorePerformanceKpi findings={analyticsFindings} substandards={substandards} stores={storeLookup} counts={subCounts}/>
   </main>
  }
 function exportCsv(){const head=['Finding ID','Store','Area','Category','Title','Description','Priority','Status','Assigned To','Created Date','Due Date','Closed Date'];const rows=findings.map(f=>[f.finding_no,storeLookup.find(s=>s.id===f.store_id)?.store_name,storeLookup.find(s=>s.id===f.store_id)?.area,cats.find(c=>c.id===f.category_id)?.name,f.title,f.description,f.priority,f.status,people.find(p=>p.id===f.assigned_to)?.full_name,f.created_at,f.due_date,f.closed_at]);const csv=[head,...rows].map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='store-notes-findings.csv';a.click();URL.revokeObjectURL(a.href)}
 function NotesEntryAccess(){
  const[q,setQ]=useState(''),[busy,setBusy]=useState('');
  const list=stores.filter(s=>!q||s.store_name.toLowerCase().includes(q.toLowerCase())||s.store_code.toLowerCase().includes(q.toLowerCase())||String(s.area||'').toLowerCase().includes(q.toLowerCase())),enabled=stores.filter(s=>s.notes_entry_enabled).length;
  async function toggle(store,checked){if(user.role!=='regional_manager')return;setBusy(store.id);try{const patch={notes_entry_enabled:checked};if(supabase){const{error}=await supabase.from('stores').update(patch).eq('id',store.id);if(error)throw error}setStores(x=>x.map(s=>s.id===store.id?{...s,...patch}:s));notify(store.store_name+' note entry '+(checked?'activated.':'deactivated.'))}catch(e){notify(e.message.includes('notes_entry_enabled')?'Run the latest workflow.sql in Supabase first.':e.message,true)}finally{setBusy('')}}
  return <main className="content"><div className="pageTitle"><div><span className="eyebrow">Regional Manager control</span><h1>Activate Notes Entry</h1><p>{enabled} of {stores.length} stores can currently create findings.</p></div><div className="entrySummary"><CheckCircle2/><strong>{enabled}</strong><span>Active</span></div></div><div className="notice entryNotice"><ShieldCheck/><p>Checked stores allow their Store Manager to create new findings. Area Managers still cannot create findings, and the acknowledgment, confirmation, and Regional validation workflow remains unchanged.</p></div><div className="filters entrySearch"><div className="search"><Search/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search store, ID, or area"/></div></div><section className="entryGrid">{list.map(s=>{const am=people.find(p=>p.role==='area_manager'&&access.some(a=>a.user_id===p.id&&a.store_id===s.id));return <label className={'entryCard '+(s.notes_entry_enabled?'enabled':'')} key={s.id}><input type="checkbox" checked={!!s.notes_entry_enabled} disabled={busy===s.id} onChange={e=>toggle(s,e.target.checked)}/><span className="entryCheck"><CheckCircle2/></span><div><span className="eyebrow">{s.store_code} · {s.area||'Unassigned area'}</span><strong>{s.store_name}</strong><small>Area Manager: {am?.full_name||'Not assigned'}</small></div><b>{busy===s.id?'Saving…':s.notes_entry_enabled?'ACTIVE':'OFF'}</b></label>})}</section>{!list.length&&<Empty filtered/>}</main>
 }

 function Manual(){
  const[guide,setGuide]=useState(user.role);
  const guides={
   regional_manager:{title:'Regional Manager',intro:'Create findings, control store note-entry access, and make the final validation decision.',steps:['Use Activate Notes Entry to check the stores whose Store Managers may create findings.','On the Dashboard, tap Turn on notifications for this device so replies reach you with the app closed. Do it on the phone and on the PC.','Open Findings and select Add Finding when creating a Regional finding.','Choose the store; its Area Manager is assigned automatically.','On Store Projects, use the Overdue tab to see what is late, then Export Excel for the list or Export PNG for the overdue-by-store summary.','Use Substandard Findings for simplified store-evaluation observations with officers on duty and evidence pictures.','Open For Verification, then Validate & Mark Done or Return for Correction.','Open Store Major Issues and Concerns to reply, and add pictures to any issue already raised (up to 6 pictures per issue)','On Store Major Issues and Concerns, click the Open card to list every open issue longest pending first, then Export PNG to send the summary to the team.'],allowed:['Activate or deactivate Store Manager note entry per store','Create, edit, and permanently delete findings','Create Substandard Findings and review their store KPI','Validate corrections and mark findings Done','Raise store issues and add pictures to any existing issue','Edit the shared category list in Settings; it feeds both Store Projects and Store Issues']},
   area_manager:{title:'Area Manager',intro:'Review new findings for assigned stores and formally acknowledge them.',steps:['Open Substandard Findings, expand your store to see each check date, tap a category to view the pictures, then press Acknowledge on that date.','Tap any picture to enlarge it, and close it to return to the same list.','On the Dashboard, tap Turn on notifications for this device so replies reach you with the app closed. Do it on the phone and on the PC.','Check the notification bell for new findings.','Open the finding and review its observation, due date, and before photos.','Select Acknowledge Finding to release the task to the Store Manager.','Monitor updates and add comments when clarification is needed.','Review Substandard Findings for assigned stores and add comments when needed.','On Store Major Issues and Concerns, open an issue raised by the store to comment and add pictures (up to 6 pictures per issue).'],allowed:['View assigned stores and findings','Acknowledge an Open finding','View and comment on assigned Substandard Findings','Comment on store issues and add pictures to an existing issue','Cannot create, edit, delete, or mark a normal finding Done']},
   store_manager:{title:'Store Manager',intro:'Create findings when note entry is activated, correct acknowledged work, and submit photographic confirmation.',steps:['When your store is activated, select Add Finding to record an issue; it starts Open and waits for Area acknowledgment.','On the Dashboard, tap Turn on notifications for this device so replies reach you with the app closed. Do it on the phone and on the PC.','Open My Tasks or the notification bell.','Review the finding after the Area Manager has acknowledged it.','For normal findings, upload a confirmation photo and submit for validation.','For Substandard Findings, add a comment and mark the item Fixed / Done; no completion picture is required.','On Store Major Issues and Concerns, press Raise on the phone bar or Raise Issue on the computer to log an issue with up to 2 pictures, then open the issue later to add more pictures (up to 6 in total).'],allowed:['Create findings only while the assigned store is activated','View findings for the assigned store','Upload confirmation photos for normal findings','Comment on and mark assigned Substandard Findings Fixed / Done','Raise store issues and add pictures to an issue already raised']}
  },g=guides[guide],roleTabs=[['regional_manager','Regional'],['area_manager','Area'],['store_manager','Store']];
  const flow=[[Plus,'Regional or Store creates','Store creation requires Regional activation'],[CheckCircle2,'Area acknowledges','Reviews and releases work to the store'],[Camera,'Store confirms','Corrects issue and uploads confirmation photo'],[ShieldCheck,'Regional validates','Marks Done or returns for correction']];
  const statuses=[['OPEN','Open','Waiting for Area Manager acknowledgment'],['IN_PROGRESS','In Progress','Acknowledged; store correction is underway'],['FOR_VERIFICATION','For Verification','Confirmation submitted for Regional review'],['CLOSED','Done','Correction validated by Regional Manager']];
  return <main className="content manualPage"><div className="pageTitle"><div><span className="eyebrow">Help center</span><h1>Instruction Manual</h1><p>Role-based instructions for the complete Store Notes Ver.3.0 workflow.</p></div><BookOpen className="manualHeroIcon"/></div><section className="manualFlow panel">{flow.map(([I,title,text],i)=><React.Fragment key={title}><article><div className="manualStepIcon"><I/></div><b>{i+1}</b><strong>{title}</strong><small>{text}</small></article>{i<flow.length-1&&<ChevronRight className="flowArrow"/>}</React.Fragment>)}</section><div className="settingsTabs manualTabs" role="tablist" aria-label="Role guides">{roleTabs.map(([id,label])=><button role="tab" aria-selected={guide===id} className={guide===id?'active':''} onClick={()=>setGuide(id)} key={id}>{label} Manager</button>)}</div><div className="manualGrid"><section className="panel"><span className="eyebrow">Step-by-step</span><h2>{g.title} Guide</h2><p className="manualIntro">{g.intro}</p><div className="manualSteps">{g.steps.map((step,i)=><div key={step}><b>{i+1}</b><p>{step}</p></div>)}</div></section><aside className="panel permissionCard"><ShieldCheck/><div><span className="eyebrow">Permissions</span><h2>What this role can do</h2></div><ul>{g.allowed.map(item=><li key={item}><CheckCircle2/>{item}</li>)}</ul></aside></div><section className="manualSection"><div className="sectionHead"><div><span className="eyebrow">Workflow reference</span><h2>Status Guide</h2></div></div><div className="statusGuide">{statuses.map(([value,label,text])=><article className="panel" key={value}><Badge type="status" value={value}/><strong>{label}</strong><p>{text}</p></article>)}</div></section><section className="manualSection"><div className="sectionHead"><div><span className="eyebrow">Everyday help</span><h2>Using Store Notes Ver.3.0</h2></div></div><div className="helpGrid"><details className="panel" open><summary><Camera/> Photos and Updates</summary><p>Before photos document the original issue. Store confirmation photos must clearly show the completed correction. Images are resized and compressed before upload. Comments become part of the permanent activity timeline.</p></details><details className="panel"><summary><Bell/> Notifications</summary><p>Area and Store Managers receive an in-app bell badge and message for new findings while the app is open. Open the bell to review recent assignments. Notification sound is not currently enabled.</p></details><details className="panel"><summary><Smartphone/> Install the App</summary><p>Open the deployed HTTPS website in your phone browser and choose Add to Home Screen or Install App. On desktop, use the browser’s Install option. Reinstall after a major icon or cache update.</p></details><details className="panel"><summary><Wrench/> Troubleshooting</summary><p>Keep an internet connection when submitting changes. If the page looks outdated, refresh it or reopen the installed app. “Supabase connection required” means the deployment or local terminal is missing its URL or publishable key.</p></details></div></section></main>
 }


function Admin({kind}){const[tab,setTabState]=useState(adminTab),setTab=value=>{adminTab=value;setTabState(value)};if(kind==='users')return <main className="content"><div className="pageTitle"><div><span className="eyebrow">Regional Manager</span><h1>Users & Store Access</h1><p>Role and store assignments are enforced by database security.</p></div></div><section className="panel table"><div className="tableRow header"><span>Name</span><span>Role</span><span>Assigned stores</span><span>Active</span></div>{people.map(p=><div className="tableRow" key={p.id}><strong>{p.full_name}</strong><span>{roleName(p.role)}</span><span>{p.role==='regional_manager'?'All stores':access.filter(a=>a.user_id===p.id).length+' store(s)'}</span><span className="activeDot">● Active</span></div>)}<div className="notice"><AlertTriangle/><p>Authentication accounts are provisioned only through the trusted local admin workflow. Secret keys never enter this browser app.</p></div></section></main>;return <main className="content"><div className="pageTitle"><div><span className="eyebrow">Regional Manager</span><h1>Settings</h1><p>Manage the shared categories used by Store Projects and Store Issues, storage estimates, and setup resources.</p></div></div><div className="settingsTabs"><button className={tab==='categories'?'active':''} onClick={()=>setTab('categories')}>Categories</button><button className={tab==='storage'?'active':''} onClick={()=>setTab('storage')}>Storage</button><button className={tab==='setup'?'active':''} onClick={()=>setTab('setup')}>Setup</button></div>{tab==='categories'?<CategoryEditor cats={cats} onAdd={addCategory} onRename={renameCategory}/>:tab==='storage'?<><section className="panel settingsPanel"><h2>Admin Storage</h2><StorageUsage notify={notify}/><div className="notice good"><CheckCircle2/><p>Photos are resized to 800 pixels and compressed to about 80 KB of WebP before upload. A 320-pixel thumbnail is saved beside each one and used in every list.</p></div></section><ThumbnailBackfill notify={notify}/></>:<section className="panel settingsPanel"><h2>Supabase Setup</h2><p>Download the complete schema, Row Level Security, storage policies, indexes, and current store configuration.</p><div className="stack"><a className="secondary" href="/setup.sql" download><Download/> Download setup.sql</a><a className="secondary" href="/README.md" download><Download/> Download setup guide</a></div></section>}</main>}
 let body=page==='home'?<Dashboard/>:page==='stores'?<StoresPage/>:page==='findings'?<FindingsPage/>:page==='issues'?<StoreIssuesPage rows={storeIssues} stores={storeLookup} cats={cats} user={user} ready={storeIssuesReady} onAdd={()=>setAddIssue(true)} onOpen={setSelectedIssue}/>:page==='substandard'?<SubstandardPage rows={substandards} stores={storeLookup} user={user} ready={substandardReady} onAdd={()=>setAddSubstandard(true)} onOpen={setSelectedSubstandard} focus={substandardFocus} people={people} access={access} onMoveDate={moveSubstandardDate} onAcknowledgeDate={acknowledgeSubstandardDate} onFixDate={fixSubstandardDate}/>:page==='tasks'?<FindingsPage mode="tasks"/>:page==='verification'?<FindingsPage mode="verification"/>:page==='analytics'?<Analytics/>:page==='manual'?<Manual/>:page==='send-many'&&user.role==='regional_manager'?<SendManyPage stores={stores} cats={cats} people={people} access={access} onSend={sendManyFindings} notify={notify}/>:page==='notes-entry'&&user.role==='regional_manager'?<NotesEntryAccess/>:page==='users'?<Admin kind="users"/>:<Admin kind="settings"/>;
 const canRaiseIssue=user.role==='store_manager'||user.role==='regional_manager';
 const mobileItems=page==='substandard'?[['home','Home',Home],['stores','Stores',Store],['substandard','Substandard',AlertTriangle],['tasks','My Tasks',CheckCircle2],['more','More',MoreHorizontal]]:page==='issues'&&canRaiseIssue?[['home','Home',Home],['stores','Stores',Store],['addIssue','Raise',Plus],['tasks','My Tasks',ClipboardList],['more','More',MoreHorizontal]]:canCreateFinding?[['home','Home',Home],['stores','Stores',Store],['add','Add',Plus],['tasks','My Tasks',ClipboardList],['more','More',MoreHorizontal]]:[['home','Home',Home],['stores','Stores',Store],['findings','Store Project',ClipboardList],['tasks','My Tasks',CheckCircle2],['more','More',MoreHorizontal]];
 return <div className="app"><Shell/>{body}{canCreateFinding&&!['substandard','issues'].includes(page)&&<button className="fab" aria-label="Add store project" onClick={()=>setAdd(true)}><Plus/></button>}<nav className="mobileNav">{mobileItems.map(([id,label,I])=><button className={(page===id?'active ':'')+(id==='add'||id==='addIssue'?'mobileAdd':'')} key={id} onClick={()=>id==='addIssue'?setAddIssue(true):id==='add'?setAdd(true):id==='more'?setSidebar(true):navigate(id)}><I/><span>{label}</span></button>)}</nav>{add&&canCreateFinding&&<AddFinding stores={entryStores} cats={cats} people={people} access={access} defaultStore={storeContext} onClose={()=>setAdd(false)} onSave={saveFinding} notify={notify}/>} {addSubstandard&&user.role==='regional_manager'&&<AddSubstandard stores={stores} onClose={()=>setAddSubstandard(false)} onSave={saveSubstandard} notify={notify}/>}{addIssue&&(user.role==='store_manager'||user.role==='regional_manager')&&<AddStoreIssue stores={stores} cats={cats} user={user} onClose={()=>setAddIssue(false)} onSave={saveStoreIssue} notify={notify}/>}<PushPrompt user={user} notify={notify}/><Toast toast={toast}/></div>
}
createRoot(document.getElementById('root')).render(<App/>);
`;

const CSS = String.raw`
.substandardHeadSide{display:flex;flex-direction:column;align-items:flex-end;gap:12px}.substandardHeadSide .detailActions{display:flex;gap:8px}@media(max-width:700px){.substandardHeadSide{width:100%;align-items:flex-start}.substandardHeadSide .detailActions{width:100%}.substandardHeadSide .detailActions button{flex:1}}
.findingsTable.findingsTable{min-width:1180px}.findingsTable thead th:nth-child(4){min-width:240px}.findingsTable thead th:nth-child(5){width:170px}.findingsTable thead th:nth-child(6){width:115px}.findingsTable thead th:nth-child(7){width:150px}.findingsTable thead th:nth-child(8){width:100px}.findingRowPicture{display:block;width:72px;height:58px;object-fit:cover;border-radius:8px;border:1px solid #d7e1db;background:#edf2ef}.noRowPicture{width:72px;height:58px;border:1px dashed #cbd7d0;border-radius:8px;background:#f5f8f6;color:#849189;display:grid;place-items:center;align-content:center;gap:2px}.noRowPicture svg{width:18px}.noRowPicture small{font-size:7px}.findingsTable td:nth-child(4)>small:first-of-type{max-width:320px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.findingsTablePanel{padding:7px 18px}.findingsTableWrap{overflow:auto}.findingsTable{width:100%;border-collapse:collapse;min-width:920px;font-size:11px}.findingsTable th{text-align:left;padding:13px 10px;border-bottom:1px solid #dce6e0;color:#6f7d76;text-transform:uppercase;letter-spacing:.55px;font-size:9px}.findingsTable td{padding:14px 10px;border-bottom:1px solid #e8eeea;vertical-align:middle}.findingsTable tbody tr{cursor:pointer}.findingsTable tbody tr:hover{background:#f4f8f6}.findingsTable td>strong,.findingsTable td>small{display:block}.findingsTable td>small{margin-top:3px;color:var(--muted);font-size:8px}.findingsTable th:nth-child(1){width:115px}.findingsTable th:nth-child(2){width:170px}.findingsTable th:nth-child(3){width:140px}.findingsTable th:nth-child(5){width:115px}.findingsTable th:nth-child(6){width:150px}.ackMark{display:inline-flex;margin-top:7px;border-radius:20px;padding:4px 7px;font-size:8px;font-weight:850;letter-spacing:.3px}.ackMark.acknowledged{background:#e2f3e8;color:#267046}.ackMark.waiting{background:#fff1c9;color:#8b6500}.tableStatus{display:flex;gap:5px;flex-wrap:wrap}.findingsCards{display:none}@media(max-width:760px){.findingsTablePanel{display:none}.findingsCards{display:block}}
.sendManyCount{display:grid;grid-template-columns:auto auto;align-items:center;column-gap:8px;padding:10px 15px;border-radius:13px;background:#e7f3eb;color:#216b49}.sendManyCount svg{grid-row:1/3;width:27px}.sendManyCount strong{font-size:21px;line-height:1}.sendManyCount span{font-size:8px;text-transform:uppercase;letter-spacing:.7px}.sendManyLayout{display:grid;grid-template-columns:minmax(360px,.8fr) minmax(430px,1.2fr);gap:16px;align-items:start}.sendManyForm{position:sticky;top:82px}.recipientTools{display:flex;gap:7px;margin-bottom:12px}.recipientTools .search{min-width:0}.recipientTools .mini{white-space:nowrap}.recipientList{max-height:650px;overflow:auto;display:grid;gap:7px;padding-right:3px}.recipientStore{position:relative;display:flex;gap:11px;align-items:center;border:1px solid #dfe7e2;border-radius:11px;padding:11px;background:#fafcfb;cursor:pointer}.recipientStore>input{position:absolute;opacity:0}.recipientTick{width:30px;height:30px;flex:0 0 auto;border:2px solid #c9d7cf;border-radius:9px;display:grid;place-items:center;color:transparent}.recipientTick svg{width:18px}.recipientStore.checked{border-color:#64a27f;background:#edf7f1}.recipientStore.checked .recipientTick{background:#26734f;border-color:#26734f;color:white}.recipientStore>div{display:flex;flex-direction:column;gap:3px;min-width:0}.recipientStore strong{font-size:12px}.recipientStore small{font-size:8px;color:var(--muted)}.recipientStore.disabled{opacity:.55;cursor:not-allowed}.recipientStore:has(input:focus-visible){outline:3px solid #2a7b5740;outline-offset:2px}@media(max-width:980px){.sendManyLayout{grid-template-columns:1fr}.sendManyForm{position:static}.recipientPanel{order:-1}.recipientList{max-height:430px}}@media(max-width:600px){.sendManyCount{display:none}.recipientTools{display:grid;grid-template-columns:1fr 1fr}.recipientTools .search{grid-column:1/-1}.recipientList{max-height:none}}
.analyticsActions{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}.periodBar{display:flex;align-items:end;gap:10px;margin:-5px 0 18px;padding:12px 14px;background:white;border:1px solid var(--line);border-radius:13px}.periodBar label{display:grid;gap:5px;font-size:9px;text-transform:uppercase;letter-spacing:.7px;font-weight:800;color:#617269}.periodBar select,.periodBar input{height:38px;border:1px solid #cad7d0;border-radius:9px;background:white;padding:0 10px;color:#20372c}.periodBar small{margin-left:auto;align-self:center;color:var(--muted);font-size:10px}.analyticsEmpty{min-height:120px;display:flex;align-items:center;justify-content:center;gap:8px;color:var(--muted);font-size:11px}.analyticsEmpty svg{width:19px;color:#3b8b62}.storePerformanceSection{margin-top:34px}.performanceHeading{margin-bottom:17px}.performanceHeading h2{font-size:22px;margin:5px 0}.performanceHeading p{margin:0;color:var(--muted);font-size:11px}.perfKpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px}.perfKpi{min-height:145px;padding:18px;border-radius:14px;border:1px solid var(--line);background:white;display:flex;flex-direction:column;box-shadow:0 4px 18px #193c2b08;border-top:4px solid #3c7e5e}.perfKpi.gold{border-top-color:#dfae27}.perfKpi.red{border-top-color:#d55349}.perfKpi>span{font-size:9px;text-transform:uppercase;letter-spacing:.7px;color:var(--muted);font-weight:800}.perfKpi>strong{font-size:15px;margin:12px 0 4px}.perfKpi>b{font-size:25px;color:#1e6646}.perfKpi.red>b{color:#a83d37}.perfKpi>small{margin-top:auto;color:var(--muted);font-size:9px}.performancePanel{padding-bottom:10px}.perfTableWrap{overflow:auto}.perfTable{width:100%;border-collapse:collapse;min-width:1120px;font-size:10px}.perfTable th{padding:10px 9px;border-bottom:1px solid #dfe8e3;text-align:left;color:#6f7d76;text-transform:uppercase;letter-spacing:.45px;white-space:nowrap}.perfTable th button{border:0;background:none;padding:0;color:inherit;font:inherit;text-transform:inherit;letter-spacing:inherit;cursor:pointer}.perfTable td{padding:12px 9px;border-bottom:1px solid #edf1ef;vertical-align:middle}.perfTable tbody tr{cursor:pointer}.perfTable tbody tr:hover{background:#f4f8f6}.perfTable td>strong,.perfTable td>small{display:block}.perfTable td>small{margin-top:3px;color:var(--muted);font-size:8px}.perfTable .riskText{color:#b34239;font-weight:800}.performanceBar{min-width:105px;display:flex;align-items:center;gap:7px}.performanceBar i{width:70px;height:7px;border-radius:9px;overflow:hidden;background:#e8eeeb}.performanceBar i b{height:100%;display:block;background:linear-gradient(90deg,#dbae2e,#277450);border-radius:9px}.performanceBadge{display:inline-flex;align-items:center;min-height:22px;padding:3px 7px;border-radius:20px;font-size:8px;font-weight:850;letter-spacing:.35px;background:#e5f1e9;color:#17653f;white-space:nowrap}.performanceBadge.very-good{background:#eaf5e7;color:#39722e}.performanceBadge.good{background:#fff2c7;color:#775c07}.performanceBadge.needs-attention{background:#ffead8;color:#9a4d17}.performanceBadge.critical{background:#f9ddda;color:#a1322d}.performanceBadge.insufficient-data,.performanceBadge.no-findings{background:#edf0ee;color:#6e7973}.mobilePerf{display:none}.performanceCharts,.performanceLists{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px}.chartToggles{display:flex;gap:4px}.chartToggles button{border:0;border-radius:7px;background:#edf2ef;color:#607069;padding:6px 8px;font-size:8px;font-weight:800;cursor:pointer}.chartToggles button.active{background:#246c4b;color:white}.rankingChart,.resolutionChart{max-height:490px;overflow:auto;display:grid;gap:9px;margin-top:16px;padding-right:4px}.rankingChart button,.resolutionChart button{border:0;background:none;display:grid;grid-template-columns:112px 1fr 28px;gap:8px;align-items:center;text-align:left;padding:0;cursor:pointer;font-size:9px}.rankingChart button>span,.resolutionChart button>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rankingChart i,.resolutionChart i{height:9px;border-radius:8px;background:#ebf0ed;overflow:hidden}.rankingChart i b,.resolutionChart i b{display:block;height:100%;border-radius:8px;background:#2c7755}.resolutionChart i{background:#e5b651}.resolutionChart i b{background:#2c7755}.attentionList{display:grid;margin-top:12px}.attentionList button{border:0;border-top:1px solid #e6ece8;background:white;padding:12px 2px;display:flex;align-items:center;text-align:left;gap:8px;cursor:pointer}.attentionList button>div{display:flex;flex-direction:column;gap:3px;flex:1}.attentionList small{color:var(--muted);font-size:9px}.attentionList button>b{color:#a13d35}.attentionList svg{width:16px;color:#809087}.responsiveList{margin:12px 0 0;padding-left:25px}.responsiveList li{border-top:1px solid #e6ece8;padding:0 0 0 4px}.responsiveList button{width:100%;padding:12px 2px;border:0;background:white;display:flex;justify-content:space-between;cursor:pointer}.responsiveList strong{color:#226a49}.perfModal{position:fixed;inset:0;z-index:250;background:#071b14b8;display:flex;justify-content:flex-end}.perfDialog{width:min(780px,100%);height:100%;overflow:auto;background:#f5f8f6;padding:25px;box-shadow:-14px 0 45px #071b1445}.perfDialog>header{display:flex;align-items:start;justify-content:space-between;margin-bottom:18px}.perfDialog header h2{font-size:25px;margin:5px 0 2px}.perfDialog header p{margin:0;color:var(--muted)}.perfDetailStats{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}.perfDetailStats .stat{min-height:100px;padding:13px}.perfDetailStats .stat strong{font-size:22px}.scoreBreakdown,.pendingDetail{margin-top:16px;background:white;border:1px solid var(--line);border-radius:14px;padding:18px}.scoreBreakdown h3,.pendingDetail h3{margin:4px 0 13px}.scorePart{display:grid;grid-template-columns:150px 1fr 75px;align-items:center;gap:12px;border-top:1px solid #edf1ef;padding:12px 0;font-size:10px}.scorePart>span{font-weight:750}.scorePart small{display:block;color:var(--muted);font-weight:400;margin-top:3px}.scorePart i{height:8px;border-radius:8px;overflow:hidden;background:#e9efec}.scorePart i b{display:block;height:100%;background:#2c7755}.scorePart>strong{text-align:right}.finalScore{display:flex;align-items:center;justify-content:space-between;border-top:2px solid #d8e4dd;padding-top:14px;text-transform:uppercase;font-size:11px;letter-spacing:.7px}.finalScore strong{font-size:20px;color:#1e6746}.perfTable.compact{min-width:700px}.perfTable.compact .badge{margin:2px}.compactEmpty{min-height:120px}.compactEmpty h3{margin:0}@media(max-width:1050px){.perfKpis{grid-template-columns:repeat(2,1fr)}.performanceCharts,.performanceLists{grid-template-columns:1fr}.perfDetailStats{grid-template-columns:repeat(2,1fr)}}@media(max-width:600px){.analyticsTitle{display:grid!important}.analyticsActions{justify-content:start}.analyticsActions button{flex:1;font-size:9px}.periodBar{align-items:stretch;flex-wrap:wrap}.periodBar label{flex:1;min-width:125px}.periodBar small{width:100%;margin:3px 0 0}.perfKpis{display:flex;overflow:auto;margin-left:-14px;margin-right:-14px;padding:0 14px}.perfKpi{min-width:210px}.desktopPerf{display:none}.mobilePerf{display:grid;gap:10px}.mobilePerfCard{border:1px solid var(--line);border-radius:12px;background:white;padding:15px;text-align:left;display:grid;gap:13px;cursor:pointer}.mobilePerfCard h3{margin:4px 0 0}.mobileScore{display:flex;align-items:center;justify-content:space-between}.mobileScore>strong{font-size:27px;color:#216a49}.mobilePerfCard dl{display:grid;grid-template-columns:1fr 1fr;margin:0;gap:10px}.mobilePerfCard dl div{display:grid;gap:3px}.mobilePerfCard dt{font-size:8px;text-transform:uppercase;color:var(--muted)}.mobilePerfCard dd{margin:0;font-size:11px;font-weight:800}.viewPerformance{display:flex;align-items:center;justify-content:flex-end;color:#216a49;font-size:9px;font-weight:800}.viewPerformance svg{width:14px}.performanceCharts,.performanceLists{gap:10px}.chartToggles{width:100%;margin-top:8px}.chartToggles button{flex:1}.performanceCharts .sectionHead{display:block!important}.rankingChart button,.resolutionChart button{grid-template-columns:90px 1fr 26px}.perfDialog{padding:18px 14px 90px}.scorePart{grid-template-columns:110px 1fr 62px;gap:8px}.perfDetailStats .stat{min-width:0}.perfDetailStats .stat strong{font-size:18px}}
:root{font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#17221d;background:#f4f7f5;font-synthesis:none;--green:#123c2d;--mid:#1f6b4b;--light:#e8f3ed;--gold:#d9a928;--line:#dfe7e2;--muted:#68756e}*{box-sizing:border-box}body{margin:0;min-width:320px}button,input,select,textarea{font:inherit}button,a{tap-highlight-color:transparent}.app{min-height:100vh}.sidebar{position:fixed;inset:0 auto 0 0;width:255px;background:#10382a;color:#fff;padding:24px 16px;display:flex;flex-direction:column;z-index:50}.brand{display:flex;gap:12px;align-items:center;padding:0 8px 24px}.logo{width:42px;height:42px;border-radius:12px;background:#d8ad37;color:#17372b;display:grid;place-items:center;font-weight:900;letter-spacing:-1px;box-shadow:inset 0 0 0 1px #ffdf81}.brand div:last-child{display:flex;flex-direction:column}.brand strong{font-size:17px}.brand small{color:#a9c5b8;margin-top:2px}.sidebar nav{display:grid;gap:4px}.sidebar nav button{border:0;background:transparent;color:#c8d9d1;display:flex;align-items:center;gap:12px;padding:12px;border-radius:10px;text-align:left;cursor:pointer}.sidebar nav button svg{width:20px}.sidebar nav button.active,.sidebar nav button:hover{background:#245341;color:white}.sidebar nav b{margin-left:auto;background:#e3b53c;color:#17372b;border-radius:20px;padding:2px 7px;font-size:11px}.profile{margin-top:auto;padding:15px 5px 0;border-top:1px solid #315d4c;display:flex;align-items:center;gap:10px}.avatar{width:35px;height:35px;border-radius:50%;background:#e8c458;color:#17372b;display:grid;place-items:center;font-weight:800;font-size:12px}.profile>div:nth-child(2){display:flex;flex-direction:column;min-width:0}.profile strong{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.profile small{font-size:10px;color:#abc1b7}.profile button{margin-left:auto;border:0;background:transparent;color:#bcd0c6;cursor:pointer}.profile svg{width:18px}.topbar{height:66px;position:fixed;top:0;left:255px;right:0;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);border-bottom:1px solid var(--line);z-index:30;display:flex;align-items:center;padding:0 32px}.topbar>div:nth-child(2){display:none}.online{margin-left:auto;font-size:12px;color:#4b5f55;display:flex;align-items:center;gap:7px}.online i{width:8px;height:8px;border-radius:50%;background:#2aa969}.online svg{width:15px;color:#c37a20}.content{margin-left:255px;padding:102px 36px 110px;max-width:1500px}.pageTitle{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:28px}.pageTitle h1,.detailHead h1{margin:3px 0 5px;font-size:29px;letter-spacing:-.7px}.pageTitle p{margin:0;color:var(--muted)}.eyebrow{text-transform:uppercase;font-size:10px;letter-spacing:1.2px;color:#2a6f51;font-weight:800}.primary,.secondary{min-height:44px;border-radius:10px;border:1px solid transparent;padding:10px 16px;display:inline-flex;justify-content:center;align-items:center;gap:8px;font-weight:750;cursor:pointer;text-decoration:none}.primary{background:var(--mid);color:white;box-shadow:0 3px 8px #1f6b4b26}.primary:hover{background:#195d40}.primary:disabled{opacity:.6}.secondary{background:white;color:#29483b;border-color:#cddbd3}.secondary:hover{background:#f5f9f7}.primary svg,.secondary svg{width:18px}.stats{display:grid;grid-template-columns:repeat(6,1fr);gap:12px;margin-bottom:22px}.stat{background:white;border:1px solid var(--line);border-radius:14px;padding:18px;position:relative;box-shadow:0 4px 16px #153d2a08}.stat strong{display:block;font-size:25px;line-height:1}.stat span{color:var(--muted);font-size:11px;margin-top:8px;display:block}.stat:before{content:"";position:absolute;left:0;top:18px;bottom:18px;width:3px;border-radius:3px;background:#8d9892}.stat.blue:before{background:#3981c5}.stat.gold:before{background:#e1af23}.stat.red:before{background:#d74a43}.stat.green:before{background:#35a66c}.stat.orange:before{background:#e47c30}.statIcon{display:none}.dashboardGrid{display:grid;grid-template-columns:minmax(330px,.85fr) minmax(460px,1.25fr);gap:20px}.panel{background:white;border:1px solid var(--line);border-radius:15px;padding:22px;box-shadow:0 5px 18px #173c2908}.panel h2{font-size:17px;margin:0 0 18px}.sectionHead{display:flex;justify-content:space-between;align-items:end;margin-bottom:12px}.sectionHead h2{margin:3px 0 0}.sectionHead>small{font-size:10px;color:#809087}.link{border:0;background:none;color:#24704e;font-weight:700;cursor:pointer}.attention>button{width:100%;display:flex;align-items:center;gap:12px;background:none;border:0;border-top:1px solid #edf1ef;padding:13px 2px;text-align:left;cursor:pointer}.attention>button:hover{background:#f8faf9}.attention>button>div{display:flex;flex-direction:column;flex:1}.attention>button small{color:var(--muted);margin-top:3px}.attention>button>b{font-size:13px;background:#fff1cf;color:#916814;border-radius:7px;padding:5px 8px}.attention svg{width:17px;color:#839087}.rank{width:25px;height:25px;border-radius:7px;background:#e9f2ed;color:#235e43;display:grid;place-items:center;font-size:11px;font-weight:800}.findingCard{width:100%;position:relative;display:flex;align-items:center;gap:13px;padding:14px 8px;border:0;border-top:1px solid #edf1ef;background:white;text-align:left;cursor:pointer;color:inherit}.findingCard:hover{background:#fafcfb}.thumb{width:54px;height:59px;border-radius:10px;background:#edf2ef;color:#607269;display:grid;place-items:center;flex:0 0 auto}.thumb svg{width:24px}.thumb.high{background:#fff0e4;color:#c45f18}.thumb.critical{background:#fde9e7;color:#c83e38}.thumb.medium{background:#fff7db;color:#96700c}.findingMain{min-width:0;flex:1}.findingMain h3{font-size:14px;margin:3px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.findingMain p{font-size:11px;color:var(--muted);margin:0}.findingMain>small{display:block;color:#75827b;font-size:10px;margin-top:6px}.badges{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}.badge{font-size:8px;font-weight:900;letter-spacing:.45px;border-radius:20px;padding:4px 7px;white-space:nowrap}.priority.low{background:#e6f4eb;color:#257049}.priority.medium{background:#fff3c9;color:#886600}.priority.high{background:#ffeadb;color:#ad500e}.priority.critical{background:#fde3e1;color:#b52f2a}.status.open{background:#f0e8e6;color:#7a3c35}.status.in_progress{background:#e3effc;color:#286da7}.status.for_verification{background:#fff1c5;color:#8e6800}.status.closed{background:#e2f3e8;color:#267046}.badge.overdue{background:#2d2d2d;color:white}.chev{width:17px;color:#9aa69f}.filters{display:flex;gap:10px;margin-bottom:15px}.search{height:45px;flex:1;background:white;border:1px solid var(--line);border-radius:10px;display:flex;align-items:center;padding:0 13px}.search svg{width:18px;color:#76837c}.search input{width:100%;border:0;outline:0;padding:0 10px;background:transparent}.filters select,.field select,.field input,.field textarea{border:1px solid #cfdad4;border-radius:10px;background:white;min-height:45px;padding:10px 12px;outline:none;color:#1b2b23}.filters select:focus,.field select:focus,.field input:focus,.field textarea:focus{border-color:#2a7b57;box-shadow:0 0 0 3px #2a7b5717}.list{padding:6px 18px}.storeGrid{display:grid;grid-template-columns:repeat(3,1fr);gap:15px}.storeCard{border:1px solid var(--line);border-radius:14px;background:white;padding:20px;display:flex;gap:14px;align-items:center;text-align:left;color:inherit;cursor:pointer}.storeCard:hover{border-color:#a7c4b4;box-shadow:0 6px 18px #173c2910}.storeCard>div:nth-child(2){flex:1}.storeCard h2{font-size:16px;margin:5px 0}.storeCard p{margin:0;color:var(--muted);font-size:12px}.storeCard>svg{width:18px;color:#8c9a92}.storeIcon{width:44px;height:44px;border-radius:11px;background:#e6f2eb;color:#216746;display:grid;place-items:center}.back{border:0;background:none;padding:0;color:#35614d;display:flex;gap:7px;align-items:center;cursor:pointer;margin-bottom:20px}.back svg{width:18px}.detailHead{margin-bottom:22px}.detailGrid{display:grid;grid-template-columns:1.5fr .7fr;gap:20px;margin-bottom:20px}.observation{line-height:1.65;color:#425048}.panel dl{display:grid;grid-template-columns:repeat(2,1fr);gap:0;margin:20px 0 0}.panel dl div{border-top:1px solid #e9eeeb;padding:13px 0}.panel dt{font-size:10px;text-transform:uppercase;letter-spacing:.7px;color:#78867f}.panel dd{font-weight:700;margin:5px 0 0;font-size:13px}.actionPanel{display:flex;flex-direction:column;gap:10px}.actionPanel h2{margin-bottom:6px}.hint{font-size:11px;color:#75827b;line-height:1.5}.commentBox{display:flex;gap:10px;margin-bottom:20px}.commentBox textarea{min-height:70px;flex:1;border:1px solid #cfdad4;border-radius:10px;padding:12px;resize:vertical}.commentBox button{align-self:end}.timeline{margin-left:8px}.event{display:flex;gap:15px;position:relative;padding-bottom:20px}.event:before{content:"";position:absolute;left:5px;top:11px;bottom:-4px;width:1px;background:#d4e1da}.event:last-child:before{display:none}.event>span{width:11px;height:11px;border-radius:50%;background:#2f835d;border:3px solid #d8ede1;box-sizing:content-box;z-index:1;margin-top:2px}.event strong{font-size:12px}.event p{margin:4px 0;color:#415148}.event small{color:#87938d}.empty{text-align:center;padding:55px 15px;color:#718078}.empty svg{width:40px;height:40px;color:#4a9b70}.empty h3{color:#263a30;margin:12px 0 5px}.empty p{margin:0}.sheetWrap{position:fixed;inset:0;background:#071b14a8;z-index:100;display:flex;justify-content:flex-end}.sheet{width:min(590px,100%);height:100%;overflow:auto;background:#f9fbfa;padding:24px 28px 40px;box-shadow:-10px 0 40px #071b1433}.sheet header{display:flex;gap:12px;align-items:center;margin-bottom:22px}.sheet h2{margin:2px 0 0}.iconBtn{width:42px;height:42px;border-radius:10px;border:1px solid var(--line);background:white;display:grid;place-items:center;cursor:pointer}.iconBtn svg{width:20px}.field{display:flex;flex-direction:column;gap:7px;margin-bottom:16px}.field label,.sheet label{font-size:12px;font-weight:750;color:#35483f}.field small,.sheet label small{font-weight:400;color:#7d8983}.field textarea{resize:vertical}.row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}.segmented{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid #cfdad4;border-radius:10px;overflow:hidden;background:white}.segmented button{height:45px;border:0;border-right:1px solid #e3e9e6;background:white;font-size:10px;font-weight:800;cursor:pointer}.segmented button:last-child{border:0}.segmented button.active.low{background:#e2f3e8;color:#267046}.segmented button.active.medium{background:#fff0b5;color:#765900}.segmented button.active.high{background:#ffe4d0;color:#9e4609}.segmented button.active.critical{background:#fbd8d5;color:#a52a25}.photoActions{margin:8px 0 12px}.photoStrip{display:flex;gap:8px;overflow:auto}.photoPreview{width:84px;height:84px;position:relative;flex:0 0 auto}.photoPreview img{width:100%;height:100%;object-fit:cover;border-radius:9px}.photoPreview button{position:absolute;right:-4px;top:-4px;background:#263d32;color:white;border:2px solid white;border-radius:50%;width:25px;height:25px;padding:3px}.photoPreview svg{width:100%;height:100%}.submit{width:100%;margin-top:24px;min-height:52px}.pushModalWrap{position:fixed;inset:0;background:#0d241bb0;display:grid;place-items:center;padding:20px;z-index:80}
.pushModal{background:#fff;border-radius:18px;padding:26px 24px;max-width:420px;width:100%;text-align:center;box-shadow:0 20px 50px #0b241a4d;display:flex;flex-direction:column;gap:10px;align-items:center}
.pushModalIcon{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;background:#fdf3d8;color:#8a6a16;margin-bottom:4px}
.pushModalIcon svg{width:26px}
.pushModal h2{margin:0;font-size:20px;color:#123a26}
.pushModal p{margin:0;font-size:14px;color:#44544b;line-height:1.45}
.pushModal .pushModalNote{font-size:12.5px;color:#6b7a71}
.pushModal .primary{margin-top:10px;width:100%}
.pushModal .linkBtn{background:none;border:0;color:#5d6b63;font:inherit;font-size:13px;padding:6px;cursor:pointer;text-decoration:underline}
.pushCard{display:flex;align-items:center;gap:14px;padding:14px 16px;margin-bottom:16px}
.pushCard .pushIcon{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:#fdf3d8;color:#8a6a16;flex:0 0 auto}
.pushCard.on .pushIcon{background:#e4f3ea;color:#2f7d54}
.pushCard.blocked .pushIcon,.pushCard.unconfigured .pushIcon{background:#fbeaea;color:#c14a4a}
.pushCard .pushIcon svg{width:20px}
.pushCard .pushText{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1 1 auto}
.pushCard .pushText strong{font-size:15px;color:#123a26}
.pushCard .pushText small{font-size:12.5px;color:#5d6b63;line-height:1.35}
.pushCard button{flex:0 0 auto}
@media (max-width:700px){.pushCard{flex-wrap:wrap}.pushCard button{width:100%}}
.issueExportPanel .sectionHead h2{font-size:21px;line-height:1.25}
.issueExportTable{min-width:900px;width:100%;margin-top:12px;border:1px solid #cfdcd5;border-radius:8px;overflow:hidden;background:#fff}
.issueExportRow{display:grid;grid-template-columns:46px 86px 1.25fr .9fr 3.1fr .8fr .9fr;align-items:center;gap:10px;padding:7px 12px;border-top:1px solid #dfe7e2;font-size:15px;cursor:pointer}
.issueExportRow:nth-child(even){background:#f7faf8}
.issueExportRow.header{border-top:0;background:#123a26;color:#fff;font-size:11px;letter-spacing:.04em;text-transform:uppercase;font-weight:700;cursor:default}
.issueExportRow.header:nth-child(even){background:#123a26}
.issueExportRow>span{min-width:0;display:flex;flex-direction:column;justify-content:center}
.issueExportRow strong{font-size:15px;color:#123a26;line-height:1.25}
.issueExportRow small{font-size:12.5px;color:#5d6b63;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.issueExportRow .perfRank{font-weight:700;color:#5d6b63}
.issueExportRow .pendingNum{align-items:flex-end;font-variant-numeric:tabular-nums}
.issueExportRow .pendingNum b{font-size:17px}
.issueExportRow .pendingNum.bad b{color:#c14a4a}
.issueExportRow .badge,.issueExportRow .priority{align-self:flex-start}
.inlineSelect{font:inherit;padding:5px 9px;border-radius:9px;border:1px solid #d4ddd6;background:#fff;color:inherit;max-width:100%}
.issuePhotoAdd{margin-top:14px;display:grid;gap:10px}
.issuePhotoAdd .stack{display:flex;gap:10px;flex-wrap:wrap}
.issuePhotoAdd .stack button{flex:1 1 150px}
.addPics{justify-self:start}
.fab{position:fixed;right:27px;bottom:26px;width:58px;height:58px;border-radius:50%;border:0;background:#dcae31;color:#17372b;display:grid;place-items:center;box-shadow:0 8px 22px #5a431f45;cursor:pointer;z-index:35}.fab svg{width:27px}.mobileNav{display:none}.toast{position:fixed;right:25px;top:82px;z-index:200;background:#153d2e;color:white;padding:13px 17px;border-radius:10px;box-shadow:0 9px 30px #10281e40;display:flex;align-items:center;gap:8px;font-size:13px}.toast.error{background:#a93b35}.bars{display:grid;gap:14px}.bars>div{display:grid;grid-template-columns:125px 1fr 22px;gap:9px;align-items:center;font-size:11px}.bars i{height:8px;background:#edf1ef;border-radius:10px;overflow:hidden}.bars i b{display:block;height:100%;background:#2d7957;border-radius:10px}.donutWrap{display:flex;gap:30px;align-items:center}.donut{width:150px;height:150px;border-radius:50%;background:conic-gradient(#236b4b 0 50%,#e3b642 50% 82%,#e67d38 82% 100%);display:grid;place-items:center}.donut:before{content:"";position:absolute;width:96px;height:96px;border-radius:50%;background:white}.donut span{z-index:1;font-size:25px;font-weight:800;text-align:center}.donut small{display:block;font-size:10px;color:var(--muted)}.donutWrap ul{list-style:none;padding:0;flex:1}.donutWrap li{display:flex;gap:7px;align-items:center;padding:8px 0;border-bottom:1px solid #edf1ef;font-size:11px}.donutWrap li i{width:9px;height:9px;border-radius:2px;background:#236b4b}.donutWrap li .g2{background:#e3b642}.donutWrap li .g3{background:#e67d38}.donutWrap li .g4{background:#c8ceca}.donutWrap li b{margin-left:auto}.tableRow{display:grid;grid-template-columns:1.2fr 1fr 1fr .6fr;gap:15px;padding:15px 5px;border-bottom:1px solid #e8eeea;font-size:12px}.tableRow.header{font-size:10px;text-transform:uppercase;color:#77857e;font-weight:800}.activeDot{color:#24704a}.notice{margin-top:20px;padding:13px;background:#fff6df;border:1px solid #f0d38a;border-radius:10px;display:flex;gap:10px;color:#745918}.notice.good{background:#eaf6ee;border-color:#bddfc8;color:#286744}.notice svg{width:20px;flex:0 0 auto}.notice p{font-size:12px;margin:0;line-height:1.5}.storage{display:flex;gap:15px;align-items:center;background:#eff6f2;border-radius:12px;padding:18px}.storage>svg{width:34px;color:#2d7756}.storage>div{display:flex;flex-direction:column}.storage strong{font-size:23px}.storage span{font-size:11px;color:var(--muted)}.stack{display:grid;gap:10px;margin:18px 0}.login{min-height:100vh;background:#10382a;display:grid;place-items:center;color:white;padding:30px}.loginBrand{text-align:center;margin-bottom:10px}.loginBrand .logo{margin:auto}.loginBrand h1{margin:12px 0 4px}.loginBrand p{color:#bcd0c7}.login form{width:min(410px,100%);background:white;color:#1d2c25;padding:30px;border-radius:16px;display:grid;gap:15px}.login form h2{margin:0}.login form label{display:grid;gap:6px;font-size:12px;font-weight:700}.login form input{height:46px;border:1px solid #cfdad4;border-radius:9px;padding:10px}.login form small{color:#738078;line-height:1.4}.textBtn{background:none;border:0;color:#cbdcd4;text-decoration:underline;cursor:pointer}.formMsg{font-size:12px;color:#a63b35;margin:0}.splash{min-height:100vh;display:grid;place-content:center;text-align:center;gap:8px}.splash .logo{margin:auto}.menuBtn{display:none}
.settingsTabs{display:flex;gap:6px;margin-bottom:16px;background:#e9efeb;border-radius:11px;padding:4px;width:max-content}.settingsTabs button{border:0;background:transparent;color:#65746c;padding:9px 16px;border-radius:8px;font-weight:750;cursor:pointer}.settingsTabs button.active{background:white;color:#1d6043;box-shadow:0 2px 7px #1a3e2c18}.settingsPanel{max-width:760px}.categoryEditor{max-width:850px}.categoryAdd{display:flex;gap:9px;margin:8px 0 20px}.categoryAdd input,.categoryList input{min-height:44px;border:1px solid #cfdad4;border-radius:9px;padding:9px 12px;outline:none}.categoryAdd input{flex:1}.categoryList{display:grid}.categoryList>div{display:flex;align-items:center;gap:10px;border-top:1px solid #e8eeea;padding:11px 2px}.categoryList>div>strong{min-width:180px}.categoryList>div>span{flex:1;color:var(--muted);font-size:11px}.categoryList input{flex:1}.mini{min-height:34px;padding:6px 11px;font-size:11px}.autoAssigned{background:#edf5f0!important;color:#245b41!important;font-weight:750}.topActions{margin-left:auto;display:flex;align-items:center;gap:16px}.topActions .online{margin-left:0}.notificationWrap{position:relative}.notificationBell{position:relative;width:39px;height:39px;border-radius:10px;border:1px solid var(--line);background:white;color:#315445;display:grid;place-items:center;cursor:pointer}.notificationBell svg{width:19px}.notificationBell>b{position:absolute;right:-5px;top:-5px;min-width:18px;height:18px;padding:0 4px;border-radius:10px;background:#d4473f;color:white;border:2px solid white;font-size:9px;display:grid;place-items:center}.notificationPanel{position:absolute;right:0;top:47px;width:340px;max-height:430px;overflow:auto;background:white;border:1px solid var(--line);border-radius:14px;box-shadow:0 16px 45px #142c2140;padding:8px;z-index:80}.notificationHead{display:flex;align-items:center;justify-content:space-between;padding:9px 10px 12px}.notificationHead strong{font-size:14px}.notificationHead span{font-size:10px;background:#e8f2ec;color:#236747;border-radius:20px;padding:3px 7px}.notificationPanel>button{width:100%;border:0;border-top:1px solid #edf1ef;background:white;padding:12px 8px;display:flex;gap:10px;align-items:center;text-align:left;cursor:pointer}.notificationPanel>button:hover{background:#f7faf8}.notificationPanel>button>div{min-width:0;flex:1;display:flex;flex-direction:column}.notificationPanel>button strong{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.notificationPanel>button small{font-size:9px;color:var(--muted);margin-top:4px}.notificationPanel>button svg{width:15px;color:#829087}.notifPriority{width:8px;height:32px;border-radius:5px;background:#dfaf2b}.notifPriority.high{background:#df742b}.notifPriority.critical{background:#d4453d}.notifPriority.low{background:#42a36d}.notificationEmpty{padding:30px 10px;display:flex;flex-direction:column;align-items:center;gap:8px;color:var(--muted);font-size:11px}.notificationEmpty svg{width:26px;color:#4c9c72}.photosPanel{margin-bottom:20px}.photoGroup+.photoGroup{margin-top:22px}.photoGroupHead{display:flex;align-items:center;gap:8px;margin-bottom:10px}.photoGroupHead strong{font-size:12px;text-transform:uppercase;letter-spacing:.7px;color:#3a584a}.photoGroupHead span{background:#e7f1eb;color:#276747;border-radius:20px;padding:2px 7px;font-size:10px;font-weight:800}.recordGallery{display:grid;grid-template-columns:repeat(5,minmax(100px,1fr));gap:10px}.recordGallery button{border:1px solid var(--line);border-radius:11px;background:#f7f9f8;padding:0;overflow:hidden;cursor:pointer;text-align:left;color:var(--muted)}.recordGallery img{display:block;width:100%;aspect-ratio:1/1;object-fit:cover}.recordGallery span{display:block;padding:7px 8px;font-size:9px}.photoEmpty{display:flex;align-items:center;gap:10px;color:var(--muted);padding:12px 0}.photoEmpty svg{width:22px}.photoEmpty p{margin:0;font-size:12px}.imageViewer{position:fixed;inset:0;background:#07100deb;z-index:300;display:grid;place-items:center;padding:50px}.imageViewer>img{max-width:100%;max-height:calc(100vh - 100px);object-fit:contain;touch-action:pinch-zoom}.imageViewer>button{position:absolute;width:46px;height:46px;border-radius:50%;border:1px solid #ffffff44;background:#17231fbd;color:white;display:grid;place-items:center;cursor:pointer}.imageViewer button svg{width:24px}.viewerClose{right:20px;top:20px}.viewerPrev{left:20px;top:50%}.viewerNext{right:20px;top:50%}.viewerCaption{position:absolute;bottom:18px;color:white;background:#101814b8;border-radius:20px;padding:7px 13px;font-size:11px}
.manualHeroIcon{width:48px;height:48px;padding:11px;border-radius:14px;background:#e4f1e9;color:#1e6948}.manualFlow{display:flex;align-items:stretch;gap:12px;margin-bottom:20px;background:linear-gradient(135deg,#fff,#f3f8f5)}.manualFlow article{flex:1;min-width:0;position:relative;display:grid;justify-items:center;text-align:center;gap:6px;padding:8px}.manualFlow article>b{position:absolute;left:4px;top:4px;width:21px;height:21px;border-radius:50%;display:grid;place-items:center;background:#e5b534;color:#17372b;font-size:10px}.manualStepIcon{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:#e4f1e9;color:#216a49}.manualStepIcon svg{width:23px}.manualFlow article strong{font-size:13px}.manualFlow article small{font-size:10px;line-height:1.45;color:var(--muted)}.flowArrow{width:20px;align-self:center;color:#9cafA4;flex:0 0 auto}.manualTabs{margin:24px 0 16px}.manualGrid{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(300px,.75fr);gap:18px}.manualGrid h2{margin:5px 0 8px}.manualIntro{color:var(--muted);font-size:12px;line-height:1.55}.manualSteps{display:grid;margin-top:16px}.manualSteps>div{display:flex;gap:12px;align-items:flex-start;padding:13px 0;border-top:1px solid #e8eeea}.manualSteps b{width:26px;height:26px;flex:0 0 auto;border-radius:8px;display:grid;place-items:center;background:#e5f1e9;color:#216a49;font-size:11px}.manualSteps p{margin:3px 0;font-size:12px;line-height:1.5}.permissionCard{background:#123c2d;color:white;align-content:start}.permissionCard>svg{width:38px;height:38px;padding:8px;border-radius:11px;background:#ffffff17;color:#edc548;margin-bottom:14px}.permissionCard .eyebrow{color:#a8ccb9}.permissionCard h2{margin:4px 0 12px}.permissionCard ul{list-style:none;padding:0;margin:0}.permissionCard li{display:flex;gap:9px;align-items:flex-start;padding:10px 0;border-top:1px solid #ffffff17;font-size:11px;line-height:1.45;color:#dce9e2}.permissionCard li svg{width:16px;flex:0 0 auto;color:#edc548}.manualSection{margin-top:28px}.statusGuide{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.statusGuide article{display:grid;align-content:start;gap:9px}.statusGuide .badge{width:max-content}.statusGuide strong{font-size:14px}.statusGuide p{margin:0;color:var(--muted);font-size:10px;line-height:1.5}.helpGrid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.helpGrid details{padding:0;overflow:hidden}.helpGrid summary{list-style:none;display:flex;align-items:center;gap:10px;padding:17px 19px;font-weight:800;font-size:13px;cursor:pointer}.helpGrid summary::-webkit-details-marker{display:none}.helpGrid summary:after{content:'+';margin-left:auto;color:#27704f;font-size:19px}.helpGrid details[open] summary:after{content:'−'}.helpGrid summary svg{width:21px;color:#29704f}.helpGrid details p{margin:0;padding:0 19px 18px;color:var(--muted);font-size:11px;line-height:1.65}@media(max-width:1000px){.manualFlow{overflow-x:auto}.manualFlow article{min-width:170px}.manualGrid{grid-template-columns:1fr}.statusGuide{grid-template-columns:repeat(2,1fr)}}@media(max-width:600px){.manualHeroIcon{display:none}.manualTabs{max-width:100%;overflow:auto}.manualTabs button{white-space:nowrap;padding:9px 12px}.helpGrid,.statusGuide{grid-template-columns:1fr}.manualFlow{margin-left:-14px;margin-right:-14px;border-radius:0;padding:16px 14px}.flowArrow{display:none}}
.entrySummary{display:grid;grid-template-columns:auto auto;align-items:center;column-gap:9px;padding:10px 16px;border-radius:13px;background:#e6f3eb;color:#216b49}.entrySummary svg{grid-row:1/3;width:27px}.entrySummary strong{font-size:21px;line-height:1}.entrySummary span{font-size:9px;text-transform:uppercase;letter-spacing:.7px}.entryNotice{margin:0 0 18px;background:#edf6f1;border-color:#c9e2d3;color:#285f45}.entrySearch{max-width:620px}.entryGrid{display:grid;grid-template-columns:repeat(3,minmax(250px,1fr));gap:12px}.entryCard{position:relative;display:flex;align-items:center;gap:12px;padding:17px;border:1px solid var(--line);border-radius:14px;background:white;cursor:pointer;box-shadow:0 4px 14px #173c2908;transition:.15s}.entryCard:hover{border-color:#9fc0ae;transform:translateY(-1px)}.entryCard.enabled{border-color:#6eaa89;background:#f1f8f4;box-shadow:inset 0 0 0 1px #8fc1a5}.entryCard>input{position:absolute;opacity:0;pointer-events:none}.entryCheck{width:34px;height:34px;flex:0 0 auto;border-radius:10px;border:2px solid #c7d6ce;color:transparent;display:grid;place-items:center;background:#f8faf9}.entryCheck svg{width:20px}.entryCard.enabled .entryCheck{background:#24734f;border-color:#24734f;color:white}.entryCard>div{min-width:0;display:flex;flex-direction:column;flex:1}.entryCard>div strong{margin:4px 0 3px;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.entryCard>div small{font-size:9px;color:var(--muted)}.entryCard>b{font-size:8px;letter-spacing:.7px;color:#8a9891}.entryCard.enabled>b{color:#24734f}.entryCard:has(input:focus-visible){outline:3px solid #2a7b5740;outline-offset:2px}@media(max-width:1050px){.entryGrid{grid-template-columns:repeat(2,minmax(230px,1fr))}.stats{grid-template-columns:repeat(3,1fr)}.storeGrid{grid-template-columns:repeat(2,1fr)}.dashboardGrid{grid-template-columns:1fr}.recent{order:-1}.recordGallery{grid-template-columns:repeat(4,1fr)}}@media(max-width:600px){.entryGrid{grid-template-columns:1fr}.entrySummary{display:none}}
@media(max-width:760px){.sidebar{transform:translateX(-105%);transition:transform .2s;width:270px}.sidebar.open{transform:translateX(0);box-shadow:12px 0 30px #0922194d}.topbar{left:0;height:61px;padding:0 15px}.menuBtn{display:grid;margin-right:10px}.topbar>div:nth-child(2){display:flex;flex-direction:column}.topbar>div:nth-child(2) span{font-weight:800;font-size:14px}.topbar>div:nth-child(2) small{font-size:9px;color:var(--muted)}.online{font-size:10px}.content{margin:0;padding:84px 14px 102px}.pageTitle{align-items:start;margin-bottom:20px}.pageTitle h1,.detailHead h1{font-size:23px}.pageTitle p{font-size:12px}.desktopAdd{display:none}.stats{display:flex;overflow:auto;margin:0 -14px 18px;padding:0 14px;scroll-snap-type:x mandatory}.stat{min-width:126px;padding:16px;scroll-snap-align:start}.panel{padding:17px;border-radius:13px}.dashboardGrid{gap:14px}.sectionHead>small{display:none}.findingCard{padding:13px 1px}.thumb{width:47px;height:53px}.findingMain h3{font-size:13px}.chev{display:none}.fab{display:none}.mobileNav{position:fixed;display:grid;grid-template-columns:repeat(5,1fr);left:0;right:0;bottom:0;height:70px;padding-bottom:env(safe-area-inset-bottom);background:white;border-top:1px solid var(--line);z-index:40}.mobileNav button{border:0;background:none;color:#718078;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:9px}.mobileNav button svg{width:21px}.mobileNav button.active{color:#1d6d49;font-weight:800}.mobileNav button:nth-child(3) svg{width:39px;height:39px;padding:9px;border-radius:50%;background:#dbaa2f;color:#17372b;margin-top:-22px;box-shadow:0 4px 12px #604a2238}.mobileNav button:not(.mobileAdd):nth-child(3) svg{width:21px;height:auto;padding:0;border-radius:0;background:none;color:currentColor;margin:0;box-shadow:none}.filters{display:grid;grid-template-columns:1fr 1fr}.search{grid-column:1/-1}.filters select{width:100%}.storeGrid{grid-template-columns:1fr;gap:10px}.storeCard{padding:15px}.detailGrid{grid-template-columns:1fr}.commentBox{display:grid}.commentBox button{width:100%}.sheet{padding:18px 15px 30px}.row2{grid-template-columns:1fr}.segmented button{font-size:8px}.toast{top:auto;bottom:82px;left:14px;right:14px;justify-content:center}.bars>div{grid-template-columns:95px 1fr 18px}.donutWrap{flex-direction:column}.table{overflow:auto}.tableRow{min-width:650px}.detail .panel dl{grid-template-columns:1fr 1fr}.login{padding:20px}.login form{padding:24px}.sectionHead{align-items:center}.recordGallery{grid-template-columns:repeat(3,1fr)}.imageViewer{padding:25px}.viewerPrev{left:8px}.viewerNext{right:8px}.viewerClose{right:10px;top:10px}}
.autoStamp{display:flex;align-items:center;gap:11px;margin:4px 0 18px;padding:13px;border:1px solid #dce6e0;border-radius:11px;background:#f2f7f4;color:#296649}.autoStamp svg{width:22px}.autoStamp div{display:flex;flex-direction:column;gap:3px}.autoStamp strong{font-size:11px}.autoStamp span{font-size:9px;color:var(--muted)}.substandardStatus{display:inline-flex;align-items:center;width:max-content;border-radius:20px;padding:5px 9px;font-size:8px;font-weight:900;letter-spacing:.45px;white-space:nowrap}.substandardStatus.open{background:#fff0c8;color:#866100}.substandardStatus.done{background:#dff2e6;color:#216a45}.substandardStats{grid-template-columns:repeat(5,1fr)}.substandardKpi{margin-bottom:18px}.substandardKpiTable{overflow:auto}.substandardKpiRow{min-width:860px;display:grid;grid-template-columns:1.5fr repeat(4,.45fr) .75fr .85fr;gap:12px;align-items:center;padding:12px 8px;border-top:1px solid #e8eeea;font-size:11px}.sortHead{display:flex;align-items:center;gap:4px;background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer;text-align:left;letter-spacing:inherit;text-transform:inherit}.sortHead:hover{color:#123a26}.sortHead.on{color:#123a26}.sortHead span{opacity:.35;font-size:9px}.sortHead.on span{opacity:1;color:#2f7d54}.substandardKpiRow.header .sortHead{font-weight:700}.dayTable{min-width:820px;margin-top:8px}.dayRow{display:grid;grid-template-columns:1.5fr repeat(6,.5fr) 2fr;gap:12px;align-items:center;padding:12px 8px;border-top:1px solid #e8eeea;font-size:12px}.dayRow.header{border-top:0;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#6b7b72;font-weight:700;align-items:end}.dayRow small{display:block;color:#8a9a91;font-size:10px;margin-top:2px}.dayCount{text-align:right;font-variant-numeric:tabular-nums}.dayCount.zero{color:#c3ccc7}.substandardDays .footprintRemarks{justify-content:flex-start}.categoryMatrix .metricTabs{margin:0}.storeSummaryPanel .sectionHead small{color:#8a9a91;font-size:11px}.summaryTable{min-width:860px;margin-top:8px}.summaryRow{display:grid;grid-template-columns:1.9fr repeat(5,.58fr) .64fr .72fr;gap:8px;align-items:stretch;padding:6px 6px;border-top:1px solid #e8eeea}.summaryRow.header{border-top:0;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#6b7b72;font-weight:700;align-items:end;padding-bottom:8px}.summaryRow.open{background:#f7faf8}.summaryStore{display:flex;align-items:center;gap:4px;min-width:0}.rowToggle{background:none;border:0;padding:4px;cursor:pointer;color:#6b7b72;display:flex;align-items:center;flex:none}.rowToggle svg{width:16px;height:16px;transition:transform .15s}.summaryRow.open .rowToggle svg{transform:rotate(90deg)}.summaryName{background:none;border:0;padding:4px 0;text-align:left;cursor:pointer;min-width:0;display:block}.summaryName strong{display:block;font-size:12px;color:#123a26}.summaryName small{display:block;font-size:10px;color:#8a9a91}.summaryCell{display:flex;align-items:center;justify-content:center}.summaryCell button{background:none;border:1px solid transparent;border-radius:8px;padding:6px 2px;width:100%;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px}.summaryCell button:hover{background:#eef4f0;border-color:#d4e2da}.summaryCell b{font-size:14px;color:#123a26}.summaryCell small{font-size:9px;color:#8a9a91}.summaryCell em{color:#c3ccc7;font-style:normal}.summaryCell.active button{background:#e3f3e9;border-color:#2f7d54}.summaryCell.total b{color:#2f7d54}.substandardAlert{display:flex;align-items:center;gap:12px;border-left:4px solid #d9a318;background:#fdf8e9;margin:16px 0 0}.substandardAlert.urgent{border-left-color:#c14a4a;background:#fceeee}.substandardAlert p{flex:1;margin:0}.substandardAlert button{flex:none;white-space:nowrap}.substandardDashStats{margin-top:16px}.attention .rank.late{background:#fceeee;color:#c14a4a}.kpiTag{font-style:normal;font-size:12px;font-weight:700;padding:4px 9px;border-radius:999px}.kpiTag.excellent{background:#e3f3e9;color:#14532d}.kpiTag.good{background:#fdf3d9;color:#7a5a06}.kpiTag.weak{background:#fcebeb;color:#8f1d1d}.kpiTag.none{background:#f1f4f2;color:#8a9a91}.allClear{display:flex;align-items:center;gap:10px;padding:18px 6px;color:#2f7d54}.allClear svg{width:20px;height:20px;flex:none}.allClear p{margin:0;font-size:12px;color:#6b7b72}.rangePick{display:flex;align-items:center;gap:8px}.rangePick label{font-size:10px;text-transform:uppercase;letter-spacing:.07em;color:#6b7b72;font-weight:700}.rangePick select{max-width:160px;height:34px;font-size:12px}.kraTable{min-width:1120px;margin-top:8px}.kraRow{display:grid;grid-template-columns:1.05fr repeat(5,.52fr) .9fr .72fr 1.1fr .48fr;gap:8px;align-items:center;padding:9px 6px;border-top:1px solid #e8eeea;font-size:12px}.kraRow.header{border-top:0;font-size:10px;line-height:1.25;letter-spacing:.025em;text-transform:uppercase;color:#6b7b72;font-weight:700;align-items:end}.kraRow.header span{white-space:normal;overflow:visible;text-overflow:clip}.kraRow.manager{cursor:pointer}.kraRow.manager:hover{background:#f7faf8}.kraRow.manager.open{background:#f4f7f5}.kraRow.store{background:#fbfdfc;font-size:11px}.kraRow.store.unscored{opacity:.62}.kraName{display:flex;align-items:center;gap:6px;min-width:0}.kraName strong{display:block}.kraName small{display:block;color:#8a9a91;font-size:10px}.kraName.nested{padding-left:14px}.kraRank{width:20px;text-align:center;color:#9aa5a0;font-weight:700;flex:none}.kraRow.manager .rowToggle svg{transition:transform .15s}.kraRow.manager.open .rowToggle svg{transform:rotate(90deg)}.kraRow.totals{border-top:2px solid #123a26;background:#f4f7f5;font-weight:700}.kraSub{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#6b7b72;margin:22px 0 2px}.kraRow small{display:block;color:#8a9a91;font-size:10px}.pendingNum.muted{color:#c3ccc7}.kraExcluded{margin-top:14px;border-top:1px dashed #dfe7e2;padding-top:12px}.kraExcluded p{margin:0 0 6px;font-size:11px;color:#6b7b72}.kraExcluded strong{color:#123a26}.summaryActions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.summaryExportTable{min-width:1060px;margin-top:8px}.sumRow{display:grid;grid-template-columns:1.15fr .8fr 1.6fr .5fr .58fr .5fr .62fr .45fr .5fr;gap:12px;align-items:center;padding:9px 6px;border-top:1px solid #e8eeea;font-size:12px;cursor:pointer}.sumRow.header{border-top:0;font-size:10px;letter-spacing:.07em;text-transform:uppercase;color:#6b7b72;font-weight:700;cursor:default}.sumRow:hover:not(.header):not(.totals){background:#f7faf8}.sumRow.hasPending{background:#fdfaf6}.sumRow.late{background:#fdf6f6}.sumRow small{display:block;color:#8a9a91;font-size:10px}.sumRow.totals{border-top:2px solid #123a26;background:#f4f7f5;cursor:default;font-weight:700}.pendingNum.ok{color:#2f7d54}.pendingNum.bad b,.pendingNum.bad{color:#c14a4a}.pendingNum.band{font-weight:700;border-radius:6px;padding:3px 4px}.pendingNum.band.excellent{background:#e3f3e9;color:#14532d}.pendingNum.band.good{background:#fdf3d9;color:#7a5a06}.pendingNum.band.weak{background:#fcebeb;color:#8f1d1d}.pendingNum.band.none{background:#f1f4f2;color:#8a9a91}.pivotTable{min-width:1120px;margin-top:8px}.pivotRow{display:grid;grid-template-columns:1.45fr repeat(5,.58fr) .6fr .72fr .5fr .44fr .55fr;gap:8px;align-items:stretch;padding:7px 6px;border-top:1px solid #e8eeea;font-size:12px;cursor:pointer}.pivotRow.header{border-top:0;font-size:10px;letter-spacing:.04em;text-transform:uppercase;color:#6b7b72;font-weight:700;cursor:default;align-items:end}.pivotRow.header>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pivotRow.header .catCell{background:none;padding:0 2px;text-align:center;display:block}.pivotRow>span{display:flex;flex-direction:column;justify-content:center}.pivotRow:hover:not(.header):not(.totals){background:#f7faf8}.pivotRow.hasPending{background:#fdfaf6}.pivotRow.late{background:#fdf6f6}.pivotRow small{color:#8a9a91;font-size:10px}.pivotRow.totals{border-top:2px solid #123a26;background:#f4f7f5;cursor:default;font-weight:700}.catCell{align-items:center;text-align:center;border-radius:8px;padding:6px 2px}.catCell b{font-size:14px;font-weight:700;line-height:1.1}.catCell small{font-size:9px;margin-top:1px}.catCell em{font-style:normal;color:#c3ccc7}.catCell.excellent{background:#e3f3e9;color:#14532d}.catCell.excellent small{color:#2f7d54}.catCell.good{background:#fdf3d9;color:#7a5a06}.catCell.good small{color:#96731c}.catCell.weak{background:#fcebeb;color:#8f1d1d}.catCell.weak small{color:#b34a4a}.catCell.none{background:#f4f6f5;color:#9aa5a0}.pendingTotals{display:flex;flex-wrap:wrap;gap:16px;margin:10px 0 4px;font-size:11px;color:#6b7b72}.pendingTotals b{font-size:15px;color:#123a26;margin-right:3px}.pendingTable{min-width:760px;margin-top:8px}.pendingRow{display:grid;grid-template-columns:1.25fr .85fr 1.7fr .6fr .62fr .72fr;gap:14px;align-items:center;padding:9px 6px;border-top:1px solid #e8eeea;font-size:12px;cursor:pointer}.pendingRow.header{border-top:0;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#6b7b72;font-weight:700;cursor:default}.pendingRow:hover:not(.header){background:#f7faf8}.pendingRow.late{background:#fdf6f6}.pendingRow small{display:block;color:#8a9a91;font-size:10px}.pendingNum{text-align:right;font-variant-numeric:tabular-nums;padding-right:6px}.pendingAck{text-align:left;padding-left:4px}.pendingRow.late .pendingNum b{color:#c14a4a}.pendingRemark{color:#44544c}.ackYes{font-style:normal;color:#2f7d54;font-weight:700;font-size:11px}.ackNo{font-style:normal;color:#c14a4a;font-weight:700;font-size:11px}.issueList{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px;margin-top:14px}.issueCard{text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:8px}.issueTop{display:flex;align-items:center;justify-content:space-between;gap:8px}.issueCard strong{font-size:14px;color:#123a26}.issueCard p{margin:0;font-size:12px;color:#5b6b63;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.issueFoot{display:flex;align-items:center;gap:8px;margin-top:auto}.issueFoot small{flex:1;color:#8a9a91;font-size:10px}.issueStatus{font-size:10px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:4px 9px;border-radius:999px}.issueStatus.open{background:#fdf3d9;color:#7a5a06}.issueStatus.in_progress{background:#e6eff8;color:#185fa5}.issueStatus.resolved{background:#e3f3e9;color:#14532d}.issueGallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-top:14px}.issueGallery button{border:0;padding:0;background:none;cursor:pointer;border-radius:10px;overflow:hidden;aspect-ratio:4/3}.issueGallery img{width:100%;height:100%;object-fit:cover;display:block}.latestUpdate{background:#f7faf8;border-left:3px solid #2f7d54;padding:10px 12px;margin-top:12px}.latestUpdate strong{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.07em;color:#2f7d54;margin-bottom:4px}.latestUpdate p{margin:0;font-size:12px}.commentRole{display:block;font-style:normal;font-size:10px;color:#8a9a91;margin-bottom:3px}.uploadBar{display:flex;align-items:center;gap:9px;margin:10px 0 2px;padding:8px 11px;border-radius:9px;font-size:11px}.uploadBar svg{width:15px;height:15px;flex:none}.uploadBar span{flex:1}.uploadBar.ready{background:#e3f3e9;color:#14532d}.uploadBar.busy{background:#e6eff8;color:#185fa5}.uploadBar.failed{background:#fcebeb;color:#8f1d1d}.uploadBar button{flex:none;padding:4px 10px;font-size:11px}@keyframes spin{to{transform:rotate(360deg)}}.spin{animation:spin 1s linear infinite}.photoPreview .photoFlag{position:absolute;left:4px;bottom:4px;width:16px;height:16px;border-radius:50%;font-size:10px;line-height:16px;text-align:center;color:#fff;font-weight:700}.photoFlag.up{background:#3f6f9c}.photoFlag.ok{background:#2f7d54}.photoFlag.bad{background:#c14a4a}.photoPreview.s-uploading img{opacity:.55}.photoPreview.s-failed{outline:2px solid #c14a4a}.chipRow{display:flex;flex-wrap:wrap;gap:7px}.pickChip{background:#f4f7f5;border:1px solid #e3eae6;border-radius:999px;padding:8px 14px;font-size:12px;cursor:pointer;color:#123a26}.pickChip:hover:not(:disabled){border-color:#2f7d54}.pickChip.active{background:#2f7d54;border-color:#2f7d54;color:#fff;font-weight:700}.pickChip:disabled{opacity:.45;cursor:not-allowed}.switchPrompt{background:#fdf8e9;border:1px solid #f0e2bb;border-radius:10px;padding:12px 14px;margin:14px 0}.switchPrompt p{margin:0 0 10px;font-size:12px;color:#7a5a06}.switchPrompt .stack{display:flex;flex-wrap:wrap;gap:8px}.dateMeta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:10px}.dateMeta em{font-style:normal;font-size:10px;font-weight:700;padding:3px 9px;border-radius:999px;white-space:nowrap}.dateDone.excellent{background:#e3f3e9;color:#14532d}.dateDone.good{background:#fdf3d9;color:#7a5a06}.dateDone.weak{background:#fcebeb;color:#8f1d1d}.dateDone.none{background:#f1f4f2;color:#8a9a91}.dateAck.yes{background:#e6eff8;color:#185fa5}.dateAck.no{background:#fcebeb;color:#8f1d1d}.issueTable{min-width:760px;margin-top:8px}.issueRow{display:grid;grid-template-columns:2fr .6fr .76fr .72fr .56fr .7fr;gap:10px;align-items:stretch;padding:7px 6px;border-top:1px solid #e8eeea;font-size:12px}.issueRow.header{border-top:0;font-size:10px;letter-spacing:.05em;text-transform:uppercase;color:#6b7b72;font-weight:700;align-items:end}.issueRow.header>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.issueRow.store.open{background:#f7faf8}.issueRow>span{display:flex;flex-direction:column;justify-content:center}.issueRow .pendingNum{align-items:flex-end;text-align:right}.issueRow .summaryStore{flex-direction:row;align-items:center;justify-content:flex-start}.issueRow .countHead{align-items:center;text-align:center}.issueRow .summaryCell{align-items:center}.issueExpand{background:#f7faf8;border-top:1px dashed #d4e2da;padding:8px 10px 12px}.flatList{background:none;border-top:0;padding:4px 0 0}.stat.tappable{text-align:left;cursor:pointer;font:inherit;width:100%}.stat.tappable:hover{border-color:#2f7d54}.stat.tappable.active{outline:2px solid #2f7d54;outline-offset:-2px}.issueLine{display:grid;grid-template-columns:44px 1fr auto auto 18px;gap:10px;align-items:center;width:100%;text-align:left;background:#fff;border:1px solid #e8eeea;border-radius:10px;padding:9px 11px;margin-bottom:7px;cursor:pointer}.issueLine:hover{border-color:#2f7d54}.issueLine strong{display:block;font-size:12px;color:#123a26}.issueLine small{display:block;font-size:10px;color:#8a9a91;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.issueAge{font-size:12px;font-weight:700;color:#8a9a91;text-align:center}.issueAge.late{color:#c14a4a}.issueLine svg{width:15px;height:15px;color:#9aa5a0}@media(max-width:700px){.issueLine{grid-template-columns:40px 1fr auto}.issueLine .issueStatus{display:none}}.ackStrip{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#fdf8e9;border:1px solid #f0e2bb;border-radius:10px;padding:10px 13px;margin-top:10px}.stripInfo{flex:1;min-width:0}.ackStrip p{margin:0;font-size:12px;color:#7a5a06}.stripRemarks{margin-bottom:4px!important;color:#5b4a12}.stripRemarks strong{color:#123a26}.stripStatus{font-size:11px;opacity:.85}.ackStrip.done{background:#e3f3e9;border-color:#cde6d8}.ackStrip.done p{color:#14532d}.ackStrip.done svg{width:17px;height:17px;color:#2f7d54;flex:none}.ackBtn{background:#2f7d54;border:1px solid #2f7d54;border-radius:999px;padding:5px 13px;font-size:11px;font-weight:700;cursor:pointer;color:#fff;display:flex;align-items:center;gap:5px;flex:none}.ackBtn:hover:not(:disabled){background:#246441}.ackBtn:disabled{opacity:.6;cursor:default}.ackBtn svg{width:13px;height:13px}.summaryGallery button{cursor:zoom-in}.moveBtn{background:#fff;border:1px solid #dfe7e2;border-radius:999px;padding:5px 11px;font-size:11px;cursor:pointer;color:#123a26;display:flex;align-items:center;gap:5px;flex:none}.moveBtn:hover{border-color:#2f7d54}.moveBtn svg{width:13px;height:13px}.movePanel{background:#fdf8e9;border:1px solid #f0e2bb;border-radius:10px;padding:12px 14px;margin-top:10px}.movePanel p{margin:0 0 10px;font-size:12px;color:#7a5a06}.movePanel .stack{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.movePanel select{max-width:280px}.overduePanel{max-width:860px}.perfPanel{max-width:1040px}.perfTable .overdueRow{grid-template-columns:52px 1.7fr .72fr .72fr .92fr 1.05fr .92fr .7fr}.perfRank{justify-content:center;font-weight:700;color:#9aa5a0}.perfTable .overdueRow.best .perfRank{color:#2f7d54}.perfTable .overdueRow.worst .perfRank{color:#c14a4a}.perfTable .overdueRow.best{background:#f6fbf8}.perfTable .overdueRow.worst{background:#fdf6f6}.perfTable .overdueRow:hover:not(.header):not(.totals){background:#f1f6f3}.perfTable .band{border-radius:0}.overdueTable{min-width:560px;width:100%;margin-top:12px;border:1px solid #cfdcd5;border-radius:8px;overflow:hidden}.overdueRow{display:grid;grid-template-columns:2.1fr 1.15fr .78fr .66fr .74fr;align-items:stretch;border-top:1px solid #dfe7e2;font-size:16px;cursor:pointer}.overdueRow>span{display:flex;align-items:center;padding:6px 12px;border-right:1px solid #dfe7e2;min-width:0}.overdueRow>span:last-child{border-right:0}.overdueRow .pendingNum{justify-content:flex-end}.overdueRow.header{border-top:0;background:#123a26;color:#fff;font-size:12px;letter-spacing:.04em;text-transform:uppercase;font-weight:700;cursor:default}.overdueRow.header>span{color:#fff;line-height:1.25;align-items:flex-end;border-right-color:rgba(255,255,255,.22);padding:8px 12px}.overdueRow:hover:not(.header):not(.totals){background:#fdf6f6}.overdueRow strong{font-size:16px;color:#123a26;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.overdueRow .pendingNum{font-size:16px}.overdueRow .pendingNum b{font-size:17px}.overdueRow.totals{border-top:2px solid #123a26;background:#eef3f0;font-weight:700;cursor:default}.overdueRow.totals strong{font-size:16px}.findingsTablePanel .sectionHead button+button{margin-left:8px}.gateHint{margin:8px 0 0;color:#8f1d1d}.findingTabs .lateTab{color:#8f1d1d}.findingTabs .lateTab.active{background:#fcebeb;color:#8f1d1d}.findingsTablePanel .sectionHead{margin-bottom:6px}.ackBox.wait{background:#f4f7f5;border-color:#dfe7e2}.ackBox.wait p{color:#6b7b72}.ackBox.wait svg{color:#8a9a91}.ackBox{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#fdf8e9;border:1px solid #f0e2bb;border-radius:10px;padding:10px 12px;margin-bottom:14px}.ackBox p{margin:0;font-size:12px;color:#7a5a06;flex:1}.ackBox.done{background:#e3f3e9;border-color:#cde6d8}.ackBox.done p{color:#14532d}.ackBox svg{width:18px;height:18px;color:#2f7d54;flex:none}.ackBox button{flex:none}.warnDot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-left:6px;vertical-align:middle}.warnDot.watch{background:#d9a318}.warnDot.alert{background:#c14a4a}.dateCats button.allChip.watch{border-color:#d9a318;color:#7a5a06}.dateCats button.allChip.alert{border-color:#c14a4a;color:#8f1d1d;background:#fcebeb}.dayCount.watch b{color:#7a5a06}.dayCount.alert b{color:#8f1d1d}.dayCount.alert{background:#fcebeb;border-radius:6px}.expandHead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px}.expandHead span{font-size:10px;text-transform:uppercase;letter-spacing:.07em;color:#6b7b72;font-weight:700}.expandHead .openFolder{background:#fff;border:1px solid #dfe7e2;border-radius:999px;padding:5px 12px;font-size:11px;cursor:pointer;color:#123a26;display:flex;align-items:center;gap:5px}.expandHead .openFolder svg{width:14px;height:14px}.dateGroup{background:#fff;border:1px solid #e8eeea;border-radius:10px;padding:8px 10px;margin-bottom:8px}.dateGroup.open{border-color:#2f7d54}.dateGroupRow{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.dateWhen{min-width:150px}.dateWhen strong{display:block;font-size:12px;color:#123a26}.dateWhen small{display:block;font-size:10px;color:#8a9a91}.dateCats{display:flex;flex-wrap:wrap;gap:6px;flex:1}.dateCats button{background:#f4f7f5;border:1px solid #e3eae6;border-radius:999px;padding:5px 11px;font-size:11px;cursor:pointer;color:#123a26}.dateCats button:hover{border-color:#2f7d54}.dateCats button b{font-size:12px;margin-left:3px}.dateCats button.active{background:#2f7d54;border-color:#2f7d54;color:#fff}.dateCats button.allChip{margin-left:auto;background:#fff;font-weight:700}.dateCats button.allChip.active{background:#2f7d54;color:#fff}.dateGroup .summaryGallery{margin-top:10px}.dateGroup .hint{margin-top:10px}@media(max-width:700px){.dateCats button.allChip{margin-left:0}.dateWhen{min-width:0}}.summaryExpand{padding:10px 10px 16px;background:#f7faf8;border-top:1px dashed #d4e2da}.summaryChips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.summaryChips button{background:#fff;border:1px solid #dfe7e2;border-radius:999px;padding:5px 12px;font-size:11px;cursor:pointer;color:#123a26}.summaryChips button.active{background:#2f7d54;border-color:#2f7d54;color:#fff;font-weight:700}.summaryChips button.openFolder{margin-left:auto;display:flex;align-items:center;gap:5px}.summaryChips button.openFolder svg{width:14px;height:14px}.summaryGallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}.summaryGallery button{border:0;padding:0;background:none;cursor:pointer;border-radius:8px;overflow:hidden;aspect-ratio:1}.summaryGallery img{width:100%;height:100%;object-fit:cover;display:block;border-radius:8px}@media(max-width:700px){.summaryGallery{grid-template-columns:repeat(auto-fill,minmax(74px,1fr))}}.usageBlock{margin-top:4px}.usageHeadline strong{font-size:26px;display:block;line-height:1.15}.usageHeadline span{font-size:11px;color:#6b7b72}.usageMeter{height:8px;background:#eef2f0;border-radius:999px;overflow:hidden;margin:10px 0 14px}.usageMeter span{display:block;height:100%;border-radius:999px;background:#2f7d54}.usageMeter span.good{background:#d9a318}.usageMeter span.weak{background:#c14a4a}.usageGrid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:12px 0}.measuredGrid{border-top:1px solid #e8eeea;padding-top:12px}.usageStat{background:#f7faf8;border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:1px}.usageStat span{font-size:9px;text-transform:uppercase;letter-spacing:.07em;color:#6b7b72;font-weight:700}.usageStat b{font-size:19px}.usageStat em{font-style:normal;font-size:10px;color:#8a9a91}@media(max-width:760px){.usageGrid{grid-template-columns:repeat(2,1fr)}}.panelKicker{display:block;font-size:15px;font-weight:800;color:#123a26;letter-spacing:-.01em;margin-bottom:4px}.categoryMatrix .sectionHead{align-items:flex-start;gap:12px;flex-wrap:wrap}.exportPng{align-self:center;white-space:nowrap}.rankBar{height:22px}.rankSeg{display:flex;align-items:center;justify-content:center;color:#fff;font-size:10px;font-weight:700;overflow:hidden;min-width:0}.rankFilter{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:14px 0 6px}.rankFilter label{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#6b7b72;font-weight:700}.rankFilter select{max-width:200px}.rankLegend{display:flex;gap:12px;flex-wrap:wrap;margin-left:auto;font-size:11px;color:#6b7b72}.rankLegend span{display:flex;align-items:center;gap:5px}.rankLegend i{width:10px;height:10px;border-radius:3px;display:inline-block}.rankList{margin-top:6px}.rankRow{display:grid;grid-template-columns:34px 1.5fr 2.4fr .7fr .8fr;gap:12px;align-items:center;padding:10px 4px;border-top:1px solid #e8eeea}.rankNo{font-size:15px;font-weight:700;color:#9aa5a0;text-align:center}.rankRow:nth-child(1) .rankNo,.rankRow:nth-child(2) .rankNo,.rankRow:nth-child(3) .rankNo{color:#c14a4a}.rankName strong{display:block;font-size:12px}.rankName small{font-size:10px;color:#8a9a91}.rankBar{background:#f1f4f2;border-radius:999px;height:16px;overflow:hidden}.rankTrack{display:flex;height:100%;border-radius:999px;overflow:hidden;min-width:6px}.rankSeg{display:block;height:100%}.rankCount{text-align:right;display:flex;flex-direction:column}.rankCount b{font-size:15px}.rankCount small{font-size:10px;color:#8a9a91}.trendSummary{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:14px 0 20px}.trendStat{background:#f7faf8;border-radius:10px;padding:12px 14px;display:flex;flex-direction:column;gap:2px}.trendStat span{font-size:10px;text-transform:uppercase;letter-spacing:.07em;color:#6b7b72;font-weight:700}.trendStat b{font-size:22px}.trendStat em{font-style:normal;font-size:11px}.delta.up{color:#c14a4a}.delta.down{color:#2f7d54}.delta.flat{color:#8a9a91}.trendChart{display:flex;align-items:flex-end;gap:6px;height:170px;padding:6px 0 0;overflow-x:auto}.trendCol{flex:1;min-width:26px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}.trendValue{font-size:10px;color:#6b7b72;margin-bottom:3px}.trendBar{width:100%;max-width:34px;border-radius:5px 5px 0 0;background:#2f7d54;display:block}.trendBar.excellent{background:#2f7d54}.trendBar.good{background:#d9a318}.trendBar.weak{background:#c14a4a}.trendBar.none{background:#c3ccc7}.trendDay{font-size:9px;color:#8a9a91;margin-top:5px;white-space:nowrap}.trendTable{min-width:660px;margin-top:6px}.trendRow{display:grid;grid-template-columns:1.6fr .8fr .8fr 1fr .8fr;gap:10px;align-items:center;padding:10px 4px;border-top:1px solid #e8eeea;font-size:12px}.trendRow.header{border-top:0;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#6b7b72;font-weight:700}.trendRow small{display:block;color:#8a9a91;font-size:10px}@media(max-width:760px){.trendSummary{grid-template-columns:1fr}.rankRow{grid-template-columns:28px 1.4fr 1.6fr .7fr}.rankRow>.matrixCell{display:none}}.matrixTable{min-width:940px;margin-top:10px}.matrixRow{display:grid;grid-template-columns:1.6fr repeat(5,.62fr) .7fr 1.1fr;gap:8px;align-items:stretch;padding:8px 6px;border-top:1px solid #e8eeea}.matrixRow.header{border-top:0;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#6b7b72;font-weight:700;align-items:end}.matrixRow>span{display:flex;flex-direction:column;justify-content:center;font-size:12px}.matrixRow small{color:#8a9a91;font-size:10px;margin-top:2px}.matrixCell{align-items:center;text-align:center;border-radius:8px;padding:8px 4px}.matrixCell b{font-size:14px;font-weight:700}.matrixCell.excellent{background:#e3f3e9;color:#14532d}.matrixCell.excellent small{color:#2f7d54}.matrixCell.good{background:#fdf3d9;color:#7a5a06}.matrixCell.good small{color:#96731c}.matrixCell.weak{background:#fcebeb;color:#8f1d1d}.matrixCell.weak small{color:#b34a4a}.matrixCell.none{background:#f4f6f5;color:#9aa5a0}.matrixWeak{padding-left:4px}.matrixCharts{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:22px}.chartBlock h3{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#6b7b72;margin:0 0 12px}.barRow{display:grid;grid-template-columns:78px 1fr 62px;gap:10px;align-items:center;margin-bottom:10px}.barLabel{font-size:12px;font-weight:600}.barTrack{background:#eef2f0;border-radius:999px;height:14px;overflow:hidden}.barFill{display:block;height:100%;border-radius:999px;background:#2f7d54;transition:width .3s}.barFill.excellent{background:#2f7d54}.barFill.good{background:#d9a318}.barFill.weak{background:#c14a4a}.barFill.volume{background:#3f6f9c}.barValue{font-size:12px;font-weight:700;text-align:right;display:flex;flex-direction:column}.barValue small{font-weight:400;color:#8a9a91;font-size:10px}.hotspotRow{display:grid;grid-template-columns:10px 1fr auto;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #eef2f0}.hotspotDot{width:10px;height:10px;border-radius:50%}.hotspotDot.excellent{background:#2f7d54}.hotspotDot.good{background:#d9a318}.hotspotDot.weak{background:#c14a4a}.hotspotDot.none{background:#c3ccc7}.hotspotRow strong{font-size:12px;display:block}.hotspotRow small{font-size:10px;color:#8a9a91}.hotspotScore{font-size:13px;font-weight:700}.hotspotScore.excellent{color:#2f7d54}.hotspotScore.good{color:#96731c}.hotspotScore.weak{color:#c14a4a}@media(max-width:900px){.matrixCharts{grid-template-columns:1fr}}.mergedRemark{display:block}.mergedRemark+.mergedRemark{margin-top:4px;padding-top:4px;border-top:1px dotted #dfe7e2}.footprintTable{margin-top:8px}.footprintRow{display:grid;grid-template-columns:1.1fr .5fr .5fr 2.2fr;gap:12px;align-items:start;padding:12px 8px;border-top:1px solid #e8eeea;font-size:12px}.footprintRow.header{border-top:0;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#6b7b72;font-weight:700}.footprintRemarks{display:flex;flex-wrap:wrap;gap:6px}.footprintRemarks em{font-style:normal;background:#f1f5f2;border-radius:999px;padding:3px 9px;font-size:11px}.footprintRemarks em.muted{background:none;color:#8a9a91;padding:3px 0}.findingsTable td small{display:block;color:#8a9a91;font-size:10px;margin-top:2px}@media(max-width:760px){.footprintRow{grid-template-columns:1fr .4fr .4fr;}.footprintRemarks{grid-column:1/-1}}.substandardKpiRow.header{border:0;color:#748179;text-transform:uppercase;letter-spacing:.55px;font-size:8px;font-weight:850}.substandardKpiRow>span:first-child,.substandardKpiRow>span:nth-child(6){display:flex;flex-direction:column;gap:3px}.substandardKpiRow small{font-size:8px;color:var(--muted)}.evaluation{display:inline-flex;border-radius:20px;padding:5px 8px;background:#fff0d8;color:#92500e;font-size:7px;font-style:normal;font-weight:900;letter-spacing:.35px;white-space:nowrap}.evaluation.excellent{background:#dff2e6;color:#216a45}.evaluation.good{background:#fff2c8;color:#7a5d08}.evaluation.no-data{background:#edf1ef;color:#707c76}.substandardTable{min-width:1080px}.substandardTable th:nth-child(1){width:160px}.substandardTable th:nth-child(2){width:180px}.substandardTable th:nth-child(3){min-width:310px}.substandardTable th:nth-child(4){min-width:220px}.substandardTable th:nth-child(5){width:120px}.substandardTable th:nth-child(6){width:100px}.substandardTablePanel{padding:7px 18px}.substandardCards{display:none}.storeFolderGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-bottom:20px}.storeFolder{overflow:hidden;padding:0;border:1px solid var(--line);border-radius:15px;background:white;color:inherit;text-align:left;cursor:pointer;box-shadow:0 5px 18px #173c2908}.storeFolder>img,.folderCover{display:block;width:100%;height:145px;object-fit:cover;background:linear-gradient(145deg,#e4f1e9,#f8edc8)}.folderCover{display:grid;place-items:center;color:#26714f}.folderCover svg{width:58px;height:58px}.folderBody{display:grid;grid-template-columns:auto 1fr auto;gap:11px;align-items:center;padding:15px}.folderBody>svg{width:18px;color:#809087}.folderIcon{width:38px;height:34px;border-radius:9px;background:#e8f3ed;color:#246b4b;display:grid;place-items:center}.folderIcon svg{width:21px}.folderBody h2{font-size:15px;margin:3px 0}.folderBody p{margin:0;color:var(--muted);font-size:9px}.folderStats{border-top:1px solid #e8eeea;padding:10px 15px;display:flex;gap:8px;align-items:center;font-size:9px;color:var(--muted)}.folderStats span{padding:4px 7px;border-radius:20px;background:#f0f4f2}.folderStats strong{margin-left:auto;color:#246b4b}.folderBack{margin-bottom:9px}.substandardThumb,.substandardCardMedia{position:relative;width:max-content}.substandardThumb b,.substandardCardMedia b{position:absolute;right:-6px;top:-6px;min-width:22px;height:22px;border-radius:20px;background:#123c2d;color:white;display:grid;place-items:center;padding:0 6px;font-size:9px;box-shadow:0 2px 6px #0003}.substandardCardPicture{display:block;width:100%;height:180px;object-fit:cover;border-radius:10px;background:#edf2ef}.substandardCardMedia{width:100%}.substandardCardMedia b{right:8px;top:8px;height:25px}.substandardTimestamp{display:flex;align-items:center;gap:7px;color:var(--muted);font-size:10px}.substandardTimestamp svg{width:17px}.substandardEvidence{display:flex;justify-content:center;background:#eef3f0;border-radius:12px;padding:10px}.substandardEvidence img{display:block;max-width:100%;max-height:620px;object-fit:contain;border-radius:9px}.substandardDetail .photosPanel{margin-top:0}@media(max-width:1050px){.storeFolderGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:760px){.substandardStats{grid-template-columns:repeat(2,1fr)}.storeFolderGrid{grid-template-columns:1fr}.storeFolder>img,.folderCover{height:170px}.substandardPage>.fab{display:grid;bottom:84px}.substandardTablePanel{display:none}.substandardCards{display:grid;gap:10px}.substandardCards>button{width:100%;display:grid;gap:10px;text-align:left;color:inherit}.substandardCards>button>div{display:flex;align-items:start;justify-content:space-between;gap:10px}.substandardCards>button>strong{font-size:13px;line-height:1.45}.substandardCards>button>small{color:var(--muted)}.substandardCards time{font-size:9px;color:#78867f}.substandardKpi{padding:15px}.substandardDetail .detailHead{display:grid!important}.substandardTimestamp{margin-top:8px}}
`;

const SQL = String.raw`-- Store Notes Ver.3.0 Supabase setup (run once in SQL Editor)
create extension if not exists pgcrypto;
create type public.app_role as enum ('regional_manager','area_manager','store_manager');
create type public.finding_priority as enum ('LOW','MEDIUM','HIGH','CRITICAL');
create type public.finding_status as enum ('OPEN','IN_PROGRESS','FOR_VERIFICATION','CLOSED');
create type public.photo_kind as enum ('BEFORE','PROGRESS','AFTER');

create table public.profiles(id uuid primary key references auth.users(id) on delete cascade,full_name text not null,email text not null,role app_role not null default 'store_manager',avatar_url text,is_active boolean not null default true,created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table public.stores(id uuid primary key default gen_random_uuid(),store_code text not null unique,store_name text not null,area text,district text,is_active boolean not null default true,created_at timestamptz not null default now());
create table public.user_store_access(id uuid primary key default gen_random_uuid(),user_id uuid not null references public.profiles(id) on delete cascade,store_id uuid not null references public.stores(id) on delete cascade,created_at timestamptz not null default now(),unique(user_id,store_id));
create table public.categories(id uuid primary key default gen_random_uuid(),name text not null unique,description text,is_active boolean not null default true,sort_order int not null default 0,created_at timestamptz not null default now());
create sequence public.finding_number_seq;
create table public.findings(id uuid primary key default gen_random_uuid(),finding_no text not null unique default ('SN-'||extract(year from now())::int||'-'||lpad(nextval('public.finding_number_seq')::text,6,'0')),store_id uuid not null references public.stores(id),created_by uuid not null references public.profiles(id),title text not null check(length(title) between 1 and 120),description text not null,category_id uuid references public.categories(id),priority finding_priority not null default 'MEDIUM',status finding_status not null default 'OPEN',assigned_to uuid references public.profiles(id),due_date date,date_observed date not null default current_date,closed_at timestamptz,closed_by uuid references public.profiles(id),verified_at timestamptz,verified_by uuid references public.profiles(id),is_archived boolean not null default false,archived_at timestamptz,archived_by uuid references public.profiles(id),created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table public.finding_photos(id uuid primary key default gen_random_uuid(),finding_id uuid not null references public.findings(id) on delete cascade,uploaded_by uuid not null references public.profiles(id),storage_path text not null unique,photo_type photo_kind not null,caption text,file_size bigint check(file_size>=0),created_at timestamptz not null default now());
create table public.finding_comments(id uuid primary key default gen_random_uuid(),finding_id uuid not null references public.findings(id) on delete cascade,user_id uuid not null references public.profiles(id),comment text not null check(length(comment) between 1 and 4000),created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create table public.finding_activity(id uuid primary key default gen_random_uuid(),finding_id uuid not null references public.findings(id) on delete cascade,user_id uuid references public.profiles(id),activity_type text not null,old_value text,new_value text,description text,created_at timestamptz not null default now());

create index findings_store_idx on public.findings(store_id); create index findings_status_idx on public.findings(status); create index findings_priority_idx on public.findings(priority); create index findings_category_idx on public.findings(category_id); create index findings_created_idx on public.findings(created_at desc); create index findings_due_idx on public.findings(due_date); create index findings_assigned_idx on public.findings(assigned_to); create index findings_creator_idx on public.findings(created_by); create index findings_store_status_idx on public.findings(store_id,status,created_at desc); create index photos_finding_idx on public.finding_photos(finding_id); create index comments_finding_idx on public.finding_comments(finding_id,created_at);

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$begin new.updated_at=now();return new;end$$;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at(); create trigger findings_touch before update on public.findings for each row execute function public.touch_updated_at(); create trigger comments_touch before update on public.finding_comments for each row execute function public.touch_updated_at();
create or replace function public.my_role() returns app_role language sql stable security definer set search_path=public as $$select role from profiles where id=auth.uid() and is_active$$;
create or replace function public.can_access_store(s uuid) returns boolean language sql stable security definer set search_path=public as $$select exists(select 1 from profiles p where p.id=auth.uid() and p.is_active and (p.role='regional_manager' or exists(select 1 from user_store_access a where a.user_id=p.id and a.store_id=s)))$$;
create or replace function public.protect_finding_update() returns trigger language plpgsql security definer set search_path=public as $$begin
 if public.my_role()='store_manager' then
  if new.store_id<>old.store_id or new.created_by<>old.created_by or new.priority<>old.priority or new.category_id is distinct from old.category_id or new.assigned_to is distinct from old.assigned_to or new.due_date is distinct from old.due_date or new.is_archived<>old.is_archived then raise exception 'Store Managers cannot change protected finding fields'; end if;
  if new.status='CLOSED' or not ((old.status='OPEN' and new.status in ('OPEN','IN_PROGRESS')) or (old.status='IN_PROGRESS' and new.status in ('IN_PROGRESS','FOR_VERIFICATION')) or old.status=new.status) then raise exception 'Status transition not permitted'; end if;
 end if;
 if new.status='CLOSED' and public.my_role() not in ('regional_manager','area_manager') then raise exception 'Only Area or Regional Managers can close'; end if;
 if new.is_archived and public.my_role()<>'regional_manager' then raise exception 'Only Regional Managers can archive'; end if; return new;end$$;
create trigger finding_update_guard before update on public.findings for each row execute function public.protect_finding_update();
create or replace function public.log_finding_activity() returns trigger language plpgsql security definer set search_path=public as $$begin
 if tg_op='INSERT' then insert into finding_activity(finding_id,user_id,activity_type,description) values(new.id,auth.uid(),'FINDING_CREATED','Finding created');return new;end if;
 if new.status<>old.status then insert into finding_activity(finding_id,user_id,activity_type,old_value,new_value,description) values(new.id,auth.uid(),case when new.status='CLOSED' then 'CLOSED' when old.status='CLOSED' then 'REOPENED' else 'STATUS_CHANGED' end,old.status::text,new.status::text,'Status changed from '||old.status||' to '||new.status);end if; return new;end$$;
create trigger finding_activity_log after insert or update on public.findings for each row execute function public.log_finding_activity();
create or replace function public.log_comment() returns trigger language plpgsql security definer set search_path=public as $$begin insert into finding_activity(finding_id,user_id,activity_type,description) values(new.finding_id,new.user_id,'COMMENT_ADDED',new.comment);return new;end$$;
create trigger comment_activity after insert on public.finding_comments for each row execute function public.log_comment();

alter table public.profiles enable row level security; alter table public.stores enable row level security; alter table public.user_store_access enable row level security; alter table public.categories enable row level security; alter table public.findings enable row level security; alter table public.finding_photos enable row level security; alter table public.finding_comments enable row level security; alter table public.finding_activity enable row level security;
create policy profiles_read on public.profiles for select to authenticated using (id=auth.uid() or public.my_role() in ('regional_manager','area_manager'));
create policy profiles_admin on public.profiles for update to authenticated using(public.my_role()='regional_manager') with check(public.my_role()='regional_manager');
create policy stores_read on public.stores for select to authenticated using(public.can_access_store(id)); create policy stores_admin on public.stores for all to authenticated using(public.my_role()='regional_manager') with check(public.my_role()='regional_manager');
create policy access_read on public.user_store_access for select to authenticated using(user_id=auth.uid() or public.my_role()='regional_manager'); create policy access_admin on public.user_store_access for all to authenticated using(public.my_role()='regional_manager') with check(public.my_role()='regional_manager');
create policy categories_read on public.categories for select to authenticated using(true); create policy categories_admin on public.categories for all to authenticated using(public.my_role()='regional_manager') with check(public.my_role()='regional_manager');
create policy findings_read on public.findings for select to authenticated using(public.can_access_store(store_id)); create policy findings_insert on public.findings for insert to authenticated with check(created_by=auth.uid() and public.can_access_store(store_id)); create policy findings_update on public.findings for update to authenticated using(public.can_access_store(store_id)) with check(public.can_access_store(store_id));
create policy photos_read on public.finding_photos for select to authenticated using(exists(select 1 from findings f where f.id=finding_id and public.can_access_store(f.store_id))); create policy photos_insert on public.finding_photos for insert to authenticated with check(uploaded_by=auth.uid() and exists(select 1 from findings f where f.id=finding_id and public.can_access_store(f.store_id)));
create policy comments_read on public.finding_comments for select to authenticated using(exists(select 1 from findings f where f.id=finding_id and public.can_access_store(f.store_id))); create policy comments_insert on public.finding_comments for insert to authenticated with check(user_id=auth.uid() and exists(select 1 from findings f where f.id=finding_id and public.can_access_store(f.store_id)));
create policy activity_read on public.finding_activity for select to authenticated using(exists(select 1 from findings f where f.id=finding_id and public.can_access_store(f.store_id)));

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('store-findings','store-findings',false,2097152,array['image/jpeg','image/webp','image/png']) on conflict(id) do update set public=false,file_size_limit=2097152;
create policy storage_read on storage.objects for select to authenticated using(bucket_id='store-findings' and public.can_access_store((storage.foldername(name))[1]::uuid)); create policy storage_insert on storage.objects for insert to authenticated with check(bucket_id='store-findings' and public.can_access_store((storage.foldername(name))[1]::uuid));

insert into public.categories(name,sort_order) select x,row_number() over() from unnest(array['Store Standard','Fresh','Merchandising','Signages','Price Tags','Housekeeping','Equipment','Facilities','Safety','Inventory','Customer Service','Manpower','Promotions','Others']) x on conflict(name) do nothing;
insert into public.stores(store_code,store_name,area,district) values ('MON','Monumento','North Metro','District 1'),('MAY','Maypajo','North Metro','District 1'),('BBA','Bagong Barrio','North Metro','District 1'),('NAV','Navotas','North Metro','District 1'),('MAL','Malabon','North Metro','District 1'),('DEP','Deparo','North Caloocan','District 2'),('ZAB','Zabarte','North Caloocan','District 2'),('BSI','Bagong Silang','North Caloocan','District 2'),('CAM','Camarin','North Caloocan','District 2'),('PDB','Paso de Blas','North Caloocan','District 2') on conflict(store_code) do nothing;

-- After creating the first Auth user in Supabase, replace values and run:
-- insert into public.profiles(id,full_name,email,role) values('AUTH-USER-UUID','Your Name','you@company.com','regional_manager');
-- Regional Managers require no user_store_access rows. Assign Area/Store Managers explicitly.
`;

const README = `# Store Notes Ver.3.0 — setup and deployment\n\nStore Notes Ver.3.0 is a mobile-first React PWA that talks directly to Supabase. No server or service-role key is used in the browser.\n\n## 1. Supabase\n1. Create a free project at supabase.com and wait for it to finish.\n2. Open SQL Editor, download /setup.sql from the running app (or run npm run setup:sql), paste it, and click Run. This creates tables, indexes, triggers, strict RLS, private photo storage, categories, and sample stores.\n3. In Authentication > Providers, keep Email enabled. In Authentication > Users, create your first user.\n4. Copy that user's UUID. In SQL Editor run the final commented profiles insert from setup.sql, replacing UUID/name/email. Use regional_manager for the first account.\n5. In Project Settings > API, copy Project URL and the publishable/anon key. Never use the service_role key.\n\n## 2. Local configuration\nSet VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your shell or hosting dashboard. Then run npm install and npm run dev. Without these values the app shows a configuration-required screen and does not load sample users.\n\n## 3. Users and store access\nCreate Auth users in the Supabase dashboard or a separately trusted admin process. Insert a matching profiles row. Assign Area and Store Managers by inserting user_store_access rows. Regional Managers automatically access every store. Browser-side account creation is intentionally omitted because it would require privileged credentials.\n\n## 4. Add the remaining 21 stores\nInsert rows into public.stores with a unique store_code, store_name, area, and district. The sample INSERT near the end of setup.sql is an easy template.\n\n## 5. Production build\nRun npm run build. The static site is written to dist/. Deploy that folder to Vercel, Netlify, GitHub Pages, or another static host. Configure both VITE_ variables before the build. No Node server is needed in production.\n\nNetlify: build command npm run build; publish directory dist. Vercel: framework preset Other; build command npm run build; output directory dist.\n\n## 6. Android installation\nOpen the deployed HTTPS URL in Chrome, sign in, open the browser menu, and choose Install app. The service worker caches the app shell; typed finding drafts are preserved locally when offline. Submissions require connectivity and can be retried.\n\n## Security notes\nRLS is the authorization boundary, not frontend filtering. Store Manager status transitions and protected fields are guarded by a database trigger. The photo bucket is private and limited to authenticated store access. Activity history has no user insert/update/delete policy and is written only by security-definer triggers.\n`;

const ACCOUNT_ROWS=[
['105','Valenzuela Store','store_manager','105'],['138','Paso De Blas Store','store_manager','138'],['233','Malinta Store','store_manager','233'],['297','Karuhatan Jr. Store','store_manager','297'],['330','Malanday Jr. Store','store_manager','330'],['608','Viente Reales M Store','store_manager','608'],['641','Gen. T. Deleon Store','store_manager','641'],['122','Monumento Store','store_manager','122'],['145','Maypajo Store','store_manager','145'],['284','Bagong Barrio Store','store_manager','284'],['405','Libis Espina MM Store','store_manager','405'],['419','Biglang Awa Store','store_manager','419'],['431','3rd Avenue Store','store_manager','431'],['453','Langaray Store','store_manager','453'],['634','999 Caloocan Store','store_manager','634'],['821','Caloocan Store','store_manager','821'],['125','Zabarte Store','store_manager','125'],['293','Quirino Hi-Way J Store','store_manager','293'],['310','Bagong Silang Store','store_manager','310'],['318','Deparo Store','store_manager','318'],['481','Cadena De Amo Store','store_manager','481'],['612','Langit Road Store','store_manager','612'],['628','Camarin Store','store_manager','628'],['630','Champaca Store','store_manager','630'],['341','Navotas Store','store_manager','341'],['436','Malabon Letre Store','store_manager','436'],['479','Pampanano MM Store','store_manager','479'],['763','Bagumbong Store','store_manager','763'],['785','Punturin Store','store_manager','785'],['867','Congressional Store','store_manager','867'],['798','Gen.Luna Store','store_manager','798'],
['AM-SARAHG','Sarah G','area_manager','105|138|233|297|330|608|641|785'],['AM-DAVIDY','David Y','area_manager','122|145|284|405|419|431|634|821'],['AM-JANETHJ','Janeth J','area_manager','453|341|436|479|798'],['AM-SHEILAV','Sheila V','area_manager','125|318|481|628|763|867'],['AM-ODETHD','Odeth D','area_manager','293|310|612|630']
];
const USERS_TEMPLATE='login_id,full_name,role,store_ids,password\n'+ACCOUNT_ROWS.map(r=>r.map((v,i)=>'"'+String(v)+(i===4?'':'')+'"').join(',')+',""').join('\n')+'\n';
const STORE_ROWS=[['105','Valenzuela','Valenzuela','Sarah G','Organic'],['138','Paso De Blas','Valenzuela','Sarah G','Organic'],['233','Malinta','Valenzuela','Sarah G','Organic'],['297','Karuhatan Jr.','Valenzuela','Sarah G','Organic'],['330','Malanday Jr.','Valenzuela','Sarah G','Organic'],['608','Viente Reales M','Valenzuela','Sarah G','Organic'],['641','Gen. T. Deleon','Valenzuela','Sarah G','Organic'],['122','Monumento','South Caloocan','David Y','Organic'],['145','Maypajo','South Caloocan','David Y','Organic'],['284','Bagong Barrio','South Caloocan','David Y','Organic'],['405','Libis Espina MM','South Caloocan','David Y','Organic'],['419','Biglang Awa','South Caloocan','David Y','Organic'],['431','3rd Avenue','South Caloocan','David Y','Organic'],['453','Langaray','MalNav','Janeth J','Organic'],['634','999 Caloocan','South Caloocan','David Y','Organic'],['821','Caloocan','South Caloocan','David Y','Organic'],['125','Zabarte','North Caloocan 1','Sheila V','Organic'],['293','Quirino Hi-Way J','North Caloocan 2','Odeth D','Organic'],['310','Bagong Silang','North Caloocan 2','Odeth D','Organic'],['318','Deparo','North Caloocan 1','Sheila V','Organic'],['481','Cadena De Amo','North Caloocan 1','Sheila V','Organic'],['612','Langit Road','North Caloocan 2','Odeth D','Organic'],['628','Camarin','North Caloocan 1','Sheila V','Organic'],['630','Champaca','North Caloocan 2','Odeth D','Organic'],['341','Navotas','MalNav','Janeth J','Organic'],['436','Malabon Letre','MalNav','Janeth J','Organic'],['479','Pampanano MM','MalNav','Janeth J','Organic'],['763','Bagumbong','North Caloocan 1','Sheila V','Organic'],['785','Punturin','Valenzuela','Sarah G','New'],['867','Congressional','North Caloocan 1','Sheila V','New'],['798','Gen.Luna','MalNav','Janeth J','New']];
const valuesSql=STORE_ROWS.map(r=>'('+r.map(v=>"'"+v.replaceAll("'","''")+"'").join(',')+')').join(',\n');
const STORE_SQL=`-- Store Notes Ver.3.0: synchronize the 31-store master list\ncreate temporary table store_notes_import(store_code text,store_name text,area text,area_manager text,remarks text) on commit drop;\ninsert into store_notes_import values\n${valuesSql};\nupdate public.stores s set store_code=i.store_code,area=i.area,district=i.area,is_active=true from store_notes_import i where lower(s.store_name)=lower(i.store_name);\ninsert into public.stores(store_code,store_name,area,district,is_active) select i.store_code,i.store_name,i.area,i.area,true from store_notes_import i where not exists(select 1 from public.stores s where lower(s.store_name)=lower(i.store_name));\nupdate public.stores set is_active=false where store_code not in(select store_code from store_notes_import);\n`;
const WORKFLOW_SQL=`-- Store Notes Ver.3.0 role workflow security update
alter table public.stores add column if not exists notes_entry_enabled boolean not null default false;

create or replace function public.can_view_profile(target_user uuid) returns boolean language sql stable security definer set search_path=public as $$select exists(
 select 1 from profiles p where p.id=target_user and p.role='area_manager' and p.is_active and exists(
  select 1 from user_store_access mine join user_store_access theirs on theirs.store_id=mine.store_id
  where mine.user_id=auth.uid() and theirs.user_id=target_user
 )
)$$;
drop policy if exists profiles_read on public.profiles;
create policy profiles_read on public.profiles for select to authenticated using(id=auth.uid() or public.my_role() in ('regional_manager','area_manager') or public.can_view_profile(id));

create or replace function public.is_area_manager(target_user uuid) returns boolean language sql stable security definer set search_path=public as $$select exists(select 1 from profiles p where p.id=target_user and p.role='area_manager' and p.is_active)$$;
drop policy if exists access_read on public.user_store_access;
create policy access_read on public.user_store_access for select to authenticated using(user_id=auth.uid() or public.my_role()='regional_manager' or (public.my_role()='store_manager' and public.is_area_manager(user_id) and public.can_access_store(store_id)));

drop policy if exists findings_insert on public.findings;
create policy findings_insert on public.findings for insert to authenticated with check(
 created_by=auth.uid() and public.can_access_store(store_id) and (
  public.my_role()='regional_manager' or
  (public.my_role()='store_manager' and exists(select 1 from public.stores s where s.id=store_id and s.notes_entry_enabled))
 )
);
drop policy if exists findings_delete on public.findings;
create policy findings_delete on public.findings for delete to authenticated using(public.my_role()='regional_manager');
drop policy if exists storage_delete on storage.objects;
create policy storage_delete on storage.objects for delete to authenticated using(bucket_id='store-findings' and public.my_role()='regional_manager');

create or replace function public.validate_area_manager_assignment() returns trigger language plpgsql security definer set search_path=public as $$begin
 if new.assigned_to is null or not exists(select 1 from profiles p join user_store_access a on a.user_id=p.id where p.id=new.assigned_to and p.role='area_manager' and p.is_active and a.store_id=new.store_id) then raise exception 'Finding must be assigned to the Area Manager responsible for the selected store'; end if;
 return new;
end$$;
drop trigger if exists finding_area_manager_assignment on public.findings;
create trigger finding_area_manager_assignment before insert or update of store_id,assigned_to on public.findings for each row execute function public.validate_area_manager_assignment();

create or replace function public.protect_finding_insert() returns trigger language plpgsql security definer set search_path=public as $$
declare r app_role:=public.my_role();
begin
 if r='area_manager' then raise exception 'Area Managers cannot create findings'; end if;
 if r='store_manager' and (new.status<>'OPEN' or not exists(select 1 from stores s where s.id=new.store_id and s.notes_entry_enabled)) then raise exception 'Note entry is not activated for this store'; end if;
 return new;
end$$;
drop trigger if exists finding_insert_guard on public.findings;
create trigger finding_insert_guard before insert on public.findings for each row execute function public.protect_finding_insert();

create or replace function public.protect_finding_update() returns trigger language plpgsql security definer set search_path=public as $$
declare r app_role:=public.my_role();
begin
 if r in ('store_manager','area_manager') and (to_jsonb(new)-array['status','updated_at']) is distinct from (to_jsonb(old)-array['status','updated_at']) then raise exception 'Only workflow status may be changed for this role'; end if;
 if r='area_manager' and new.status<>old.status and not (old.status='OPEN' and new.status='IN_PROGRESS') then raise exception 'Area Manager may only acknowledge an open finding'; end if;
 if r='store_manager' and new.status<>old.status then
  if not (old.status='IN_PROGRESS' and new.status='FOR_VERIFICATION') then raise exception 'Store Manager may only submit acknowledged work for validation'; end if;
  if not exists(select 1 from finding_photos p where p.finding_id=old.id and p.photo_type='AFTER') then raise exception 'A confirmation photo is required before validation'; end if;
 end if;
 if new.status='CLOSED' and r<>'regional_manager' then raise exception 'Only Regional Manager may validate and mark Done'; end if;
 if new.is_archived and r<>'regional_manager' then raise exception 'Only Regional Manager may archive'; end if;
 return new;
end$$;

create or replace function public.log_photo_activity() returns trigger language plpgsql security definer set search_path=public as $$begin insert into finding_activity(finding_id,user_id,activity_type,description) values(new.finding_id,new.uploaded_by,'PHOTO_ADDED',case when new.photo_type='AFTER' then 'Confirmation photo uploaded' else initcap(lower(new.photo_type::text))||' photo uploaded' end);return new;end$$;
drop trigger if exists photo_activity on public.finding_photos;
create trigger photo_activity after insert on public.finding_photos for each row execute function public.log_photo_activity();
`;
const NOTIFICATION_SQL=`-- Enable authorized realtime notifications for new findings
do $$begin
 if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='findings') then alter publication supabase_realtime add table public.findings; end if;
end$$;
`;
const SUBSTANDARD_SQL=`-- Store Notes Ver.3.0: separate Substandard Findings module
create table if not exists public.substandard_findings(
 id uuid primary key default gen_random_uuid(),
 store_id uuid not null references public.stores(id),
 created_by uuid not null references public.profiles(id),
 category text not null default 'OTHER' check(category in ('BUFFER','AISLE','DISPLAY','SHELF_TAG','OTHER')),
 remark text not null check(length(remark) between 1 and 2000),
 officers_on_duty text not null check(length(officers_on_duty) between 1 and 500),
 status text not null default 'OPEN' check(status in ('OPEN','DONE')),
 resolved_at timestamptz,
 resolved_by uuid references public.profiles(id),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.substandard_findings add column if not exists category text;
update public.substandard_findings
set category=case
 when regexp_replace(lower(remark),'[^a-z0-9]+','','g') like any(array['%noshelftag%','%nosheltag%','%noselftag%']) then 'SHELF_TAG'
 when regexp_replace(lower(remark),'[^a-z0-9]+','','g') like any(array['%limiteddisplayonshel%','%limiteddisplayshel%']) then 'DISPLAY'
 else 'OTHER'
end
where category is null;
alter table public.substandard_findings alter column category set default 'OTHER';
alter table public.substandard_findings alter column category set not null;
alter table public.substandard_findings drop constraint if exists substandard_findings_category_check;
alter table public.substandard_findings add constraint substandard_findings_category_check check(category in ('BUFFER','AISLE','DISPLAY','SHELF_TAG','OTHER'));
create table if not exists public.substandard_photos(
 id uuid primary key default gen_random_uuid(),
 substandard_id uuid not null references public.substandard_findings(id) on delete cascade,
 uploaded_by uuid not null references public.profiles(id),
 storage_path text not null unique,
 file_size bigint check(file_size>=0),
 created_at timestamptz not null default now()
);
create table if not exists public.substandard_comments(
 id uuid primary key default gen_random_uuid(),
 substandard_id uuid not null references public.substandard_findings(id) on delete cascade,
 user_id uuid not null references public.profiles(id),
 comment text not null check(length(comment) between 1 and 4000),
 created_at timestamptz not null default now()
);
create index if not exists substandard_store_idx on public.substandard_findings(store_id,created_at desc);
create index if not exists substandard_category_idx on public.substandard_findings(store_id,category,created_at desc);
create index if not exists substandard_status_idx on public.substandard_findings(status,created_at desc);
create index if not exists substandard_photo_parent_idx on public.substandard_photos(substandard_id);
create index if not exists substandard_comment_parent_idx on public.substandard_comments(substandard_id,created_at);
drop trigger if exists substandard_touch on public.substandard_findings;
create trigger substandard_touch before update on public.substandard_findings for each row execute function public.touch_updated_at();
create or replace function public.protect_substandard_update() returns trigger language plpgsql security definer set search_path=public as $$begin
 if public.my_role()='area_manager' then raise exception 'Area Managers cannot change substandard records'; end if;
 if public.my_role()='store_manager' then
  if new.store_id<>old.store_id or new.created_by<>old.created_by or new.category<>old.category or new.remark<>old.remark or new.officers_on_duty<>old.officers_on_duty or new.created_at<>old.created_at then raise exception 'Store Managers can only mark an accessible substandard finding Done'; end if;
  if not (old.status='OPEN' and new.status='DONE') then raise exception 'Only an Open substandard finding can be marked Done'; end if;
  if new.resolved_by is distinct from auth.uid() or new.resolved_at is null then raise exception 'Resolution identity and time are required'; end if;
 end if;
 return new;
end$$;
drop trigger if exists substandard_update_guard on public.substandard_findings;
create trigger substandard_update_guard before update on public.substandard_findings for each row execute function public.protect_substandard_update();
alter table public.substandard_findings enable row level security;
alter table public.substandard_photos enable row level security;
alter table public.substandard_comments enable row level security;
drop policy if exists substandard_read on public.substandard_findings;
drop policy if exists substandard_insert on public.substandard_findings;
drop policy if exists substandard_update on public.substandard_findings;
drop policy if exists substandard_delete on public.substandard_findings;
create policy substandard_read on public.substandard_findings for select to authenticated using(public.can_access_store(store_id));
create policy substandard_insert on public.substandard_findings for insert to authenticated with check(created_by=auth.uid() and public.my_role()='regional_manager' and public.can_access_store(store_id));
create policy substandard_update on public.substandard_findings for update to authenticated using(public.can_access_store(store_id) and public.my_role() in ('regional_manager','store_manager')) with check(public.can_access_store(store_id) and public.my_role() in ('regional_manager','store_manager'));
create policy substandard_delete on public.substandard_findings for delete to authenticated using(public.my_role()='regional_manager' and public.can_access_store(store_id));
drop policy if exists substandard_photos_read on public.substandard_photos;
drop policy if exists substandard_photos_insert on public.substandard_photos;
drop policy if exists substandard_photos_delete on public.substandard_photos;
create policy substandard_photos_read on public.substandard_photos for select to authenticated using(exists(select 1 from public.substandard_findings f where f.id=substandard_id and public.can_access_store(f.store_id)));
create policy substandard_photos_insert on public.substandard_photos for insert to authenticated with check(uploaded_by=auth.uid() and public.my_role()='regional_manager' and exists(select 1 from public.substandard_findings f where f.id=substandard_id and public.can_access_store(f.store_id)));
create policy substandard_photos_delete on public.substandard_photos for delete to authenticated using(public.my_role()='regional_manager' and exists(select 1 from public.substandard_findings f where f.id=substandard_id and public.can_access_store(f.store_id)));
drop policy if exists substandard_comments_read on public.substandard_comments;
drop policy if exists substandard_comments_insert on public.substandard_comments;
create policy substandard_comments_read on public.substandard_comments for select to authenticated using(exists(select 1 from public.substandard_findings f where f.id=substandard_id and public.can_access_store(f.store_id)));
create policy substandard_comments_insert on public.substandard_comments for insert to authenticated with check(user_id=auth.uid() and exists(select 1 from public.substandard_findings f where f.id=substandard_id and public.can_access_store(f.store_id)));
grant select,insert,update,delete on public.substandard_findings to authenticated;
grant select,insert,delete on public.substandard_photos to authenticated;
grant select,insert on public.substandard_comments to authenticated;
do $$begin
 if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='substandard_findings') then alter publication supabase_realtime add table public.substandard_findings; end if;
end$$;
-- Retention: full-size pictures are cleared 7 days after the record was created.
-- The photo row, its thumbnail, the remark and the per-category counts stay as the permanent footprint.
alter table public.substandard_photos add column if not exists purged_at timestamptz;
create index if not exists substandard_photo_purge_idx on public.substandard_photos(substandard_id,purged_at);
drop policy if exists substandard_photos_update on public.substandard_photos;
create policy substandard_photos_update on public.substandard_photos for update to authenticated using(public.my_role()='regional_manager' and exists(select 1 from public.substandard_findings f where f.id=substandard_id and public.can_access_store(f.store_id))) with check(public.my_role()='regional_manager' and exists(select 1 from public.substandard_findings f where f.id=substandard_id and public.can_access_store(f.store_id)));
grant update on public.substandard_photos to authenticated;
-- Moving a mis-filed finding to another store renames its objects, which needs UPDATE on storage.objects.
drop policy if exists storage_update on storage.objects;
create policy storage_update on storage.objects for update to authenticated using(bucket_id='store-findings' and public.my_role()='regional_manager') with check(bucket_id='store-findings' and public.my_role()='regional_manager');
-- Area Manager acknowledgement. An independent stamp: it records that the Area Manager
-- has seen the finding and blocks nothing, so the store can still fix it at any time.
alter table public.substandard_findings add column if not exists acknowledged_at timestamptz;
alter table public.substandard_findings add column if not exists acknowledged_by uuid references public.profiles(id);
create index if not exists substandard_ack_idx on public.substandard_findings(store_id,acknowledged_at);
create or replace function public.protect_substandard_update() returns trigger language plpgsql security definer set search_path=public as $$begin
 if public.my_role()='area_manager' then
  if new.store_id<>old.store_id or new.created_by<>old.created_by or new.category<>old.category or new.remark<>old.remark or new.officers_on_duty<>old.officers_on_duty or new.created_at<>old.created_at or new.status<>old.status or new.resolved_at is distinct from old.resolved_at or new.resolved_by is distinct from old.resolved_by then raise exception 'Area Managers can only acknowledge substandard findings'; end if;
  if new.acknowledged_by is distinct from auth.uid() or new.acknowledged_at is null then raise exception 'Acknowledgement identity and time are required'; end if;
 end if;
 if public.my_role()='store_manager' then
  if new.store_id<>old.store_id or new.created_by<>old.created_by or new.category<>old.category or new.remark<>old.remark or new.officers_on_duty<>old.officers_on_duty or new.created_at<>old.created_at then raise exception 'Store Managers can only mark an accessible substandard finding Done'; end if;
  if new.acknowledged_at is distinct from old.acknowledged_at or new.acknowledged_by is distinct from old.acknowledged_by then raise exception 'Store Managers cannot acknowledge substandard findings'; end if;
  if not (old.status='OPEN' and new.status='DONE') then raise exception 'Only an Open substandard finding can be marked Done'; end if;
  if old.acknowledged_at is null then raise exception 'This finding must be acknowledged by the Area Manager before it can be marked Fixed / Done'; end if;
  if new.resolved_by is distinct from auth.uid() or new.resolved_at is null then raise exception 'Resolution identity and time are required'; end if;
 end if;
 return new;
end$$;
drop policy if exists substandard_update on public.substandard_findings;
create policy substandard_update on public.substandard_findings for update to authenticated using(public.can_access_store(store_id) and public.my_role() in ('regional_manager','store_manager','area_manager')) with check(public.can_access_store(store_id) and public.my_role() in ('regional_manager','store_manager','area_manager'));

-- Store Major Issues and Concerns. The Store Manager owns the lifecycle
-- (Open to In Progress to Resolved); Area and Regional Managers reply in the thread.
create table if not exists public.store_issues(
 id uuid primary key default gen_random_uuid(),
 store_id uuid not null references public.stores(id),
 created_by uuid not null references public.profiles(id),
 title text not null check(length(title) between 1 and 200),
 details text not null check(length(details) between 1 and 4000),
 category text not null default 'OTHER' check(category in ('OPERATIONS','EQUIPMENT','MANPOWER','SUPPLY','FACILITY','SAFETY','OTHER')),
 priority text not null default 'MEDIUM' check(priority in ('LOW','MEDIUM','HIGH','CRITICAL')),
 status text not null default 'OPEN' check(status in ('OPEN','IN_PROGRESS','RESOLVED')),
 latest_update text check(latest_update is null or length(latest_update) between 1 and 4000),
 resolved_at timestamptz,
 resolved_by uuid references public.profiles(id),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create table if not exists public.store_issue_comments(
 id uuid primary key default gen_random_uuid(),
 issue_id uuid not null references public.store_issues(id) on delete cascade,
 user_id uuid not null references public.profiles(id),
 comment text not null check(length(comment) between 1 and 4000),
 created_at timestamptz not null default now()
);
create index if not exists store_issue_store_idx on public.store_issues(store_id,created_at desc);
create index if not exists store_issue_status_idx on public.store_issues(status,created_at desc);
create index if not exists store_issue_comment_idx on public.store_issue_comments(issue_id,created_at);
drop trigger if exists store_issue_touch on public.store_issues;
create trigger store_issue_touch before update on public.store_issues for each row execute function public.touch_updated_at();
alter table public.store_issues add column if not exists category_id uuid references public.categories(id);
alter table public.store_issues alter column category drop not null;
create index if not exists store_issue_category_idx on public.store_issues(category_id);
create or replace function public.protect_store_issue_update() returns trigger language plpgsql security definer set search_path=public as $$begin
 if public.my_role()='area_manager' then raise exception 'Area Managers reply with comments; they do not change the issue record'; end if;
 if public.my_role()='store_manager' then
  if new.store_id<>old.store_id or new.created_by<>old.created_by or new.created_at<>old.created_at then raise exception 'Store Managers cannot move an issue to another store'; end if;
 end if;
 if new.status='RESOLVED' and old.status<>'RESOLVED' and (new.resolved_at is null or new.resolved_by is distinct from auth.uid()) then raise exception 'Resolution identity and time are required'; end if;
 return new;
end$$;
drop trigger if exists store_issue_guard on public.store_issues;
create trigger store_issue_guard before update on public.store_issues for each row execute function public.protect_store_issue_update();
alter table public.store_issues enable row level security;
alter table public.store_issue_comments enable row level security;
drop policy if exists store_issues_read on public.store_issues;
drop policy if exists store_issues_insert on public.store_issues;
drop policy if exists store_issues_update on public.store_issues;
drop policy if exists store_issues_delete on public.store_issues;
create policy store_issues_read on public.store_issues for select to authenticated using(public.can_access_store(store_id));
create policy store_issues_insert on public.store_issues for insert to authenticated with check(created_by=auth.uid() and public.my_role() in ('store_manager','regional_manager') and public.can_access_store(store_id));
create policy store_issues_update on public.store_issues for update to authenticated using(public.can_access_store(store_id) and public.my_role() in ('store_manager','regional_manager')) with check(public.can_access_store(store_id) and public.my_role() in ('store_manager','regional_manager'));
create policy store_issues_delete on public.store_issues for delete to authenticated using(public.my_role()='regional_manager' and public.can_access_store(store_id));
drop policy if exists store_issue_comments_read on public.store_issue_comments;
drop policy if exists store_issue_comments_insert on public.store_issue_comments;
create policy store_issue_comments_read on public.store_issue_comments for select to authenticated using(exists(select 1 from public.store_issues i where i.id=issue_id and public.can_access_store(i.store_id)));
create policy store_issue_comments_insert on public.store_issue_comments for insert to authenticated with check(user_id=auth.uid() and exists(select 1 from public.store_issues i where i.id=issue_id and public.can_access_store(i.store_id)));
grant select,insert,update,delete on public.store_issues to authenticated;
grant select,insert on public.store_issue_comments to authenticated;
create table if not exists public.store_issue_photos(
 id uuid primary key default gen_random_uuid(),
 issue_id uuid not null references public.store_issues(id) on delete cascade,
 uploaded_by uuid not null references public.profiles(id),
 storage_path text not null unique,
 file_size bigint check(file_size>=0),
 created_at timestamptz not null default now()
);
create index if not exists store_issue_photo_idx on public.store_issue_photos(issue_id,created_at);
alter table public.store_issue_photos enable row level security;
drop policy if exists store_issue_photos_read on public.store_issue_photos;
drop policy if exists store_issue_photos_insert on public.store_issue_photos;
drop policy if exists store_issue_photos_delete on public.store_issue_photos;
create policy store_issue_photos_read on public.store_issue_photos for select to authenticated using(exists(select 1 from public.store_issues i where i.id=issue_id and public.can_access_store(i.store_id)));
create policy store_issue_photos_insert on public.store_issue_photos for insert to authenticated with check(uploaded_by=auth.uid() and exists(select 1 from public.store_issues i where i.id=issue_id and public.can_access_store(i.store_id)));
create policy store_issue_photos_delete on public.store_issue_photos for delete to authenticated using(public.my_role()='regional_manager' and exists(select 1 from public.store_issues i where i.id=issue_id and public.can_access_store(i.store_id)));
grant select,insert,delete on public.store_issue_photos to authenticated;
do $$begin
 if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='store_issues') then alter publication supabase_realtime add table public.store_issues; end if;
end$$;

-- Live comments: the app subscribes to new replies so an open issue updates itself.
do $$begin
 if not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='store_issue_comments') then alter publication supabase_realtime add table public.store_issue_comments; end if;
end$$;

-- Push notifications -------------------------------------------------------
-- One row per browser or phone that opted in. Users manage only their own.
create table if not exists public.push_subscriptions(
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references public.profiles(id) on delete cascade,
 endpoint text not null unique,
 p256dh text not null,
 auth text not null,
 user_agent text,
 created_at timestamptz not null default now(),
 last_seen_at timestamptz not null default now()
);
create index if not exists push_subscription_user_idx on public.push_subscriptions(user_id);
alter table public.push_subscriptions enable row level security;
drop policy if exists push_subscriptions_read on public.push_subscriptions;
drop policy if exists push_subscriptions_insert on public.push_subscriptions;
drop policy if exists push_subscriptions_update on public.push_subscriptions;
drop policy if exists push_subscriptions_delete on public.push_subscriptions;
create policy push_subscriptions_read on public.push_subscriptions for select to authenticated using(user_id=auth.uid());
create policy push_subscriptions_insert on public.push_subscriptions for insert to authenticated with check(user_id=auth.uid());
create policy push_subscriptions_update on public.push_subscriptions for update to authenticated using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy push_subscriptions_delete on public.push_subscriptions for delete to authenticated using(user_id=auth.uid());
grant select,insert,update,delete on public.push_subscriptions to authenticated;

-- Where the database sends the push request. Never readable by the browser.
create table if not exists public.app_config(
 key text primary key,
 value text not null,
 updated_at timestamptz not null default now()
);
alter table public.app_config enable row level security;
revoke all on public.app_config from anon, authenticated;

-- pg_net lets a trigger call the Edge Function without blocking the insert.
create extension if not exists pg_net;

create or replace function public.notify_issue_comment() returns trigger language plpgsql security definer set search_path=public,net as $$
declare target text; secret text;
begin
 select value into target from public.app_config where key='push_function_url';
 select value into secret from public.app_config where key='push_shared_secret';
 if target is null or secret is null then return new; end if;
 perform net.http_post(
  url:=target,
  headers:=jsonb_build_object('Content-Type','application/json','x-push-secret',secret),
  body:=jsonb_build_object('type','issue_comment','comment_id',new.id,'issue_id',new.issue_id,'author_id',new.user_id),
  timeout_milliseconds:=5000);
 return new;
exception when others then
 return new;
end$$;
drop trigger if exists store_issue_comment_push on public.store_issue_comments;
create trigger store_issue_comment_push after insert on public.store_issue_comments for each row execute function public.notify_issue_comment();

-- After deploying the Edge Function, run these two once (see PUSH_SETUP.md):
-- insert into public.app_config(key,value) values('push_function_url','https://YOUR-PROJECT.supabase.co/functions/v1/notify-comment')
--  on conflict(key) do update set value=excluded.value, updated_at=now();
-- insert into public.app_config(key,value) values('push_shared_secret','THE-SAME-SECRET-YOU-SET-ON-THE-FUNCTION')
--  on conflict(key) do update set value=excluded.value, updated_at=now();
`;
const FULL_SQL=SQL+'\n'+STORE_SQL+'\n'+WORKFLOW_SQL+'\n'+NOTIFICATION_SQL+'\n'+SUBSTANDARD_SQL;

function parseCsv(text){const lines=text.replace(/^\uFEFF/,'').split(/\r?\n/).filter(Boolean);const parse=line=>{const out=[];let v='',q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'&&q&&line[i+1]==='"'){v+='"';i++}else if(c==='"')q=!q;else if(c===','&&!q){out.push(v);v=''}else v+=c}out.push(v);return out};const headers=parse(lines.shift());return lines.map(line=>Object.fromEntries(parse(line).map((v,i)=>[headers[i],v.trim()]))) }
async function provisionUsers(filePath){
 const url=process.env.SUPABASE_URL,secret=process.env.SUPABASE_SECRET_KEY;if(!url||!secret)throw new Error('Set SUPABASE_URL and SUPABASE_SECRET_KEY in this PowerShell window first.');
 const{readFile}=await import('node:fs/promises'),{createClient}=await import('@supabase/supabase-js');const rows=parseCsv(await readFile(filePath,'utf8'));if(!rows.length)throw new Error('The CSV has no accounts.');
 const admin=createClient(url,secret,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}});const{data:list,error:listError}=await admin.auth.admin.listUsers({page:1,perPage:1000});if(listError)throw listError;const known=new Map(list.users.map(u=>[u.email.toLowerCase(),u]));let created=0,updated=0;
 const{data:stores,error:storeError}=await admin.from('stores').select('id,store_code');if(storeError)throw storeError;const storeMap=new Map(stores.map(s=>[s.store_code,s.id]));
 for(const row of rows){if(!row.login_id||!row.password||row.password.length<10)throw new Error('Every row needs a unique password of at least 10 characters. Missing/short password for '+(row.login_id||'unknown row'));if(!['store_manager','area_manager'].includes(row.role))throw new Error('Invalid role for '+row.login_id);const email=row.login_id.toLowerCase()+'@accounts.storenotes.app';let authUser=known.get(email);if(!authUser){const{data,error}=await admin.auth.admin.createUser({email,password:row.password,email_confirm:true,user_metadata:{login_id:row.login_id,full_name:row.full_name}});if(error)throw new Error(row.login_id+': '+error.message);authUser=data.user;known.set(email,authUser);created++}else updated++;
  const{error:profileError}=await admin.from('profiles').upsert({id:authUser.id,full_name:row.full_name,email,role:row.role,is_active:true},{onConflict:'id'});if(profileError)throw new Error(row.login_id+': '+profileError.message);const codes=row.store_ids.split('|').filter(Boolean),ids=codes.map(c=>storeMap.get(c));if(ids.some(x=>!x))throw new Error(row.login_id+': unknown store ID in '+row.store_ids);const{error:deleteError}=await admin.from('user_store_access').delete().eq('user_id',authUser.id);if(deleteError)throw deleteError;if(ids.length){const{error:accessError}=await admin.from('user_store_access').insert(ids.map(store_id=>({user_id:authUser.id,store_id})));if(accessError)throw new Error(row.login_id+': '+accessError.message)}console.log('Provisioned '+row.login_id+' ('+row.role+')');
 }
 console.log('Complete: '+created+' created, '+updated+' existing accounts synchronized.');
}

async function resetPassword(loginId,filePath){
 const url=process.env.SUPABASE_URL,secret=process.env.SUPABASE_SECRET_KEY;if(!url||!secret)throw new Error('Set SUPABASE_URL and SUPABASE_SECRET_KEY in this PowerShell window first.');
 const browserUrl=process.env.VITE_SUPABASE_URL;if(browserUrl&&browserUrl.replace(/\/$/,'')!==url.replace(/\/$/,''))throw new Error('SUPABASE_URL and VITE_SUPABASE_URL point to different projects. Set SUPABASE_URL=$env:VITE_SUPABASE_URL, then try again.');
 const requested=String(loginId||'').trim();if(!requested)throw new Error('Provide one Store / User ID. Example: npm run reset-password -- 138');
 const{readFile}=await import('node:fs/promises'),{createClient}=await import('@supabase/supabase-js');const rows=parseCsv(await readFile(filePath,'utf8'));const row=rows.find(item=>String(item.login_id||'').trim().toLowerCase()===requested.toLowerCase());
 if(!row)throw new Error('Login ID '+requested+' was not found in '+filePath+'.');if(!row.password||row.password.length<10)throw new Error('The CSV password for '+requested+' must contain at least 10 characters.');
 const admin=createClient(url,secret,{auth:{autoRefreshToken:false,persistSession:false,detectSessionInUrl:false}}),email=requested.toLowerCase()+'@accounts.storenotes.app';const{data:list,error:listError}=await admin.auth.admin.listUsers({page:1,perPage:1000});if(listError)throw listError;const authUser=list.users.find(user=>String(user.email||'').toLowerCase()===email);
 if(!authUser)throw new Error('No authentication account exists for '+requested+'. Run npm run provision:users -- users.csv first.');const{error:updateError}=await admin.auth.admin.updateUserById(authUser.id,{password:row.password});if(updateError)throw new Error(requested+': '+updateError.message);const{error:verifyError}=await admin.auth.signInWithPassword({email,password:row.password});if(verifyError)throw new Error('Password was updated, but Supabase login verification failed: '+verifyError.message);await admin.auth.signOut();console.log('Password reset and login verified for ID '+requested+'.');
}

const MANIFEST={id:'/',name:'Store Notes Ver.3.0',short_name:'Store Notes Ver.3.0',description:'Retail store visit findings and action tracking',start_url:'/',scope:'/',display:'standalone',background_color:'#f4f7f5',theme_color:'#123c2d',icons:[{src:'/StoreNotes_icon.png',sizes:'1240x1240',type:'image/png',purpose:'any maskable'}]};
const SW=`const C='store-notes-v7';const A=['/','/manifest.webmanifest','/StoreNotes_icon.png'];self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('/'))))});
self.addEventListener('push',function(e){var d={};try{d=e.data?e.data.json():{}}catch(err){d={body:e.data?e.data.text():''}}
 var title=d.title||'Store Notes';
 var options={body:d.body||'',icon:'/icon-192.png',badge:'/icon-192.png',tag:d.tag||'store-notes',renotify:true,data:{url:d.url||'/'}};
 e.waitUntil(self.registration.showNotification(title,options))});
self.addEventListener('notificationclick',function(e){e.notification.close();
 var url=(e.notification.data&&e.notification.data.url)||'/';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(list){
  for(var i=0;i<list.length;i++){var c=list[i];if('focus'in c){if(c.navigate)try{c.navigate(url)}catch(err){}return c.focus()}}
  return self.clients.openWindow(url)}))});
`;

function crc32(buf){let c=0xffffffff;for(const b of buf){c^=b;for(let k=0;k<8;k++)c=(c>>>1)^(0xedb88320&-(c&1))}return(c^0xffffffff)>>>0}
function chunk(type,data){const t=Buffer.from(type),out=Buffer.alloc(data.length+12);out.writeUInt32BE(data.length,0);t.copy(out,4);data.copy(out,8);out.writeUInt32BE(crc32(Buffer.concat([t,data])),8+data.length);return out}
function icon(size){const rows=[];for(let y=0;y<size;y++){const row=Buffer.alloc(1+size*4);for(let x=0;x<size;x++){const i=1+x*4,round=Math.hypot(x-size/2,y-size/2)<size*.43,gold=x>size*.23&&x<size*.77&&y>size*.23&&y<size*.77;row[i]=gold?218:round?18:244;row[i+1]=gold?174:round?60:247;row[i+2]=gold?49:round?45:245;row[i+3]=255}rows.push(row)}const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(size,0);ihdr.writeUInt32BE(size,4);ihdr[8]=8;ihdr[9]=6;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(Buffer.concat(rows))),chunk('IEND',Buffer.alloc(0))])}

function virtualPlugin(){return{name:'store-notes-virtual',resolveId(id){if(id==='/src.jsx'||id==='virtual:styles.css')return '\0'+id},load(id){if(id==='\0/src.jsx')return APP;if(id==='\0virtual:styles.css')return CSS},transform(code,id){if(id==='\0/src.jsx')return esbuildTransform(code,{loader:'jsx',jsx:'automatic',sourcemap:true,sourcefile:'src.jsx'})},configureServer(server){server.middlewares.use((req,res,next)=>{const files={'/':[HTML,'text/html'],'/manifest.webmanifest':[JSON.stringify(MANIFEST),'application/manifest+json'],'/sw.js':[SW,'text/javascript'],'/setup.sql':[FULL_SQL,'text/plain'],'/substandard.sql':[SUBSTANDARD_SQL,'text/plain'],'/README.md':[README,'text/markdown'],'/StoreNotes_icon.png':[APP_ICON,'image/png'],'/icon-192.png':[icon(192),'image/png'],'/icon-512.png':[icon(512),'image/png']},pathname=(req.url||'/').split('?')[0];if(files[pathname]){res.setHeader('Content-Type',files[pathname][1]);res.end(files[pathname][0]);return}next()})},generateBundle(_opts,bundle){const entry=Object.values(bundle).find(x=>x.type==='chunk'&&x.isEntry),css=Object.values(bundle).find(x=>x.type==='asset'&&x.fileName.endsWith('.css'));if(entry){const tags=(css?'<link rel="stylesheet" href="/'+css.fileName+'">':'')+'<script type="module" src="/'+entry.fileName+'"></script>';this.emitFile({type:'asset',fileName:'index.html',source:HTML.replace('<script type="module" src="/src.jsx"></script>',tags)})}this.emitFile({type:'asset',fileName:'manifest.webmanifest',source:JSON.stringify(MANIFEST)});this.emitFile({type:'asset',fileName:'sw.js',source:SW});this.emitFile({type:'asset',fileName:'setup.sql',source:FULL_SQL});this.emitFile({type:'asset',fileName:'substandard.sql',source:SUBSTANDARD_SQL});this.emitFile({type:'asset',fileName:'README.md',source:README});this.emitFile({type:'asset',fileName:'StoreNotes_icon.png',source:APP_ICON});this.emitFile({type:'asset',fileName:'icon-192.png',source:icon(192)});this.emitFile({type:'asset',fileName:'icon-512.png',source:icon(512)})}}}

const command=process.argv[2];
if(command==='sql')process.stdout.write(FULL_SQL);else if(command==='stores-sql')process.stdout.write(STORE_SQL);else if(command==='workflow-sql')process.stdout.write(WORKFLOW_SQL);else if(command==='substandard-sql')process.stdout.write(SUBSTANDARD_SQL);else if(command==='notifications-sql')process.stdout.write(NOTIFICATION_SQL);else if(command==='users-template')process.stdout.write(USERS_TEMPLATE);else if(command==='provision-users')await provisionUsers(process.argv[3]||'users.csv');else if(command==='reset-password')await resetPassword(process.argv[3],process.argv[4]||'users.csv');else if(command==='readme')process.stdout.write(README);else if(command==='build')await viteBuild({root:process.cwd(),plugins:[virtualPlugin()],build:{outDir:'dist',emptyOutDir:true,rollupOptions:{input:'/src.jsx'}}});else{const server=await createServer({root:process.cwd(),plugins:[virtualPlugin()],server:{host:'0.0.0.0'}});await server.listen();server.printUrls()}
