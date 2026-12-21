'use strict';
const one=(selector,root=document)=>root.querySelector(selector);
const all=(selector,root=document)=>[...root.querySelectorAll(selector)];
const modal=one('#zoom');
for(const shot of all('.shot'))shot.addEventListener('click',()=>{
 const pic=one('img',shot), big=one('img',modal);
 big.src=pic.src;big.alt=pic.alt;
 modal.showModal();
});
modal.addEventListener('click',e=>{if(e.target.tagName!=='IMG')modal.close()});
function gallery(root,items,controls){
 const pic=one('.shot img',root),caption=one('.caption',root);
 let selected=0;
 function choose(i){
  selected=(i+items.length)%items.length;
  controls.forEach((button,n)=>button.setAttribute('aria-pressed',String(n===selected)));
  const [name,title,copy]=items[selected];
  if(caption)caption.textContent=copy;
  pic.classList.remove('move');
  pic.alt=title;pic.src='media/'+name+'.webp?v=1112';
  requestAnimationFrame(()=>requestAnimationFrame(()=>pic.classList.add('move')));
 }
 controls.forEach((b,i)=>b.onclick=()=>choose(i));
 for(const b of all('[data-dir]',root))b.onclick=()=>choose(selected+Number(b.dataset.dir));
 root.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();choose(selected+(e.key==='ArrowLeft'?-1:1));controls[selected].focus({preventScroll:true});
  }
 });
}
const view=one('.presentation');
const slides=view.dataset.images.split(',').map((file,i)=>[file,view.dataset.labels.split(',')[i]]);
const tabs=slides.map((slide,i)=>{
 const b=document.createElement('button');b.textContent=slide[1];b.setAttribute('aria-pressed',String(!i));
 one('.tabs',view).append(b);return b;
});
gallery(view,slides,tabs);
gallery(one('#client'),[
 ['modules','Module im Pollo-Menü','Wechsle zwischen Kacheln und einer kompakten Liste für alle 39 Module.'],
 ['hud','HUD bearbeiten','Ordne deine Anzeigen schon vor dem Spiel an. Im Editor kannst du Änderungen rückgängig machen.'],
 ['looks','Elytra-Vorschau in der Garderobe','Unter Capes → Elytra siehst du die 31 Motive. Fahre für die Vorschau mit der Maus über ein Design.'],
 ['emotes','Emote-Rad mit acht Animationen','Drücke B für das Emote-Rad und X zum Beenden. Vier der acht Emotes laufen beim Gehen weiter.']
],all('[data-slide]'));
one('#copy').onclick=async e=>{
 const b=e.currentTarget,cmd=one('.cmd code');
 try{await navigator.clipboard.writeText(cmd.textContent);b.textContent='Kopiert ✓'}
 catch{const r=document.createRange();r.selectNodeContents(cmd);const s=window.getSelection();s.removeAllRanges();s.addRange(r);b.textContent='Markiert'}
 setTimeout(()=>b.textContent='Kopieren',2000);
};
