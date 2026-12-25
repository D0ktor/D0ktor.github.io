function plannerCase(){
 const section=document.querySelector('#project .project-story');
 if(!section)return;
 const en=localStorage.lang==='en';
 let card=document.querySelector('#planner-case');
 if(card&&card.dataset.lang===String(en))return;
 if(!card){
 card=document.createElement('div');card.id='planner-case';
 card.style.cssText='margin:5vw auto 0;padding:clamp(22px,4vw,70px);background:#20251e;color:#f5f3ed;border-radius:22px;display:flex;flex-wrap:wrap;gap:32px;align-items:center;justify-content:space-between;width:90%;position:relative;z-index:2';
 section.after(card)}
 card.dataset.lang=String(en);
 card.innerHTML='<div style="flex:1 1 320px"><small style="color:#c3df87">02 / HTML · CSS · JAVASCRIPT</small><h3 style="font-size:clamp(38px,5vw,86px);margin:14px 0">'+(en?'Planner':'Планер')+'</h3><p style="max-width:48ch">'+(en?'Filter tasks and track progress. Your list stays in this browser.':'Составьте список дел, отметьте выполненные и следите за прогрессом. Задачи сохраняются в вашем браузере.')+'</p></div><a style="border-radius:50px;padding:17px 24px;background:#c3df87;color:#20251e;font-weight:600" href="/planner/">'+(en?'Try planner':'Открыть планер')+' ↗</a>';
}
window.addEventListener('load',plannerCase);
document.addEventListener('click',()=>setTimeout(plannerCase,150));
