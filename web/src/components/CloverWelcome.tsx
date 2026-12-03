// SPDX-License-Identifier: MIT
import { useEffect, useRef, useState } from "react";
import { CLOVER } from "../brand.ts";
import { Mark } from "./icons.tsx";
const KEY = "clover.welcome.v1";
const steps = ["Welcome to Clover", "Your workspace", "Explore the ecosystem"];
export function CloverWelcome() {
 const dialog = useRef<HTMLDialogElement>(null);
 const [step,setStep] = useState(0);
 const [open,setOpen] = useState(() => {try {return localStorage.getItem(KEY)!=="done"} catch {return true}});
 const close = () => {try {localStorage.setItem(KEY,"done")} catch {} setOpen(false)};
 useEffect(() => {const show=()=>{setStep(0);setOpen(true)};window.addEventListener("clover:welcome",show);return ()=>window.removeEventListener("clover:welcome",show)},[]);
 useEffect(()=>{const d=dialog.current;if(!d)return;if(open&&!d.open)d.showModal();else if(!open&&d.open)d.close()},[open]);
 return <dialog ref={dialog} className="clover-welcome" aria-labelledby="clover-welcome-title" onCancel={e=>{e.preventDefault();close()}}>
  <div className="clover-welcome-inner">
   <header><Mark size={48}/><span>{CLOVER.studio} · {CLOVER.experience}</span></header>
   <div className="clover-progress" aria-label={`Step ${step+1} of 3`}>{steps.map((s,i)=><span key={s} data-active={i<=step}/>)}</div>
   <h1 id="clover-welcome-title">{steps[step]}</h1>
   {step===0?<p>A Linux-powered workspace, right inside your browser. Your Clover experience starts here.</p>:step===1?<><p>Open apps from the dock, manage windows and check runtime health in System. Your browser stores local workspace data; clearing site data may remove it.</p><p>Linux starts independently of this welcome screen. No account is required.</p></>:<><p>Discover Woods Studio services. Each opens separately in your browser; account and device synchronisation are not connected yet.</p><div className="clover-services">{CLOVER.services.map(s=><a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"><strong>{s.name} ↗</strong><small>{s.description}</small></a>)}</div></>}
   <footer><button type="button" onClick={close}>Skip</button>{step>0&&<button type="button" onClick={()=>setStep(step-1)}>Back</button>}<button type="button" className="clover-primary" onClick={()=>step===2?close():setStep(step+1)}>{step===2?"Enter workspace":"Continue"}</button></footer>
  </div>
 </dialog>
}
