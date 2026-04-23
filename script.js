let sec = 0;
let t = null;

let data = JSON.parse(localStorage.getItem("nz")) || {};
let today = new Date().toDateString();

if(!data[today]) data[today] = 0;

// TIMER
function start(){
  if(t) return;

  t = setInterval(()=>{
    sec++;
    document.getElementById("timer").innerText = fmt(sec);
  },1000);
}

function stop(){
  clearInterval(t);
  t = null;

  data[today] += sec;
  sec = 0;

  save();
  update();
}

function fmt(s){
  let h = Math.floor(s/3600);
  let m = Math.floor((s%3600)/60);
  let r = s%60;
  return `${p(h)}:${p(m)}:${p(r)}`;
}

function p(n){return n<10?"0"+n:n;}

// SAVE
function save(){
  localStorage.setItem("nz", JSON.stringify(data));
}

// STATS
function update(){
  document.getElementById("today").innerText =
    (data[today]/3600).toFixed(1) + "h";

  let best = 0;
  let streak = 0;
  let d = new Date();

  for(let k in data){
    if(data[k] > best) best = data[k];
  }

  while(true){
    let key = d.toDateString();
    if(data[key] > 0){
      streak++;
      d.setDate(d.getDate()-1);
    } else break;
  }

  document.getElementById("best").innerText = (best/3600).toFixed(1) + "h";
  document.getElementById("streak").innerText = streak;
}

// FOCUS
function focus(){
  document.body.classList.toggle("focus");
}

// SOUNDS
const audio = document.getElementById("audio");

const sounds = {
  rain: "https://cdn.pixabay.com/audio/2021/08/04/audio_12b0c7443e.mp3",
  forest: "https://cdn.pixabay.com/audio/2022/10/25/audio_946b9c0c7c.mp3",
  ocean: "https://cdn.pixabay.com/audio/2022/02/23/audio_2d7a2d3f85.mp3"
};

function sound(type){
  audio.src = sounds[type];
  audio.volume = 0.3;
 function playSound(type){

  const audio = document.getElementById("audio");

  audio.src = sounds[type];
  audio.volume = 0.3;

  // IMPORTANT: reset + play safely
  audio.pause();
  audio.currentTime = 0;

  const playPromise = audio.play();

  if (playPromise !== undefined) {
    playPromise.catch(err => {
      console.log("Audio blocked:", err);
    });
  }

  // UI active state
  document.querySelectorAll(".sound span")
    .forEach(s => s.classList.remove("active"));

  event.target.classList.add("active");
}
}

update();
function sound(type){

  audio.src = sounds[type];
  audio.volume = 0.3;
  function playSound(type){

  const audio = document.getElementById("audio");

  audio.src = sounds[type];
  audio.volume = 0.3;

  // IMPORTANT: reset + play safely
  audio.pause();
  audio.currentTime = 0;

  const playPromise = audio.play();

  if (playPromise !== undefined) {
    playPromise.catch(err => {
      console.log("Audio blocked:", err);
    });
  }

  // UI active state
  document.querySelectorAll(".sound span")
    .forEach(s => s.classList.remove("active"));

  event.target.classList.add("active");
}

  // remove active state
  document.querySelectorAll(".sound span")
    .forEach(s => s.classList.remove("active"));

  // add active glow
  event.target.classList.add("active");
}