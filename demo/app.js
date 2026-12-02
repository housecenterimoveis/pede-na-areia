/* Pede na Areia · demo — dados, estado compartilhado, ilustrações e sincronização */
(function(){
"use strict";
var KIOSK={name:"Quiosque Maré Alta",place:"Praia do Alto · Ubatuba",pix:"Mercado Pago"};
var DELIVERY_FEE=3;
var CATS=["Porções","Pratos","Lanches","Bebidas","Drinks","Sobremesas"];

/* arte: tipo de ilustração + cores */
var MENU=[
 {id:"isca",cat:"Porções",name:"Isca de peixe",desc:"500 g de pescada empanada, limão e molho tártaro. Serve 2 a 3.",price:69,art:["plate","#e9b44c","#d9952b"],recipe:{peixe:.5,oleo:.1,limao:.05}},
 {id:"camarao",cat:"Porções",name:"Camarão alho e óleo",desc:"400 g de camarão médio, alho dourado e salsinha.",price:98,art:["plate","#f08a5d","#e56b3d"],recipe:{camarao:.4,oleo:.05}},
 {id:"lula",cat:"Porções",name:"Lula à dorê",desc:"400 g de anéis de lula empanados, com limão.",price:79,art:["rings","#f3d08a","#e0b25a"],recipe:{lula:.4,oleo:.1,limao:.05}},
 {id:"calabresa",cat:"Porções",name:"Calabresa acebolada",desc:"Calabresa fatiada na chapa com cebola.",price:49,art:["plate","#b5452f","#8f3020"],recipe:{calabresa:.4}},
 {id:"batata",cat:"Porções",name:"Batata frita",desc:"Porção grande, sequinha e crocante.",price:36,art:["fries","#f4c542","#e0a91e"],recipe:{batata:.5,oleo:.1}},
 {id:"mandioca",cat:"Porções",name:"Mandioca frita",desc:"Com queijo coalho ralado por cima.",price:38,art:["fries","#f1dca0","#d8bd6d"],recipe:{mandioca:.5,oleo:.1}},
 {id:"bolinho",cat:"Porções",name:"Bolinho de bacalhau",desc:"12 unidades, feitos na hora.",price:54,art:["balls","#c98a3a","#a96d24"],recipe:{bacalhau:.25,oleo:.1}},
 {id:"casquinha",cat:"Porções",name:"Casquinha de siri",desc:"Unidade, gratinada com queijo.",price:22,art:["shell","#e9a15b","#c97d36"],recipe:{siri:.08}},
 {id:"peixe2",cat:"Pratos",name:"Peixe frito completo",desc:"Para 2: filé de peixe, arroz, feijão, salada e fritas.",price:149,art:["meal","#e9b44c","#7a4b2a"],recipe:{peixe:.6,arroz:.3,feijao:.25,batata:.3,oleo:.15}},
 {id:"moqueca",cat:"Pratos",name:"Moqueca de peixe",desc:"Para 2: moqueca caiçara, arroz e pirão.",price:169,art:["pot","#e5672f","#f2b134"],recipe:{peixe:.7,arroz:.3,dende:.05}},
 {id:"pf",cat:"Pratos",name:"PF de filé de peixe",desc:"Individual: filé, arroz, feijão e salada.",price:59,art:["meal","#f0c46a","#6b3f22"],recipe:{peixe:.25,arroz:.15,feijao:.12}},
 {id:"pastelcam",cat:"Lanches",name:"Pastel de camarão",desc:"Massa crocante, recheio cremoso.",price:18,art:["pastel","#efc066","#d9a13d"],recipe:{massa:1,camarao:.06,oleo:.03}},
 {id:"pastelq",cat:"Lanches",name:"Pastel de queijo",desc:"Mussarela derretida.",price:14,art:["pastel","#f3cf7a","#ddb04f"],recipe:{massa:1,oleo:.03}},
 {id:"milho",cat:"Lanches",name:"Milho verde",desc:"Espiga cozida com manteiga e sal.",price:12,art:["corn","#f6d046","#7fb24a"],recipe:{milho:1}},
 {id:"coalho",cat:"Lanches",name:"Queijo coalho",desc:"Espeto na brasa, com melaço opcional.",price:15,art:["skewer","#f2dc9b","#c58a3c"],recipe:{coalho:1}},
 {id:"coco",cat:"Bebidas",name:"Água de coco",desc:"No coco, bem gelada.",price:12,art:["coconut","#6aa84f","#f5f1e3"],recipe:{coco:1}},
 {id:"cerveja",cat:"Bebidas",name:"Cerveja lata",desc:"350 ml, trincando.",price:9,art:["can","#d9a521","#ffffff"],recipe:{cerveja:1,gelo:.2}},
 {id:"longneck",cat:"Bebidas",name:"Cerveja long neck",desc:"355 ml.",price:14,art:["bottle","#2f6b3a","#e9c46a"],recipe:{longneck:1,gelo:.2}},
 {id:"refri",cat:"Bebidas",name:"Refrigerante lata",desc:"350 ml. Cola, guaraná ou laranja.",price:7,art:["can","#c0392b","#ffffff"],recipe:{refri:1,gelo:.2}},
 {id:"agua",cat:"Bebidas",name:"Água mineral",desc:"500 ml, com ou sem gás.",price:5,art:["bottle","#7fc8e8","#ffffff"],recipe:{agua:1}},
 {id:"suco",cat:"Bebidas",name:"Suco natural",desc:"500 ml. Laranja, abacaxi com hortelã ou maracujá.",price:14,art:["glass","#f39c34","#7fb24a"],recipe:{fruta:.3,gelo:.2}},
 {id:"caipi",cat:"Drinks",name:"Caipirinha de limão",desc:"Cachaça artesanal de Paraty.",price:22,art:["glass","#cfe8a0","#4f9a3a"],recipe:{cachaca:.06,limao:.15,gelo:.3}},
 {id:"caipifruta",cat:"Drinks",name:"Caipifruta de maracujá",desc:"Cachaça ou vodka.",price:26,art:["glass","#f4c430","#9b6a1a"],recipe:{cachaca:.06,fruta:.15,gelo:.3}},
 {id:"caipiroska",cat:"Drinks",name:"Caipiroska de morango",desc:"Vodka e morango fresco.",price:28,art:["glass","#e8506a","#c8202e"],recipe:{vodka:.06,fruta:.15,gelo:.3}},
 {id:"batida",cat:"Drinks",name:"Batida de coco",desc:"Cremosa, com leite condensado.",price:24,art:["glass","#f7f1e1","#d9c9a3"],recipe:{cachaca:.05,gelo:.2}},
 {id:"acai",cat:"Sobremesas",name:"Açaí na tigela",desc:"500 ml com banana, granola e leite em pó.",price:25,art:["bowl","#5b2a5e","#f2c94c"],recipe:{acai:.5}},
 {id:"picole",cat:"Sobremesas",name:"Picolé de frutas",desc:"Limão, coco ou morango.",price:8,art:["popsicle","#f28fb0","#c96a3c"],recipe:{picole:1}}
];
var INSUMOS=[
 ["peixe","Filé de pescada","kg",9,6,20,38,"Peixaria do Itaguá"],
 ["camarao","Camarão médio","kg",4,4,12,72,"Peixaria do Itaguá"],
 ["lula","Lula em anéis","kg",3,2,8,54,"Peixaria do Itaguá"],
 ["siri","Carne de siri","kg",1.2,1,3,90,"Peixaria do Itaguá"],
 ["bacalhau","Bacalhau dessalgado","kg",1.5,1,4,95,"Atacadão Caraguá"],
 ["calabresa","Calabresa","kg",5,3,10,24,"Atacadão Caraguá"],
 ["batata","Batata pré-frita","kg",8,10,30,16,"Atacadão Caraguá"],
 ["mandioca","Mandioca","kg",6,5,15,8,"Hortifruti Ubatuba"],
 ["oleo","Óleo de soja","L",12,8,24,8,"Atacadão Caraguá"],
 ["arroz","Arroz","kg",10,5,20,6,"Atacadão Caraguá"],
 ["feijao","Feijão","kg",6,4,12,8,"Atacadão Caraguá"],
 ["dende","Azeite de dendê","L",1,0.5,2,28,"Atacadão Caraguá"],
 ["massa","Massa de pastel","un",60,40,150,0.8,"Atacadão Caraguá"],
 ["milho","Espiga de milho","un",30,20,60,2,"Hortifruti Ubatuba"],
 ["coalho","Espeto de queijo coalho","un",25,20,60,4,"Atacadão Caraguá"],
 ["coco","Coco verde","un",40,40,120,3.5,"Hortifruti Ubatuba"],
 ["cerveja","Cerveja lata 350 ml","un",96,96,288,3.6,"Distribuidora Litoral"],
 ["longneck","Cerveja long neck","un",36,24,96,6.2,"Distribuidora Litoral"],
 ["refri","Refrigerante lata","un",48,36,120,2.9,"Distribuidora Litoral"],
 ["agua","Água mineral 500 ml","un",48,36,120,1.2,"Distribuidora Litoral"],
 ["limao","Limão taiti","kg",4,3,10,5,"Hortifruti Ubatuba"],
 ["fruta","Frutas para suco e drink","kg",5,4,12,9,"Hortifruti Ubatuba"],
 ["cachaca","Cachaça artesanal","L",4,2,8,45,"Distribuidora Litoral"],
 ["vodka","Vodka","L",2,1.5,5,38,"Distribuidora Litoral"],
 ["gelo","Gelo em cubos","kg",40,40,120,1.5,"Gelo Tropical"],
 ["acai","Açaí","L",6,5,15,22,"Distribuidora Litoral"],
 ["picole","Picolé","un",30,20,60,2.5,"Distribuidora Litoral"]
];

/* ---------- utilidades ---------- */
function brl(v){return (v||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function pad(n,l){n=String(n);while(n.length<(l||2))n="0"+n;return n}
function hhmm(t){var d=new Date(t);return pad(d.getHours())+":"+pad(d.getMinutes())}
function rid(){return Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4)}
function num(v,u){var s=(Math.round(v*100)/100).toLocaleString("pt-BR",{maximumFractionDigits:2});return u?s+" "+u:s}

/* ---------- ilustrações (SVG) ---------- */
function rnd(seed){var s=0;for(var i=0;i<seed.length;i++)s=(s*31+seed.charCodeAt(i))>>>0;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function art(item){
 var a=item.art||["plate","#ccc","#999"],k=a[0],c1=a[1],c2=a[2],r=rnd(item.id),out="",i;
 var plate='<ellipse cx="60" cy="74" rx="46" ry="16" fill="#00000014"/><ellipse cx="60" cy="68" rx="46" ry="18" fill="#fff"/><ellipse cx="60" cy="68" rx="36" ry="13" fill="#f2f4f4"/>';
 if(k==="plate"||k==="balls"||k==="rings"){
  out+=plate;
  for(i=0;i<14;i++){var x=34+r()*52,y=58+r()*14;
   if(k==="balls")out+='<circle cx="'+x.toFixed(1)+'" cy="'+(y-3).toFixed(1)+'" r="6.5" fill="'+(i%2?c1:c2)+'"/>';
   else if(k==="rings")out+='<ellipse cx="'+x.toFixed(1)+'" cy="'+(y-3).toFixed(1)+'" rx="7" ry="5" fill="none" stroke="'+(i%2?c1:c2)+'" stroke-width="3.5"/>';
   else out+='<rect x="'+(x-7).toFixed(1)+'" y="'+(y-7).toFixed(1)+'" width="14" height="8" rx="4" transform="rotate('+(r()*60-30).toFixed(0)+' '+x.toFixed(1)+' '+y.toFixed(1)+')" fill="'+(i%2?c1:c2)+'"/>';}
  out+='<circle cx="84" cy="58" r="6" fill="#9ccc4a"/><circle cx="84" cy="58" r="3.5" fill="#d8ef9a"/>';
 } else if(k==="fries"){
  out+='<ellipse cx="60" cy="96" rx="30" ry="6" fill="#00000014"/>';
  for(i=0;i<9;i++){var fx=38+i*5.2;out+='<rect x="'+fx+'" y="'+(28+r()*12).toFixed(1)+'" width="5" height="44" rx="2" fill="'+(i%2?c1:c2)+'" transform="rotate('+(r()*16-8).toFixed(0)+' '+fx+' 70)"/>';}
  out+='<path d="M34 54 L86 54 L80 96 L40 96 Z" fill="#d6453d"/><path d="M34 54 L86 54 L84 62 L36 62 Z" fill="#b8352e"/><circle cx="60" cy="78" r="8" fill="#fff" opacity=".9"/>';
 } else if(k==="shell"){
  out+=plate+'<path d="M38 66 Q60 36 82 66 Q60 74 38 66Z" fill="'+c1+'"/><path d="M44 64 Q60 44 76 64" fill="none" stroke="'+c2+'" stroke-width="3"/><circle cx="56" cy="58" r="3" fill="#fff6" /><circle cx="64" cy="54" r="2.5" fill="#fff6"/>';
 } else if(k==="meal"){
  out+=plate+'<ellipse cx="46" cy="64" rx="14" ry="7" fill="#fbfaf5"/><ellipse cx="48" cy="72" rx="11" ry="5" fill="'+c2+'"/><rect x="60" y="56" width="26" height="10" rx="5" fill="'+c1+'" transform="rotate(-12 73 61)"/><circle cx="76" cy="73" r="5" fill="#7fb24a"/><circle cx="70" cy="76" r="4" fill="#e74c3c"/>';
 } else if(k==="pot"){
  out+='<ellipse cx="60" cy="88" rx="44" ry="10" fill="#00000014"/><path d="M18 56 Q60 50 102 56 L96 84 Q60 96 24 84 Z" fill="#5b4033"/><ellipse cx="60" cy="56" rx="42" ry="12" fill="'+c1+'"/>';
  for(i=0;i<6;i++)out+='<ellipse cx="'+(34+r()*52).toFixed(1)+'" cy="'+(52+r()*8).toFixed(1)+'" rx="7" ry="4" fill="#fbe3c8"/>';
  out+='<circle cx="46" cy="55" r="3" fill="'+c2+'"/><circle cx="72" cy="58" r="3" fill="#7fb24a"/><circle cx="62" cy="52" r="2.5" fill="#7fb24a"/>';
 } else if(k==="pastel"){
  out+='<ellipse cx="60" cy="88" rx="38" ry="8" fill="#00000014"/><path d="M22 78 L60 30 L98 78 Z" fill="'+c1+'" stroke="'+c2+'" stroke-width="4" stroke-linejoin="round"/>';
  for(i=0;i<8;i++)out+='<circle cx="'+(40+r()*40).toFixed(1)+'" cy="'+(56+r()*18).toFixed(1)+'" r="2" fill="'+c2+'" opacity=".6"/>';
 } else if(k==="corn"){
  out+='<ellipse cx="60" cy="96" rx="20" ry="5" fill="#00000014"/><path d="M48 92 Q30 60 44 30 L52 92Z" fill="'+c2+'"/><path d="M72 92 Q90 60 76 30 L68 92Z" fill="'+c2+'"/><rect x="48" y="22" width="24" height="70" rx="12" fill="'+c1+'"/>';
  for(i=0;i<6;i++)for(var j=0;j<3;j++)out+='<circle cx="'+(54+j*6)+'" cy="'+(30+i*10)+'" r="2.4" fill="#e8b92c"/>';
 } else if(k==="skewer"){
  out+='<line x1="30" y1="96" x2="90" y2="24" stroke="#b7865a" stroke-width="3"/><rect x="44" y="40" width="30" height="34" rx="6" fill="'+c1+'" transform="rotate(40 59 57)"/><path d="M46 52 L70 66" stroke="'+c2+'" stroke-width="4" opacity=".7"/><path d="M50 44 L74 58" stroke="'+c2+'" stroke-width="4" opacity=".7"/>';
 } else if(k==="coconut"){
  out+='<ellipse cx="60" cy="98" rx="30" ry="6" fill="#00000014"/><circle cx="60" cy="66" r="32" fill="'+c1+'"/><path d="M36 50 Q60 36 84 50" fill="none" stroke="#4e8a37" stroke-width="3"/><ellipse cx="60" cy="40" rx="14" ry="6" fill="'+c2+'"/><rect x="62" y="10" width="4" height="34" rx="2" fill="#e85a7a" transform="rotate(14 64 27)"/><circle cx="48" cy="72" r="6" fill="#ffffff33"/>';
 } else if(k==="can"){
  out+='<ellipse cx="60" cy="98" rx="20" ry="5" fill="#00000014"/><rect x="42" y="28" width="36" height="68" rx="6" fill="'+c1+'"/><rect x="42" y="28" width="36" height="7" rx="3" fill="#cfd6d8"/><rect x="42" y="89" width="36" height="7" rx="3" fill="#cfd6d8"/><rect x="47" y="50" width="26" height="22" rx="3" fill="'+c2+'" opacity=".9"/><rect x="47" y="36" width="5" height="52" fill="#ffffff33"/>';
 } else if(k==="bottle"){
  out+='<ellipse cx="60" cy="98" rx="16" ry="4" fill="#00000014"/><path d="M54 14 h12 v20 q12 8 12 22 v38 q0 4 -4 4 h-28 q-4 0 -4 -4 v-38 q0 -14 12 -22z" fill="'+c1+'"/><rect x="48" y="60" width="24" height="18" rx="2" fill="'+c2+'"/><rect x="53" y="10" width="14" height="6" rx="2" fill="#c9a227"/><rect x="50" y="40" width="4" height="50" fill="#ffffff40"/>';
 } else if(k==="glass"){
  out+='<ellipse cx="60" cy="98" rx="22" ry="5" fill="#00000014"/><path d="M38 30 L82 30 L76 96 L44 96 Z" fill="#e8f4f8" opacity=".9"/><path d="M40 46 L80 46 L76 94 L44 94 Z" fill="'+c1+'"/>';
  for(i=0;i<4;i++)out+='<rect x="'+(46+r()*22).toFixed(1)+'" y="'+(50+r()*30).toFixed(1)+'" width="9" height="9" rx="2" fill="#ffffff70"/>';
  out+='<circle cx="80" cy="34" r="10" fill="'+c2+'"/><circle cx="80" cy="34" r="6" fill="#ffffff55"/><rect x="62" y="14" width="3" height="40" rx="1.5" fill="#333" transform="rotate(12 63 34)"/>';
 } else if(k==="bowl"){
  out+='<ellipse cx="60" cy="96" rx="36" ry="6" fill="#00000014"/><path d="M22 58 Q60 110 98 58 Z" fill="#fff"/><ellipse cx="60" cy="58" rx="38" ry="10" fill="'+c1+'"/>';
  out+='<circle cx="46" cy="55" r="6" fill="'+c2+'"/><circle cx="50" cy="55" r="3" fill="#fff3c4"/><circle cx="62" cy="54" r="6" fill="'+c2+'"/><circle cx="66" cy="54" r="3" fill="#fff3c4"/>';
  for(i=0;i<10;i++)out+='<circle cx="'+(70+r()*18).toFixed(1)+'" cy="'+(52+r()*8).toFixed(1)+'" r="2" fill="#c98a3a"/>';
 } else if(k==="popsicle"){
  out+='<rect x="56" y="70" width="8" height="28" rx="4" fill="'+c2+'"/><rect x="40" y="18" width="40" height="60" rx="18" fill="'+c1+'"/><rect x="46" y="26" width="6" height="40" rx="3" fill="#ffffff55"/>';
 }
 var bgs={"Porções":"#fdf1dc","Pratos":"#fde8dc","Lanches":"#fff4d6","Bebidas":"#e3f3f6","Drinks":"#eef6e2","Sobremesas":"#f6e6f3"};
 return '<svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+esc(item.name)+'"><rect width="120" height="110" fill="'+(bgs[item.cat]||"#eee")+'"/>'+out+'</svg>';
}

/* ---------- estado ---------- */
var KEY="pna_state_v2", PHOTO="pna_photo_";
function seed(){
 var now=Date.now(),st={v:2,kiosk:KIOSK,menu:MENU.map(function(m){return {id:m.id,available:true,price:m.price}}),
  insumos:INSUMOS.map(function(x){return {id:x[0],name:x[1],unit:x[2],qty:x[3],min:x[4],ideal:x[5],cost:x[6],forn:x[7]}}),
  compras:[{id:rid(),at:now-86400000*2,forn:"Distribuidora Litoral",items:[["cerveja",192,3.6],["refri",72,2.9],["gelo",80,1.5]],status:"recebida"},
           {id:rid(),at:now-86400000,forn:"Peixaria do Itaguá",items:[["peixe",15,38],["camarao",8,72]],status:"recebida"}],
  orders:[],seq:100,day:new Date().toDateString()};
 var sample=[["Juliana",3,[["coco",2],["batata",1]],"retirar","entregue",95],["Rafael",7,[["cerveja",6],["isca",1]],"entregar","entregue",80],
  ["Marcos",1,[["peixe2",1],["refri",2]],"entregar","entregue",62],["Bia",5,[["acai",2]],"retirar","entregue",45],
  ["Carla",9,[["caipi",2],["pastelcam",3]],"retirar","entregue",30],["Diego",2,[["camarao",1],["longneck",4]],"entregar","preparo",12],
  ["Fernanda",4,[["coco",1],["milho",2],["coalho",1]],"retirar","pronto",6],["Paulo",6,[["cerveja",4],["calabresa",1]],"entregar","novo",1]];
 var nm=["Ana","Bruno","Camila","Daniel","Eduarda","Felipe","Gabi","Henrique","Isa","João","Larissa","Mateus","Nina","Otávio","Patrícia","Rodrigo","Sofia","Thiago","Vera","Lucas"];
 var combos=[[["coco",2]],[["cerveja",4],["batata",1]],[["isca",1],["cerveja",3]],[["peixe2",1],["refri",2]],[["acai",1]],[["caipi",2]],[["pastelcam",2],["coco",1]],[["camarao",1],["longneck",2]],
  [["milho",2],["agua",2]],[["moqueca",1],["suco",2]],[["calabresa",1],["cerveja",6]],[["coalho",2],["refri",1]],[["lula",1],["caipifruta",2]],[["pf",1],["suco",1]],[["mandioca",1],["cerveja",2]],[["picole",3]],[["bolinho",1],["batida",2]],[["casquinha",2],["caipiroska",1]]];
 var d9=new Date();d9.setHours(9,0,0,0);var startT=d9.getTime(),span=Math.max(3600000,now-20*60000-startT);if(now<startT+3600000){startT=now-3600000;span=3000000}
 for(var k=0;k<38;k++){var cb=combos[Math.floor(Math.random()*combos.length)];var at=startT+span*(k/38)+Math.random()*300000;
  var its=cb.map(function(p){return [p[0],p[1],priceOf(st,p[0])]}),sb=its.reduce(function(a,b){return a+b[1]*b[2]},0),md=Math.random()<.35?"entregar":"retirar",fe=md==="entregar"?DELIVERY_FEE:0;
  st.orders.push({id:rid(),n:++st.seq,mesa:1+Math.floor(Math.random()*20),name:nm[Math.floor(Math.random()*nm.length)],items:its,fee:fe,total:sb+fe,mode:md,status:"entregue",pager:0,at:at,paidAt:at,readyAt:at+(7+Math.random()*12)*60000,src:"seed"});}
 sample=sample.slice(5);
 sample.forEach(function(s,i){var items=s[2].map(function(p){return [p[0],p[1],priceOf(st,p[0])]});var sub=items.reduce(function(a,b){return a+b[1]*b[2]},0),fee=s[3]==="entregar"?DELIVERY_FEE:0;
  st.orders.push({id:rid(),n:++st.seq,mesa:s[1],name:s[0],items:items,fee:fee,total:sub+fee,mode:s[3],status:s[4],pager:s[4]==="preparo"?2:s[4]==="pronto"?5:0,at:now-s[5]*60000,src:"seed"});});
 return st;
}
function priceOf(st,id){var m=st.menu.find(function(x){return x.id===id});return m?m.price:0}
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===2&&s.day===new Date().toDateString())return s}catch(e){}var f=seed();try{localStorage.setItem(KEY,JSON.stringify(f))}catch(e){}return f}
var S=load(), listeners=[], bc=null;
try{bc=new BroadcastChannel("pna")}catch(e){}
function save(silent){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){} if(bc)try{bc.postMessage("sync")}catch(e){} if(!silent)emit()}
function emit(){listeners.forEach(function(f){try{f()}catch(e){console.error(e)}})}
function reload(){S=load();emit()}
if(bc)bc.onmessage=function(){reload()};
window.addEventListener("storage",function(e){if(e.key===KEY)reload()});

function item(id){var base=MENU.find(function(m){return m.id===id});var st=S.menu.find(function(m){return m.id===id})||{};return base?Object.assign({},base,st):null}
function items(){return MENU.map(function(m){return item(m.id)})}
function insumo(id){return S.insumos.find(function(x){return x.id===id})}
/* item esgota quando falta insumo para 1 unidade, ou quando o quiosque desliga */
function canMake(id,qty){var m=item(id);if(!m||!m.available)return false;qty=qty||1;
 for(var k in m.recipe){var ins=insumo(k);if(ins&&ins.qty<m.recipe[k]*qty-1e-9)return false}return true}
function photo(id){try{return localStorage.getItem(PHOTO+id)}catch(e){return null}}
function setPhoto(id,data){try{if(data)localStorage.setItem(PHOTO+id,data);else localStorage.removeItem(PHOTO+id);save()}catch(e){alertBox("Não foi possível guardar a foto neste aparelho (memória cheia).")}}
/* fotos reais: Wikimedia Commons, licenças livres para uso comercial (créditos em creditos.html). Se a foto não carregar, fica a ilustração. */
var PHOTOS={
"isca": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Sma%C5%BEen%C3%A9_kap%C5%99%C3%AD_hranolky.jpg/330px-Sma%C5%BEen%C3%A9_kap%C5%99%C3%AD_hranolky.jpg",
"https://commons.wikimedia.org/wiki/File:Sma%C5%BEen%C3%A9_kap%C5%99%C3%AD_hranolky.jpg",
"Benreis",
"CC BY-SA 4.0",
"Smažené kapří hranolky.jpg"
],
"camarao": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Fried_shrimp_variations.jpg/330px-Fried_shrimp_variations.jpg",
"https://commons.wikimedia.org/wiki/File:Fried_shrimp_variations.jpg",
"Rachmaninoff",
"CC BY-SA 4.0",
"Fried shrimp variations.jpg"
],
"lula": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Fried_Calamari_Rings.jpg/330px-Fried_Calamari_Rings.jpg",
"https://commons.wikimedia.org/wiki/File:Fried_Calamari_Rings.jpg",
"Maksym Kozlenko",
"CC BY-SA 4.0",
"Fried Calamari Rings.jpg"
],
"batata": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Homemade_French_Fries_with_Fried_Egg.png/330px-Homemade_French_Fries_with_Fried_Egg.png.png",
"https://commons.wikimedia.org/wiki/File:Homemade_French_Fries_with_Fried_Egg.png",
"Horacio Cambeiro",
"CC BY-SA 3.0",
"Homemade French Fries with Fried Egg.png"
],
"mandioca": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Mandioca_frita_en_restaurante_de_Argentina.jpg/330px-Mandioca_frita_en_restaurante_de_Argentina.jpg",
"https://commons.wikimedia.org/wiki/File:Mandioca_frita_en_restaurante_de_Argentina.jpg",
"Horacio Cambeiro",
"CC BY-SA 3.0",
"Mandioca frita en restaurante de Argentina.jpg"
],
"bolinho": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Bolinho_de_bacalhau.jpg/330px-Bolinho_de_bacalhau.jpg",
"https://commons.wikimedia.org/wiki/File:Bolinho_de_bacalhau.jpg",
"GostinhoDeBrasil",
"CC BY 3.0",
"Bolinho de bacalhau.jpg"
],
"casquinha": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Casquinha_de_siri.jpg/330px-Casquinha_de_siri.jpg",
"https://commons.wikimedia.org/wiki/File:Casquinha_de_siri.jpg",
"Fabricio Zuardi",
"CC BY 2.0",
"Casquinha de siri.jpg"
],
"peixe2": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Grilled_Fish_with_Wild_Greens.jpg/330px-Grilled_Fish_with_Wild_Greens.jpg",
"https://commons.wikimedia.org/wiki/File:Grilled_Fish_with_Wild_Greens.jpg",
"Christin568",
"CC BY-SA 4.0",
"Grilled Fish with Wild Greens.jpg"
],
"moqueca": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Moqueca.jpg/330px-Moqueca.jpg",
"https://commons.wikimedia.org/wiki/File:Moqueca.jpg",
"BR",
"CC BY-SA 4.0",
"Moqueca.jpg"
],
"pastelcam": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Pastel_de_Bacalhau.jpg/330px-Pastel_de_Bacalhau.jpg",
"https://commons.wikimedia.org/wiki/File:Pastel_de_Bacalhau.jpg",
"T Chu",
"CC BY 2.0",
"Pastel de Bacalhau.jpg"
],
"milho": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Boiled_corn_on_a_white_plate.jpg/330px-Boiled_corn_on_a_white_plate.jpg",
"https://commons.wikimedia.org/wiki/File:Boiled_corn_on_a_white_plate.jpg",
"TudorTulok",
"CC BY-SA 4.0",
"Boiled corn on a white plate.jpg"
],
"coco": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Coconut_Drink%2C_Pangandaran.JPG/330px-Coconut_Drink%2C_Pangandaran.JPG",
"https://commons.wikimedia.org/wiki/File:Coconut_Drink%2C_Pangandaran.JPG",
"Crisco 1492",
"CC BY-SA 3.0",
"Coconut Drink, Pangandaran.JPG"
],
"cerveja": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/A_glass_of_cloudy_unfiltered_beer-_fascinating%21_%2827798855532%29.jpg/330px-A_glass_of_cloudy_unfiltered_beer-_fascinating%21_%2827798855532%29.jpg",
"https://commons.wikimedia.org/wiki/File:A_glass_of_cloudy_unfiltered_beer-_fascinating%21_%2827798855532%29.jpg",
"shankar s.",
"CC BY 2.0",
"A glass of cloudy unfiltered beer- fascinating! (27798855532).jpg"
],
"caipi": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Caipirinha_with_lime.jpg/330px-Caipirinha_with_lime.jpg",
"https://commons.wikimedia.org/wiki/File:Caipirinha_with_lime.jpg",
"rawpixel.com",
"CC0",
"Caipirinha with lime.jpg"
],
"caipiroska": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Caipiroska.JPG/330px-Caipiroska.JPG",
"https://commons.wikimedia.org/wiki/File:Caipiroska.JPG",
"Guitardemon666",
"Domínio público",
"Caipiroska.JPG"
],
"suco": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Orange_juice_1_edit1.jpg/330px-Orange_juice_1_edit1.jpg",
"https://commons.wikimedia.org/wiki/File:Orange_juice_1_edit1.jpg",
"USDA",
"Domínio público",
"Orange juice 1 edit1.jpg"
],
"acai": [
"https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/A%C3%A7a%C3%AD_bowl_1_2018-07-07.jpg/330px-A%C3%A7a%C3%AD_bowl_1_2018-07-07.jpg",
"https://commons.wikimedia.org/wiki/File:A%C3%A7a%C3%AD_bowl_1_2018-07-07.jpg",
"FASTILY",
"CC BY-SA 4.0",
"Açaí bowl 1 2018-07-07.jpg"
]
};
function img(m){var p=photo(m.id);if(p)return '<img src="'+p+'" alt="'+esc(m.name)+'">';var f=PHOTOS[m.id];return f?art(m)+'<img src="'+f[0]+'" alt="'+esc(m.name)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer" style="position:absolute;inset:0" onerror="this.remove()">':art(m)}
function alertBox(t){var d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},4000)}

function consume(order,sign){order.items.forEach(function(it){var m=MENU.find(function(x){return x.id===it[0]});if(!m)return;
 for(var k in m.recipe){var ins=insumo(k);if(ins)ins.qty=Math.max(0,Math.round((ins.qty-sign*m.recipe[k]*it[1])*1000)/1000)}})}

/* cria pedido com preços do "servidor" (aqui, da tabela) */
function createOrder(o){
 var its=o.items.map(function(p){return [p[0],p[1],priceOf(S,p[0])]});
 var sub=its.reduce(function(a,b){return a+b[1]*b[2]},0),fee=o.mode==="entregar"?DELIVERY_FEE:0;
 var used={};S.orders.forEach(function(x){used[x.n]=1});var nn;do{nn=110+Math.floor(Math.random()*890)}while(used[nn]);
 var ord={id:o.id||rid(),n:nn,mesa:o.mesa,name:o.name||"Cliente",items:its,fee:fee,total:sub+fee,mode:o.mode,status:"aguardando",pager:0,at:Date.now(),src:o.src||"local"};
 return ord;
}
function addPaid(ord,fromRemote){
 if(S.orders.some(function(x){return x.id===ord.id}))return;
 ord.status="novo";ord.n=ord.n||++S.seq;if(ord.n>S.seq)S.seq=ord.n;ord.paidAt=Date.now();
 consume(ord,1);S.orders.push(ord);save();
 if(!fromRemote)remote.send({t:"order",o:ord});
}
var RANK={aguardando:0,novo:1,preparo:2,pronto:3,entregue:4,cancelado:5};
function setStatus(id,status,pager,fromRemote){
 var o=S.orders.find(function(x){return x.id===id});if(!o)return;
 if(fromRemote&&(RANK[status]||0)<=(RANK[o.status]||0))return;
 o.status=status;if(pager!=null)o.pager=pager;if(status==="pronto")o.readyAt=Date.now();
 if(status==="cancelado")consume(o,-1);
 save();if(!fromRemote)remote.send({t:"status",id:id,s:status,p:o.pager});
}

/* ---------- sincronização entre aparelhos (opcional, via ntfy.sh) ---------- */
var TOPIC="pedenaareia-demo-7f3k9q2m";
var remote={state:"off",es:null,cb:[],
 start:function(){var self=this;if(this.es||!window.EventSource||!window.fetch)return;
  try{this.state="connecting";this.es=new EventSource("https://ntfy.sh/"+TOPIC+"/sse?since=30m");
   this.es.onopen=function(){self.state="on";self.notify()};
   this.es.onerror=function(){self.state="off";self.notify()};
   this.es.onmessage=function(ev){try{var d=JSON.parse(ev.data);if(d.event!=="message")return;var m=JSON.parse(d.message);self.receive(m)}catch(e){}};
  }catch(e){this.state="off"}this.notify()},
 send:function(m){if(!window.fetch)return;try{fetch("https://ntfy.sh/"+TOPIC,{method:"POST",body:JSON.stringify(m)}).catch(function(){})}catch(e){}},
 receive:function(m){
  if(m.t==="order"&&m.o){addPaid(m.o,true);if(remote.onOrder)remote.onOrder(m.o)}
  else if(m.t==="status"){var o=S.orders.find(function(x){return x.id===m.id});if(o&&o.status!==m.s)setStatus(m.id,m.s,m.p,true)}
  else if(m.t==="reset"){/* ignorado */}
 },
 notify:function(){this.cb.forEach(function(f){try{f()}catch(e){}})}
};

/* ---------- som ---------- */
var actx=null;
function beep(n,f){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();for(var k=0;k<(n||2);k++){var o=actx.createOscillator(),g=actx.createGain();o.frequency.value=f||880;o.connect(g);g.connect(actx.destination);var t=actx.currentTime+k*.35;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.25);o.start(t);o.stop(t+.3)}}catch(e){}
 try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}
function unlockAudio(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==="suspended")actx.resume()}catch(e){}}
document.addEventListener("pointerdown",unlockAudio,{once:true});

window.PNA={PHOTOS:PHOTOS,KIOSK:KIOSK,CATS:CATS,MENU:MENU,DELIVERY_FEE:DELIVERY_FEE,get S(){return S},brl:brl,esc:esc,pad:pad,hhmm:hhmm,num:num,rid:rid,
 art:art,img:img,item:item,items:items,insumo:insumo,canMake:canMake,photo:photo,setPhoto:setPhoto,priceOf:function(id){return priceOf(S,id)},
 save:save,on:function(f){listeners.push(f)},createOrder:createOrder,addPaid:addPaid,setStatus:setStatus,consume:consume,
 reset:function(){try{Object.keys(localStorage).forEach(function(k){if(k===KEY)localStorage.removeItem(k)})}catch(e){}S=seed();save()},
 remote:remote,beep:beep,toast:alertBox};
})();
