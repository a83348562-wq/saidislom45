const W=(()=>{const T=THREE,R=new T.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true});
const scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.1,300);scene.background=new T.Color();scene.fog=new T.Fog(0,4,40);
const amb=new T.HemisphereLight(0xaaaaff,0x221111,.55),lamp=new T.PointLight(0xfff0d0,1,22),torches=[0,1,2,3].map(()=>new T.PointLight(0xffaa44,1,14));scene.add(amb,lamp,...torches);
const resize=()=>{R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};addEventListener('resize',resize);resize();
const box=new T.BoxGeometry(1,1,1),ball=new T.SphereGeometry(.5,12,8),cone=new T.ConeGeometry(.5,1,8);
const M=(c,o={})=>new T.MeshLambertMaterial({color:c,...o}),glow=c=>new T.MeshBasicMaterial({color:c});
const add=(p,g,m,sx,sy,sz,x,y,z)=>{const o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o};
function person(color,weapon,hat,mask){const g=new T.Group(),m=M(color),skin=M(0xe0ac7e),d=M(0x222228);
add(g,box,m,.6,.7,.35,0,1.05,0);add(g,ball,skin,.42,.42,.42,0,1.65,0);g.legs=[-.16,.16].map(x=>add(g,box,d,.22,.7,.24,x,.36,0));
for(const x of[-.42,.42])add(g,box,m,.18,.65,.2,x,1.05,0);for(const x of[-.09,.09])add(g,ball,d,.06,.06,.06,x,1.68,.2);
if(hat)add(g,cone,hat==1?M(0x6b3fa0):M(0xd4a63a),.6,hat==1?.55:.25,.6,0,1.95,0);if(mask)add(g,box,d,.4,.14,.1,0,1.58,.19);
if(weapon!=null)g.blade=add(g,box,glow(weapon),.08,.08,1.1,.48,.8,.5);return g}
function foe(shape,color){const g=new T.Group(),m=M(color),eye=glow(0xff3333);
if(shape=='h'){g.add(person(color,0x999999,0,1))}else if(shape=='s'){add(g,ball,m,1,.6,1.1,0,.5,0);for(let i=0;i<8;i++){const l=add(g,box,m,.8,.08,.08,(i<4?-.7:.7),.4,(i%4)*.3-.45);l.rotation.z=i<4?.5:-.5}}
else if(shape=='g'){add(g,box,m,1.2,1.2,.8,0,1.3,0);add(g,box,m,.6,.5,.6,0,2.2,0);for(const x of[-.85,.85])add(g,box,m,.4,1.3,.4,x,1.2,0);for(const x of[-.35,.35])add(g,box,m,.45,.7,.5,x,.35,0)}
else{g.add(new T.Mesh(cone,M(color,{transparent:true,opacity:.6})));g.children[0].scale.set(1.2,2,1.2);g.children[0].position.y=1.2}
const y=shape=='s'?.6:shape=='g'?2.25:shape=='p'?1.7:1.68,z=shape=='s'?.55:shape=='g'?.32:shape=='p'?.45:.25;for(const x of[-.13,.13])add(g,ball,eye,.1,.1,.1,x,y,z);return g}
function chest(c){const g=new T.Group();add(g,box,M(0x6b4320),1,.6,.7,0,.3,0);add(g,box,M(c),1.05,.22,.75,0,.7,0);add(g,box,glow(c),.15,.25,.1,0,.5,.38);return g}
return{T,R,scene,cam,amb,lamp,torches,box,ball,cone,M,glow,add,person,foe,chest}})();
