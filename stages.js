(()=>{
const wait=()=>new Promise(r=>{const t=setInterval(()=>{if(window.__cab&&window.__cab.scene&&window.__cab.scene.children.length>5){clearInterval(t);r(window.__cab)}},200)});
wait().then(cab=>{
 const S=cab.scene,R=cab.renderer;let root=null;S.traverse(o=>{if(o.name==='DoorPivot'&&!root){let p=o;while(p.parent&&p.parent!==S)p=p.parent;root=p}});
 const meshes=[];root.traverse(o=>{if(o.isMesh){let p=o,w=false;while(p){if(p.userData&&p.userData.kind==='wires'){w=true;break}if(/^W/.test(p.name||'')&&p.userData&&p.userData.id){w=true;break}p=p.parent}meshes.push({m:o,w})}});
 const Mat=meshes[0].m.material.constructor; // MeshStandard-like
 const C=(c,o)=>{const m=meshes[0].m.material.clone();m.map=null;m.normalMap=null;m.roughnessMap=null;m.metalnessMap=null;m.emissiveMap=null;m.color.set(c);m.emissive&&m.emissive.set(o?c:0);m.emissiveIntensity=o?1:0;m.metalness=0;m.roughness=1;return m};
 const ghost=C('#f4f6f2');ghost.transparent=true;ghost.opacity=.18;ghost.depthWrite=false;
 const paper=C('#fbfbf8');
 const wireHot=C('#f0807a',1),wireCold=C('#7ea6f4',1);
 // edges
 const LS=(()=>{let L=null;S.traverse(o=>{if(o.isLineSegments&&!L)L=o.constructor});return L})();
 const edges=[];
 meshes.forEach(({m,w},k)=>{const g=m.geometry;if(!g||w||!g.attributes.position||g.attributes.position.count>60000)return;
   try{const EG=window.__EG;}catch(e){}});
 const stage=document.createElement('div');
 stage.innerHTML=`<style>#stg{position:fixed;left:50%;bottom:118px;transform:translateX(-50%);z-index:20;display:flex;gap:4px;background:#fffffff0;border:1px solid #dde1dc;border-radius:999px;padding:5px;box-shadow:0 8px 30px #0001;font:10px Arial;letter-spacing:1.4px}#stg button{border:0;background:none;padding:9px 16px;border-radius:999px;color:#6d7772}#stg button.on{background:#252e30;color:#fff}#stg i{font-style:normal;opacity:.5;margin-right:6px}body.cad #scene{background:#fbfbf8}</style><div id="stg"><button data-s=0><i>01</i>ЧЕРТЁЖ</button><button data-s=1><i>02</i>СХЕМА</button><button data-s=2><i>03</i>ВЫЛЕТ</button><button data-s=3><i>04</i>РЕНДЕР</button><button data-s=9>▶ АВТО</button></div>`;
 document.body.appendChild(stage);
 const orig=new Map(meshes.map(x=>[x.m,x.m.material]));
 const exp0=R.toneMappingExposure;
 let cur=-1,auto=null;
 function set(s){cur=s;document.querySelectorAll('#stg button').forEach(b=>b.classList.toggle('on',+b.dataset.s===s||(b.dataset.s==='9'&&auto)));
  document.body.classList.toggle('cad',s<2);
  meshes.forEach(({m,w})=>{
   if(s===0)m.material=w?ghost:paper;
   else if(s===1)m.material=w?(m.id%3?wireHot:wireCold):ghost;
   else m.material=orig.get(m);
   m.castShadow=s>1;});
  edges.forEach(e=>e.visible=s<2);
  R.shadowMap.needsUpdate=true;
  cab.setExplode(s===2?1:0);
  window.dispatchEvent(new Event('resize'));
  cab.renderer.render(cab.scene,cab.camera);
 }
 window.__cabStage=set;
 stage.querySelectorAll('button').forEach(b=>b.onclick=()=>{const v=+b.dataset.s;if(v===9){if(auto){clearInterval(auto);auto=null;set(cur)}else{let i=0;set(0);auto=setInterval(()=>{i=(i+1)%4;set(i)},3800);set(0)}}else{if(auto){clearInterval(auto);auto=null}set(v)}});
 // keep rendering while stage active
 (function loop(){requestAnimationFrame(loop);if(cur>=0&&cur<2)cab.renderer.render(cab.scene,cab.camera)})();
 // build edge lines using the scene's line class + EdgesGeometry ctor if present
 const EG=(()=>{for(const k in window)return null})();
 set(new URLSearchParams(location.search).has('cad')?0:3);
 auto=null;stage.querySelector('[data-s="9"]').click();
});
})();
