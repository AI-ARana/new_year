(() => {
const ids=['optimism','curiosity','courage','kindness'];
const defaults=[85,75,65,90];
const colors=['#ffdc8f','#72e9f2','#b39aff','#fda4c7'];
const byId=id=>document.getElementById(id);
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
function settings(values){
 const [o,c,v,k]=values;
 return {hue:(o-85)*.95-(c-75)*1.30+(v-65)*.42+(k-90)*1.65,
  saturation:clamp(1+(v-65)*.010+(c-75)*.003,.35,1.6),
  brightness:clamp(1+(o-85)*.0035+(k-90)*.002,.62,1.25)};
}
function apply(){
 const values=ids.map((id,i)=>Number(byId(id)?.value??defaults[i]));
 const s=settings(values),filter='hue-rotate('+s.hue.toFixed(1)+'deg) saturate('+s.saturation.toFixed(2)+') brightness('+s.brightness.toFixed(2)+')';
 document.documentElement.style.setProperty('--art-filter',filter);
 document.documentElement.style.setProperty('--art-hue',s.hue+'deg');
 ids.forEach((id,i)=>{const el=byId('art-'+id);if(el){el.value=values[i];el.style.setProperty('--pct',values[i]+'%');byId('art-'+id+'Value').textContent=values[i]+'%'}});
 return s;
}
function init(){
 ids.forEach(id=>byId('art-'+id)?.addEventListener('input',e=>{
   const main=byId(id);main.value=e.target.value;main.dispatchEvent(new Event('input',{bubbles:true}));
 }));
 const toggle=byId('toggleColors'), panel=byId('artColorPanel');
 toggle.addEventListener('click',()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));toggle.textContent=panel.hidden?'Adjust colors':'Done adjusting';});
 byId('closeColors').addEventListener('click',()=>{panel.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.textContent='Adjust colors';toggle.focus()});
 byId('surprise').addEventListener('close',()=>{panel.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.textContent='Adjust colors'});
 apply();
}
window.NewYearColors={apply,settings};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
