// ---- history ----
const NAMES=['Tap water kitchen','Pune river sample','Lake Pashan','Borewell A','Factory outlet','Bottled water'],SRC=['Drinking Water','River Water','Lake Water','Groundwater','Industrial Water','Other'];
const mkRec=(id,name,loc,s,desc,ts,i)=>{const v=+volt(i).toFixed(2);return{id,name,loc,src:s,desc,ts,I:Math.round(i),base:set.base,V:v,adc:adcOf(v),att:+att(i).toFixed(1),st:stat(i).n}};
function seedHist(){const o=[];for(let j=0;j<14;j++){const sc=['clean','clean','low','mod','high'][Math.floor(Math.random()*5)];o.push(mkRec('MS-DEMO-'+String(j+1).padStart(4,'0'),NAMES[j%6],'Demo location',SRC[j%6],'Pre-loaded simulated record',Date.now()-j*17e5*(1+j/3),nextI(sc,900)))}return o}
let hist=ld('ms_hist',null);if(!hist){hist=seedHist();sv('ms_hist',hist)}
