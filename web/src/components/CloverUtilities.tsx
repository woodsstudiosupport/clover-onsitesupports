// SPDX-License-Identifier: MIT
import {useEffect,useState} from "react";
import {wm,useWm} from "../wm.ts";
type Name="Calculator"|"Clock"|"Calendar"|"Gadgets"|"Files Library"|"Snap"|"Keys"|"Beacon"|"Migration";
export function CloverUtilities({name}:{name:Name}){
 const [now,setNow]=useState(new Date()),[a,setA]=useState(""),[b,setB]=useState(""),[op,setOp]=useState("+"),[status,setStatus]=useState(""),[files,setFiles]=useState<string[]>([]);
 const windows=useWm(s=>s.windows);
 useEffect(()=>{if(name!=="Clock"&&name!=="Gadgets")return;const t=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(t)},[name]);
 async function library(){if(!navigator.storage?.getDirectory)throw Error("Private file storage unavailable");const root=await navigator.storage.getDirectory();return root.getDirectoryHandle("clover-library",{create:true})}
 async function refresh(){try{const dir=await library();const names:string[]=[];for await(const [key] of dir.entries())names.push(key);setFiles(names)}catch(e){setStatus(String(e))}}
 useEffect(()=>{if(name==="Files Library")void refresh()},[name]);
 const x=Number(a),y=Number(b),result=op==="+"?x+y:op==="-"?x-y:op==="×"?x*y:y===0?NaN:x/y;
 return <section className="clover-native"><h2>{name}</h2>
 {name==="Calculator"&&<><input type="number" aria-label="First number" value={a} onChange={e=>setA(e.target.value)}/><select aria-label="Operation" value={op} onChange={e=>setOp(e.target.value)}>{["+","-","×","÷"].map(o=><option key={o}>{o}</option>)}</select><input type="number" aria-label="Second number" value={b} onChange={e=>setB(e.target.value)}/><output>{a&&b?(Number.isFinite(result)?result:"Undefined"):"Enter two numbers"}</output></>}
 {(name==="Clock"||name==="Gadgets")&&<><h2>{now.toLocaleTimeString()}</h2><p>{now.toLocaleDateString(undefined,{dateStyle:"full"})}</p>{name==="Gadgets"&&<p>Local clock widget · custom Workshop widgets not enabled</p>}</>}
 {name==="Calendar"&&<><input type="date" aria-label="Choose date" onChange={e=>setStatus(e.target.value)}/><p>{status||now.toLocaleDateString()}</p></>}
 {name==="Snap"&&windows.filter(w=>w.id!=="clover-Snap").map(w=><div key={w.id}><strong>{w.meta.title}</strong> <button onClick={()=>wm.maximize(w.id)}>Maximise</button> <button onClick={()=>wm.restore(w.id)}>Restore</button></div>)}
 {name==="Files Library"&&<><p>Private browser storage. Clearing site data removes these files.</p><input type="file" aria-label="Import file" onChange={async e=>{const f=e.target.files?.[0];if(!f)return;try{const d=await library();const h=await d.getFileHandle(f.name,{create:true});const w=await h.createWritable();await w.write(f);await w.close();await refresh();setStatus("Saved "+f.name)}catch(err){setStatus(String(err))}}}/>{files.map(f=><div key={f}>{f} <button onClick={async()=>{try{const d=await library();const blob=await(await d.getFileHandle(f)).getFile();const u=URL.createObjectURL(blob);const a=document.createElement("a");a.href=u;a.download=f;a.click();setTimeout(()=>URL.revokeObjectURL(u),30000)}catch(e){setStatus(String(e))}}}>Export</button><button onClick={async()=>{if(!confirm("Delete "+f+"?"))return;try{await(await library()).removeEntry(f);await refresh()}catch(e){setStatus(String(e))}}}>Delete</button></div>)}</>}
 {name==="Beacon"&&<><p>Share a link using your device's share menu.</p><input aria-label="Link to share" value={a} onChange={e=>setA(e.target.value)}/><button onClick={async()=>{try{const u=new URL(a);if(!["https:","http:"].includes(u.protocol))throw Error("HTTP(S) links only");if(navigator.share)await navigator.share({url:u.href});else await navigator.clipboard.writeText(u.href);setStatus("Share action completed")}catch(e){setStatus(String(e))}}}>Share link</button></>}
 {name==="Keys"&&<p>Clover Account and Vault require an authenticated backend. No passwords or tokens are stored here.</p>}
 {name==="Migration"&&<p>Import documents using Files Library. Account and system preference migration are not enabled.</p>}
 <p role="status">{status}</p></section>
}
