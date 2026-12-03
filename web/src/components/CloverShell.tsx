// SPDX-License-Identifier: MIT
import { useEffect, useRef, useState } from "react";
import { CLOVER } from "../brand.ts";
import { useInstalls, showInstaller } from "../installer.ts";
import { openSection } from "../sysapps.ts";
import { wm, useWm } from "../wm.ts";
import { CloverUtilities } from "./CloverUtilities.tsx";
import { Mark } from "./icons.tsx";
type Panel = "Index" | "Orbit" | "Notes" | "Health" | "Shelf" | "Files" | "Access";
type Notice = {title:string; detail:string; time:number};
function read<T,>(key:string,fallback:T):T {try {return JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback} catch {return fallback}}
function save(key:string,value:unknown):boolean {try {localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
export function CloverShell(){
 const [panel,setPanel]=useState<Panel|null>(null),[query,setQuery]=useState("");
 const [history,setHistory]=useState<string[]>(()=>read("clover.echo.v1",[]));
 const [notes,setNotes]=useState<string>(()=>read("clover.notes.v1",""));
 const [saved,setSaved]=useState(true);
 const [notices,setNotices]=useState<Notice[]>([]);
 const [online,setOnline]=useState(navigator.onLine);
 const [storage,setStorage]=useState("Not checked");
 const [file,setFile]=useState<File|null>(null),[preview,setPreview]=useState("");
 const [motion,setMotion]=useState(()=>read("clover.access.motion",false));
 const [widget,setWidget]=useState(()=>read("clover.widget.v1",""));
 useEffect(()=>{const apply=()=>{setWidget(read("clover.widget.v1",""));document.documentElement.dataset.cloverAccent=read("clover.atmosphere.v1","violet")};apply();window.addEventListener("clover:preferences",apply);return()=>window.removeEventListener("clover:preferences",apply)},[]);
 const dialog=useRef<HTMLDialogElement>(null);
 const installs=useInstalls(), previous=useRef(installs);
 const windows=useWm(s=>s.windows);
 const active=Object.values(installs).filter(x=>x?.state==="running");
 useEffect(()=>{const d=dialog.current;if(!d)return;if(panel&&!d.open)d.showModal();else if(!panel&&d.open)d.close()},[panel]);
 useEffect(()=>{const show=()=>{setQuery("");setPanel("Index")};const key=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.code==="Space"){e.preventDefault();show()}};const net=()=>setOnline(navigator.onLine);window.addEventListener("clover:index",show);window.addEventListener("keydown",key);window.addEventListener("online",net);window.addEventListener("offline",net);return()=>{window.removeEventListener("clover:index",show);window.removeEventListener("keydown",key);window.removeEventListener("online",net);window.removeEventListener("offline",net)}},[]);
 useEffect(()=>{const events:Notice[]=[];for(const [id,old] of Object.entries(previous.current)){const now=installs[id];if(old?.state==="running"&&now?.state==="failed")events.push({title:old.title,detail:now.step,time:Date.now()});else if(old?.state==="running"&&!now)events.push({title:old.title,detail:"Installation activity ended. Check the app for its result.",time:Date.now()})}previous.current=installs;if(events.length)setNotices(n=>[...events,...n].slice(0,100))},[installs]);
 useEffect(()=>{document.documentElement.classList.toggle("clover-reduce-motion",motion);save("clover.access.motion",motion)},[motion]);
 useEffect(()=>{if(!file){setPreview("");return}let current=true;setPreview("");if(file.type.startsWith("text/")||/\.(txt|md|json|csv|log|js|ts|html|css)$/i.test(file.name))void file.slice(0,65536).text().then(t=>{if(current)setPreview(t)},()=>{if(current)setPreview("Unable to read file")});return()=>{current=false}},[file]);
 const open=(p:Panel)=>{setQuery("");setPanel(p)};
 const actions=[...(["Calculator","Clock","Calendar","Gadgets","Files Library","Snap","Keys","Beacon","Migration","Workshop","Atmosphere","Photos","Studio","Store"] as const).map(name=>({title:name,detail:"Clover workspace utility",run:()=>{setPanel(null);wm.open({id:"clover-"+name,meta:{id:"clover-"+name,title:name,glyph:Mark},content:<CloverUtilities name={name}/>,w:560,h:460,minW:300,minH:280})}})),...(["Orbit","Notes","Health","Shelf","Files","Access"] as Panel[]).map(p=>({title:p,detail:"Clover system application",run:()=>open(p)})),{title:"Preferences",detail:"Desktop and machine settings",run:()=>{setPanel(null);openSection("desktop")}},{title:"System",detail:"Runtime diagnostics",run:()=>{setPanel(null);openSection("status")}},...windows.map(w=>({title:w.meta.title,detail:"Open window",run:()=>{setPanel(null);wm.focus(w.id)}}))];
 const search=(a:typeof actions[number])=>{const q=query.trim();if(q){const next=[q,...history.filter(h=>h!==q)].slice(0,12);setHistory(next);save("clover.echo.v1",next)}a.run()};
 return <>
 {widget&&<aside className="clover-widget">{widget}</aside>}
 <aside className="clover-tools" aria-label="Clover workspace tools"><button onClick={()=>open("Index")} title="Index (Ctrl+Shift+Space)"><Mark size={19}/> Index</button><button onClick={()=>open("Shelf")}>Shelf{notices.length>0?" · "+notices.length:""}</button>{active.map(i=>i&&<button key={i.id} onClick={()=>showInstaller(i.id)} className="clover-live"><span>{i.title} · {i.step}</span><progress max={1} value={i.progress??undefined}/></button>)}</aside>
 <dialog ref={dialog} className="clover-welcome clover-panel" aria-labelledby="clover-panel-title" onCancel={e=>{e.preventDefault();setPanel(null)}}>
 <div className="clover-welcome-inner"><header><Mark size={28}/><strong id="clover-panel-title">{panel}</strong><button className="clover-close" onClick={()=>setPanel(null)}>Close</button></header>
 {panel==="Index"&&<><input aria-label="Search applications and windows" placeholder="Search apps, settings and windows" value={query} onChange={e=>setQuery(e.target.value)}/>{!query&&history.length>0&&<div className="clover-services"><small>Echo · Recent searches</small>{history.map(h=><button key={h} onClick={()=>setQuery(h)}>{h}</button>)}<button onClick={()=>{setHistory([]);save("clover.echo.v1",[])}}>Clear history</button></div>}<div className="clover-services">{actions.filter(a=>(a.title+" "+a.detail).toLowerCase().includes(query.toLowerCase())).map((a,i)=><button key={i} onClick={()=>search(a)}><strong>{a.title}</strong><small>{a.detail}</small></button>)}</div></>}
 {panel==="Orbit"&&<><p>Connection: {online?"Online":"Offline"}. Account and device pairing are not configured.</p><div className="clover-services">{CLOVER.services.map(s=><a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">{s.name} ↗</a>)}</div></>}
 {panel==="Notes"&&<><textarea aria-label="Your notes" rows={10} value={notes} onChange={e=>{setNotes(e.target.value);setSaved(save("clover.notes.v1",e.target.value))}}/><small>{saved?"Stored in this browser":"Storage unavailable; changes are not saved"}</small></>}
 {panel==="Health"&&<><p>Network: {online?"Online":"Offline"}</p><p>Secure context: {isSecureContext?"Yes":"No"} · Cross-origin isolation: {crossOriginIsolated?"Yes":"No"}</p><p>CPU threads: {navigator.hardwareConcurrency||"Unknown"}</p><p>Browser storage: {storage}</p><button onClick={()=>{void navigator.storage?.estimate().then(s=>setStorage(Math.round((s.usage??0)/1048576)+" MiB used / "+Math.round((s.quota??0)/1048576)+" MiB estimated quota"),()=>setStorage("Unavailable"))}}>Check storage</button><button onClick={()=>{setPanel(null);openSection("status")}}>Open runtime diagnostics</button></>}
 {panel==="Shelf"&&<><p>Installation activity history for this session.</p>{notices.map((n,i)=><div key={i}><strong>{n.title}</strong><p>{n.detail} · {new Date(n.time).toLocaleTimeString()}</p></div>)}{!notices.length&&<p>No activity history yet.</p>}<button onClick={()=>setNotices([])}>Clear history</button></>}
 {panel==="Files"&&<><p>Quick Look: choose a local file to inspect. Files are not uploaded or imported into Linux.</p><input type="file" aria-label="Choose local file" onChange={e=>setFile(e.target.files?.[0]??null)}/>{file&&<><strong>{file.name}</strong><p>{file.size.toLocaleString()} bytes · {file.type||"Unknown type"}</p>{preview&&<pre>{preview}</pre>}</>}</>}
 {panel==="Access"&&<label><input type="checkbox" checked={motion} onChange={e=>setMotion(e.target.checked)}/> Reduce Clover interface motion</label>}
 </div></dialog></>
}
