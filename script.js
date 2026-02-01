// NIGHT MODE
function toggleNight() {
  document.body.classList.toggle("night");
}

// YES BUTTON CLICK
function yesClicked() {
  const song = document.getElementById("yesSong");
  const gif = document.getElementById("happyGif");

  gif.classList.remove("hidden");
  song.play().catch(()=>{});

  startFireworks();
  startHearts();

  setTimeout(()=>{ window.location.href = "hidden.html"; }, 3000);
}

// FLOATING HEARTS
function startHearts() {
  const hearts = document.getElementById("hearts");
  setInterval(()=>{
    const heart = document.createElement("div");
    heart.innerHTML="💖";
    heart.className="heart";
    heart.style.left = Math.random()*100 + "vw";
    hearts.appendChild(heart);
    setTimeout(()=>heart.remove(),4000);
  },300);
}

// FIREWORKS
function startFireworks(){
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  for(let i=0;i<40;i++){
    ctx.beginPath();
    ctx.arc(Math.random()*canvas.width, Math.random()*canvas.height, 2, 0, Math.PI*2);
    ctx.fillStyle = "pink";
    ctx.fill();
  }
  setTimeout(()=>ctx.clearRect(0,0,canvas.width,canvas.height),1200);
}

// TYPEWRITER EFFECT
function typeWriter(id,text,speed=50){
  let i=0;
  const el=document.getElementById(id);
  el.innerHTML="";
  function type(){
    if(i<text.length){
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(type,speed);
    }
  }
  type();
}

// VALENTINE COUNTDOWN
function countdown(){
  const countEl = document.getElementById("countdown");
  const targetDate = new Date("2026-02-14T00:00:00");
  const interval = setInterval(()=>{
    const now = new Date();
    const diff = targetDate - now;
    if(diff<=0){
      countEl.innerHTML = "💖 Happy Valentine’s Day! 💖";
      clearInterval(interval);
      return;
    }
    const d = Math.floor(diff/(1000*60*60*24));
    const h = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
    const m = Math.floor((diff%(1000*60*60))/(1000*60));
    const s = Math.floor((diff%60000)/1000);
    countEl.innerHTML = `Valentine Countdown: ${d}d ${h}h ${m}m ${s}s`;
  },1000);
}

// INIT
document.addEventListener("DOMContentLoaded",()=>{
  typeWriter("typewriter",
    "Heyyoo bacha 🥺🥺 alee mela babyyyy 🥺😘😘😘 kitna pyaala lag rha hoga mela bacha abhi pyaala pyaala cutu cutu bacha mela umahhhhhhh 😘🥰🥰 mela adorable babyy 🥺🎀 mele sab kuch ho aap smjhe mele bacha ho aap bas mele ho cutu aap umahhhhhh umahhhhh 😘🥺🥺🎀💓 mela chota sa pyaala 😘😘 pyaala 😘😘 cutie sa babyyy mela bacha 🥺🥺🥺🎀🎀🎀😘🐱 Happyy propose day baby mele adorable cutuu umahhhhhh 😘🥰 😘 🐱 💖"
  );
  countdown();
});