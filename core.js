const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ld=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let set=Object.assign({demo:true,upd:1500,gr:1500,range:5,theme:'dark',notify:true,base:1000},ld('ms_set',{}));
const R={clean:[930,1000],low:[800,929],mod:[600,799],high:[320,599]},SN={clean:'Clean Water',low:'Low Attenuation',mod:'Moderate Attenuation',high:'High Attenuation',custom:'Custom Variation'};
const rnd=(a,b)=>a+Math.random()*(b-a),k1=()=>set.base/1000,norm=i=>i/k1();
const att=i=>(set.base-i)/set.base*100,volt=i=>3.12*norm(i)/1000,adcOf=v=>Math.round(v/3.3*4095);
function stat(i){const r=norm(i);return r>=930?{k:'ok',n:'NORMAL',t:'Normal',w:'Intensity is within ~7% of baseline: no significant optical attenuation detected.'}:r>=600?{k:'warn',n:'WARNING',t:'Potential Contamination Detected',w:'Intensity is 7–40% below baseline, consistent with light scattering/absorption by suspended particles.'}:{k:'bad',n:'HIGH_ATTENUATION',t:'High Optical Attenuation',w:'Intensity is over 40% below baseline: potential contamination event flagged.'}}
let scen='clean',custom=900,cur=990,run=true,conn=true,mon=true,src='DEMO',series=[],last=null,lastN=null,notes=ld('ms_notes',[]),LR=set.range,CH={};
function nextI(sc=scen,c=cur){let lo,hi;if(sc=='custom'){lo=custom-12;hi=custom+12}else{[lo,hi]=R[sc]}lo*=k1();hi*=k1();return Math.max(lo,Math.min(hi,c*.55+rnd(lo,hi)*.45+rnd(-4,4)))}
function mk(i,t=Date.now()){const v=+volt(i).toFixed(2);return{device_id:'MICROSENSE-ESP32-01',timestamp:new Date(t).toISOString(),optical_intensity:Math.round(i),baseline_intensity:set.base,photodiode_voltage:v,adc_value:adcOf(v),signal_status:stat(i).n}}
