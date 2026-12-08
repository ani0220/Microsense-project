// ---- hardware adapters (separate from simulation; UNTESTED until real ESP32 exists) ----
function ingestHW(o){src='HARDWARE (UNVERIFIED)';ingest(Object.assign({},o,{timestamp:o.timestamp||new Date().toISOString()}))}
const HW={async serial(){if(!('serial' in navigator))throw'Web Serial API not supported in this browser';const p=await navigator.serial.requestPort();await p.open({baudRate:115200});const rd=p.readable.pipeThrough(new TextDecoderStream()).getReader();let b='';(async()=>{for(;;){const{value,done}=await rd.read();if(done)break;b+=value;let n;while((n=b.indexOf('\n'))>=0){const l=b.slice(0,n).trim();b=b.slice(n+1);try{ingestHW(JSON.parse(l))}catch(e){}}}})()},
http(u){setInterval(()=>fetch(u).then(r=>r.json()).then(ingestHW).catch(()=>{}),set.upd)}};
function ingest(r){last=r;cur=r.optical_intensity;series.push({t:Date.parse(r.timestamp),i:r.optical_intensity});if(series.length>1300)series.shift();
 if(r.signal_status!=lastN){if(lastN&&r.signal_status!='NORMAL'){const m=stat(r.optical_intensity).t+' ('+r.optical_intensity+' units)';notes.unshift({t:Date.now(),m});notes=notes.slice(0,30);sv('ms_notes',notes);if(set.notify)toast(m)}lastN=r.signal_status}paint()}
function seed(){series=[];let c=990;const n=Date.now();for(let j=400;j>0;j--){c=nextI('clean',c);series.push({t:n-j*3000,i:c})}cur=c;last=mk(c);lastN=last.signal_status}
let timer,gtimer;function timers(){clearInterval(timer);clearInterval(gtimer);timer=setInterval(()=>{if(set.demo&&conn&&mon&&run){src='DEMO';ingest(mk(nextI()))}},set.upd);gtimer=setInterval(updCharts,set.gr)}
