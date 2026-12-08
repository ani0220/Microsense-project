// ---- ui helpers ----
const fm=t=>new Date(t).toLocaleTimeString(),fd=t=>new Date(t).toLocaleString();
function toast(m){const d=document.createElement('div');d.textContent='⚠ '+m;$('#toast').append(d);setTimeout(()=>d.remove(),4500)}
function modal(h){$('#mb').innerHTML=h+'<p><button class="s" onclick="$(\'#modal\').style.display=\'none\'">Close</button></p>';$('#modal').style.display='flex'}
function showNotes(){modal('<h3>Notifications</h3>'+(notes.length?notes.map(n=>'<div class="row"><span>'+esc(n.m)+'</span><span class="mu">'+fd(n.t)+'</span></div>').join(''):'<p class="mu">No alerts yet.</p>'))}
function ask(msg,fn){window._f=fn;$('#mb').innerHTML='<h3>Confirm</h3><p>'+msg+'</p><button class="r" onclick="$(\'#modal\').style.display=\'none\';_f()">Yes, continue</button><button class="s" onclick="$(\'#modal\').style.display=\'none\'">Cancel</button>';$('#modal').style.display='flex'}
const gc=()=>set.theme=='light'?'rgba(0,0,0,.08)':'rgba(255,255,255,.07)';
function ch(id,type,data,opt={}){const c=$('#'+id);if(!c||!window.Chart)return;if(CH[id])CH[id].destroy();Chart.defaults.color=set.theme=='light'?'#53677a':'#8fa6bb';CH[id]=new Chart(c,{type,data,options:Object.assign({responsive:true,maintainAspectRatio:false,animation:false,plugins:{legend:{display:data.datasets.length>1||type=='doughnut'}},scales:type=='doughnut'?{}:{x:{ticks:{maxTicksLimit:8},grid:{color:gc()}},y:{grid:{color:gc()}}}},opt)})}
const ds=(l,d,c,x={})=>Object.assign({label:l,data:d,borderColor:c,backgroundColor:c,pointRadius:0,borderWidth:2,tension:.3},x);
function ser(min){const a=series.filter(p=>p.t>=Date.now()-min*6e4),s=Math.ceil(a.length/240);return a.filter((_,j)=>j%s==0)}
function updCharts(){if(CH.live){const a=ser(LR);CH.live.data.labels=a.map(p=>fm(p.t));CH.live.data.datasets[0].data=a.map(p=>p.i);CH.live.data.datasets[1].data=a.map(()=>set.base);CH.live.update('none')}
 if(CH.ov){const a=series.slice(-60);CH.ov.data.labels=a.map(p=>fm(p.t));CH.ov.data.datasets[0].data=a.map(p=>p.i);CH.ov.data.datasets[1].data=a.map(()=>set.base);CH.ov.update('none')}}
const trend=id=>ch(id,'line',{labels:[],datasets:[ds('Received intensity',[],'#21B8D5'),ds('Baseline',[],'#f5a623',{borderDash:[6,4]})]});
// ---- paint ----
function paint(){if(!last)return;const r=last,s=stat(r.optical_intensity),a=att(r.optical_intensity),nf=hist.filter(h=>h.st!='NORMAL').length,h0=hist[0];
 const F={int:r.optical_intensity,base:r.baseline_intensity,att:a.toFixed(1)+' %',volt:r.photodiode_voltage.toFixed(2)+' V',adc:r.adc_value,ts:fm(Date.parse(r.timestamp)),id:r.device_id,st:s.t,why:s.w+' (Optical screening only – no polymer identified.)',tot:hist.length,ok:hist.length-nf,flag:nf,lid:h0?h0.id:'—',ltime:h0?fd(h0.ts):'—',lint:h0?h0.I:'—',lres:h0?stat(h0.I).t:'—',scn:SN[scen]};
 $$('[data-f]').forEach(e=>e.textContent=F[e.dataset.f]);$$('[data-ind]').forEach(e=>e.className='ind '+s.k);$$('[data-bar]').forEach(e=>e.style.width=Math.min(100,norm(r.optical_intensity)/10)+'%');
 $('#conn').innerHTML='<span class="dot '+(conn?'on':'')+'"></span>'+(conn?(src=='DEMO'?'Connected (Demo)':'Hardware input'):'Disconnected');$('#dm').textContent=src=='DEMO'?(set.demo?'DEMO SIMULATION MODE':'DEMO OFF'):'HARDWARE DATA – UNVERIFIED';$('#nb').textContent=notes.length||''}
