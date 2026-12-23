// Speicher auf dem Gerät (IndexedDB). Gleiche Schnittstelle wie die Online-Fassung.
{let con=null;
const open=()=>con||(con=new Promise((res,rej)=>{const q=indexedDB.open('kochbuch',1);q.onupgradeneeded=()=>{q.result.createObjectStore('docs');q.result.createObjectStore('fotos')};q.onsuccess=()=>{const d=q.result;d.onclose=()=>con=null;d.onversionchange=()=>{d.close();con=null};res(d)};q.onerror=()=>{con=null;rej(q.error)};q.onblocked=()=>{}}));
const once=async(st,mode,fn)=>{const d=await open();return new Promise((res,rej)=>{let out;const t=d.transaction(st,mode);t.oncomplete=()=>res(out);t.onerror=t.onabort=()=>rej(t.error||{name:'AbortError'});fn(t.objectStore(st),v=>out=v,t)})};
// iOS trennt die Verbindung manchmal im Hintergrund: einmal neu verbinden
const tx=async(...a)=>{try{return await once(...a)}catch(e){if(e?.name==='QuotaExceededError')throw{code:'quota_exceeded'};con=null;try{return await once(...a)}catch(e2){throw{code:e2?.name==='QuotaExceededError'?'quota_exceeded':'unavailable',message:String(e2)}}}};
const all=st=>tx(st,'readonly',(s,set)=>{const o={};s.openCursor().onsuccess=e=>{const c=e.target.result;if(c){o[c.key]=c.value;c.continue()}else set(o)}});
const subs=[];const snap=async c=>{const o=await all('docs');return{docs:Object.keys(o).filter(k=>k.startsWith(c+'/')).map(k=>({id:k.slice(c.length+1),data:()=>o[k]})),metadata:{fromCache:false}}};
const push=c=>subs.filter(s=>s.c===c).forEach(s=>{const n=++s.n;snap(c).then(q=>{if(n===s.n)s.f(q)},s.e)});
let bc=null;try{bc=new BroadcastChannel('kochbuch');bc.onmessage=e=>push(e.data)}catch{}
const wr=async(p,fn)=>{await tx('docs','readwrite',fn);const c=p.split('/')[0];push(c);bc?.postMessage(c)};
const fotos=window.fotos={},mk=v=>v instanceof Blob?v:new Blob([v.buf],{type:v.type});
const reg=(id,v)=>{const blob=mk(v);fotos[id]={blob,url:URL.createObjectURL(blob)}};
const putFoto=async(id,b)=>{try{await tx('fotos','readwrite',s=>s.put(b,id))}catch(e){if(e.code==='quota_exceeded')throw e;const buf=await b.arrayBuffer();await tx('fotos','readwrite',s=>s.put({buf,type:b.type},id))}reg(id,b)};
const db={doc:p=>({set:o=>wr(p,s=>s.put(o,p)),delete:()=>wr(p,s=>s.delete(p)),update:o=>wr(p,(s,_,t)=>{s.get(p).onsuccess=e=>{const v=e.target.result;if(!v)return t.abort();s.put({...v,...o},p)}})}),
 collection:c=>({onSnapshot(f,e){subs.push({c,f,e,n:0});push(c)}}),all:()=>all('docs')};
const assets={upload:async b=>{const id='f'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);await putFoto(id,b);return{id}},put:putFoto,delete:async id=>{await tx('fotos','readwrite',s=>s.delete(id));if(fotos[id]){URL.revokeObjectURL(fotos[id].url);delete fotos[id]}}};
let ready=null;window.speicher={use:async n=>{if(n==='assets')return assets;ready=ready||all('fotos').then(o=>{for(const k in o)reg(k,o[k])});await ready;return db}};
}
