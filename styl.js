// Vzhled mapy Stopy legend nad daty OpenFreeMap (schéma OpenMapTiles)
const B={zem:'#FFFAF0',more:'#D6E6EA',breh:['#C6DCE2','#B5D0D8'],reka:'#B5D0D8',linka:'#3A3D44',hranice:'#B5A894',zelen:'#E9EBD6',mesto:'#F6ECDD',dum:'#EFE2CE',cesta:'#FFFFFF',okraj:'#E2CFB3',kolej:'#CFC3B0'};
const cs=['coalesce',['get','name:cs'],['get','name:latin'],['get','name']],z=(...s)=>['interpolate',['exponential',1.5],['zoom'],...s];
const L=(id,type,sl,paint,x={})=>({id,type,source:'m','source-layer':sl,paint,...x}),is=(k,...v)=>['match',['get',k],v,true,false];
const text=(id,sl,size,color,filter,x={})=>L(id,'symbol',sl,{'text-color':color,'text-halo-color':B.zem,'text-halo-width':1.6},{filter,layout:{'text-field':cs,'text-font':['Manrope Medium'],'text-size':size,'text-max-width':8,...x.layout},...(x.minzoom?{minzoom:x.minzoom}:{}),...(x.maxzoom?{maxzoom:x.maxzoom}:{})});
const HL=['motorway','trunk','primary'],VED=['secondary','tertiary'],MAL=['minor','service'];
const cesta=(id,tr,a,b,minzoom)=>[L(id+'-okraj','line','transportation',{'line-color':B.okraj,'line-width':z(minzoom,a+.6,18,b+3)},{filter:is('class',...tr),minzoom,layout:{'line-cap':'round','line-join':'round'}}),L(id,'line','transportation',{'line-color':B.cesta,'line-width':z(minzoom,a*.5,18,b)},{filter:is('class',...tr),minzoom:minzoom+1,layout:{'line-cap':'round','line-join':'round'}})];
window.STYL={version:8,projection:{type:'globe'},
 sources:{m:{type:'vector',url:'https://tiles.openfreemap.org/planet'}},
 layers:[{id:'zem',type:'background',paint:{'background-color':B.zem}},
  L('zastavba','fill','landuse',{'fill-color':B.mesto,'fill-opacity':z(7,.5,13,1)},{filter:is('class','residential','suburb','neighbourhood')}),
  L('zelen','fill','landcover',{'fill-color':B.zelen,'fill-opacity':z(6,.35,12,.8)},{filter:is('class','wood','grass')}),
  L('voda','fill','water',{'fill-color':B.more},{filter:['!=',['get','brunnel'],'tunnel']}),
  // více odstínů modré u břehu, linka se kreslí dovnitř vody
  ...[[14,0],[6.5,1]].map(([w,i])=>L('breh'+i,'line','water',{'line-color':B.breh[i],'line-width':z(2,w*.4,8,w),'line-offset':z(2,w*.2,8,w/2),'line-opacity':z(9,1,12,0)},{filter:['all',is('class','ocean'),['!=',['get','brunnel'],'tunnel']],maxzoom:12,layout:{'line-join':'round'}})),
  L('pobrezi','line','water',{'line-color':B.linka,'line-width':z(2,.6,8,1.1,14,1)},{filter:is('class','ocean')}),
  L('reky','line','waterway',{'line-color':B.reka,'line-width':z(6,.6,12,2,18,8)},{filter:is('class','river','canal','stream')}),
  L('domy','fill','building',{'fill-color':B.dum,'fill-outline-color':B.okraj},{minzoom:14}),
  L('koleje','line','transportation',{'line-color':B.kolej,'line-width':z(9,.5,18,2)},{filter:is('class','rail'),minzoom:9}),
  L('pesiny','line','transportation',{'line-color':B.okraj,'line-width':z(14,.7,18,2.4),'line-dasharray':[2,1.5]},{filter:is('class','path','track'),minzoom:14}),
  ...cesta('ulice',MAL,.8,11,12),...cesta('silnice',VED,.8,15,9),...cesta('hlavni',HL,.9,19,6),
  L('staty','line','boundary',{'line-color':B.hranice,'line-width':z(1,.5,6,1.4,12,2)},{filter:['all',['==',['get','admin_level'],2],['!=',['get','maritime'],1],['!=',['get','disputed'],1]],layout:{'line-join':'round'}}),
  text('nazev-ulice','transportation_name',z(14,11,18,14),B.linka,true,{minzoom:14,layout:{'symbol-placement':'line'}}),
  text('nazev-ctvrti','place',z(12,11,16,14),'#7A705F',is('class','suburb','quarter','neighbourhood'),{minzoom:12}),
  text('nazev-obce','place',z(9,11,14,15),B.linka,is('class','town','village'),{minzoom:8.5}),
  text('nazev-mesta','place',z(5,12,12,19),B.linka,is('class','city'),{minzoom:4.6}),
  text('nazev-zeme','place',z(2,11,6,18),B.linka,is('class','country'),{minzoom:2.2,maxzoom:8,layout:{'text-font':['Manrope SemiBold']}})]};
