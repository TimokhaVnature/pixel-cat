const $ = id => document.getElementById(id);
const defaults = {name:"Мурзик",coins:100,hunger:85,mood:90,energy:70,clean:95,xp:0,level:1};
let state = {...defaults, ...(JSON.parse(localStorage.getItem("pixelCatSave") || "{}"))};
const clamp = n => Math.max(0, Math.min(100, n));
function save(){localStorage.setItem("pixelCatSave",JSON.stringify(state));}
function render(){
  $("petName").textContent=state.name; $("coins").textContent=state.coins;
  $("level").textContent=state.level; $("levelFoot").textContent=state.level; $("xp").textContent=state.xp;
  for(const [key,id] of [["hunger","hunger"],["mood","mood"],["energy","energy"],["clean","clean"]]){
    $(id).textContent=state[key]+"%"; $(key+"Bar").style.width=state[key]+"%";
  }
  $("xpBar").style.width=(state.xp%100)+"%"; save();
}
function say(text, moodClass=""){
  $("message").textContent=text;
  const cat=$("catWrap"); cat.classList.remove("happy","sleeping","eating");
  if(moodClass){void cat.offsetWidth;cat.classList.add(moodClass);}
}
function gainXP(n){state.xp+=n;while(state.xp>=100){state.xp-=100;state.level++;say("Ура! Новый уровень! ⭐","happy");}}
document.querySelectorAll("[data-action]").forEach(btn=>btn.addEventListener("click",()=>{
  const a=btn.dataset.action;
  if(a==="feed"){
    if(state.coins<5){say("Нужно ещё монеток на корм 🪙");return;}
    state.coins-=5;state.hunger=clamp(state.hunger+18);state.mood=clamp(state.mood+3);gainXP(8);say("Ням-ням! Спасибо за вкусняшку 🥣","eating");
  }else if(a==="play"){
    if(state.energy<15){say("Я устал. Давай сначала посплю 😴");return;}
    state.energy=clamp(state.energy-12);state.mood=clamp(state.mood+18);state.hunger=clamp(state.hunger-5);gainXP(12);say("Ура! Как весело играть! 🎾","happy");
  }else if(a==="sleep"){
    state.energy=clamp(state.energy+28);state.mood=clamp(state.mood+4);say("Тсс… Мурзик сладко спит…","sleeping");gainXP(5);
  }else if(a==="wash"){
    state.clean=clamp(state.clean+25);state.mood=clamp(state.mood-2);gainXP(6);say("Теперь я чистенький! ✨","happy");
  }
  render();
}));
$("rename").addEventListener("click",()=>{
  const next=prompt("Как зовут твоего котика?",state.name);
  if(next && next.trim()){state.name=next.trim().slice(0,18);render();say("Привет, я "+state.name+"! 🐾");}
});
/* Telegram Mini App integration: expands the app and uses Telegram's theme safely. */
if(window.Telegram?.WebApp){Telegram.WebApp.ready();Telegram.WebApp.expand();}
render();
/* Gentle passage of time while the game is open. */
setInterval(()=>{state.hunger=clamp(state.hunger-1);state.clean=clamp(state.clean-0.5);render();},60000);
