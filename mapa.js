const $=i=>document.getElementById(i),CESKO=[[11.8,48.3],[19.1,51.3]];
let skryt;const zprava=t=>{clearTimeout(skryt);$('msg').textContent=t;if(t)skryt=setTimeout(zprava,8000,'')};
// Názvy v mapě kreslí prohlížeč písmem Manrope, proto se musí načíst dřív než mapa.
const pisma=['Manrope Medium','Manrope SemiBold'].map(p=>document.fonts.load(`500 24px "${p}"`,'Aáčěřšžůú'));
Promise.race([Promise.allSettled(pisma),new Promise(r=>setTimeout(r,3000))]).then(()=>{
 const map=window.map=new maplibregl.Map({container:'map',style:STYL,bounds:CESKO,fitBoundsOptions:{padding:10},dragRotate:false,pitchWithRotate:false,touchPitch:false,attributionControl:{compact:true},
  locale:{'AttributionControl.ToggleAttribution':'Zdroje mapy','Map.Title':'Mapa'}});
 map.touchZoomRotate.disableRotation();
 const poloha=new maplibregl.GeolocateControl({positionOptions:{timeout:10000},fitBoundsOptions:{maxZoom:14}});
 map.addControl(poloha,'top-right'); // vlastní tlačítko je v index.html
 poloha.on('geolocate',()=>zprava(''));
 poloha.on('error',e=>zprava(e.code==1?'Poloha je vypnutá. Povol ji pro tenhle web v nastavení prohlížeče.':'Polohu se nepodařilo zjistit. Zkus to za chvíli znovu.'));
 $('me').onclick=()=>{if(!navigator.geolocation)return zprava('Tenhle prohlížeč polohu neumí.');zprava('Hledám tvou polohu…');poloha.trigger()};
 $('in').onclick=()=>map.zoomIn();$('out').onclick=()=>map.zoomOut();
 $('home').onclick=()=>map.flyTo({center:[14,32],zoom:Math.log2(Math.min(innerWidth,innerHeight)/512)+1.25,duration:1200}) // celá zeměkoule na šířku displeje;
 const meze=()=>{$('in').setAttribute('aria-disabled',map.getZoom()>=map.getMaxZoom()-.01)};map.on('zoomend',meze);
});
