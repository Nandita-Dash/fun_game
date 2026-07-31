const stage = document.querySelector('#letterStage');
const envelope = document.querySelector('#envelope');
const openButton = document.querySelector('#openLetter');
const waxSeal = document.querySelector('#waxSeal');
const letterCopy = document.querySelector('#letterCopy');
const letterActions = document.querySelector('#letterActions');
const caption = document.querySelector('#caption');
const hint = document.querySelector('#hint');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const message = [
  'Hi there ❤️',
  'I just wanted to tell you something...',
  "I'm really, really proud of you.",
  "For every little step you've taken.",
  "For every challenge you've survived.",
  "For not giving up.",
  'Even on the days you wanted to.',
  'You are stronger than you think.',
  'You are enough.',
  'And no matter what happens...',
  "I'll always be proud of you.",
  '❤️'
];

function wait(ms){ return new Promise(resolve => setTimeout(resolve, reducedMotion ? 0 : ms)); }

async function typeLine(text, target){
  target.textContent = '';
  if(reducedMotion){ target.textContent = text; return; }
  for(const character of text){
    target.textContent += character;
    await wait(28);
  }
}

function makeAmbientParticles(){
  const layer = document.querySelector('#ambientParticles');
  for(let i = 0; i < 20; i++){
    const particle = document.createElement('i');
    particle.className = 'particle';
    particle.style.left = `${4 + Math.random() * 92}%`;
    particle.style.top = `${10 + Math.random() * 82}%`;
    particle.style.animationDelay = `${Math.random() * 4}s`;
    layer.append(particle);
  }
}

function floatHearts(){
  for(let i = 0; i < 12; i++){
    const heart = document.createElement('i');
    heart.className = 'floating-heart';
    heart.textContent = i % 2 ? '♥' : '✦';
    heart.style.left = `${35 + Math.random() * 30}%`;
    heart.style.top = `${40 + Math.random() * 20}%`;
    heart.style.setProperty('--x', `${(Math.random() - .5) * 240}px`);
    heart.style.setProperty('--y', `${-70 - Math.random() * 180}px`);
    document.querySelector('#app').append(heart);
    setTimeout(() => heart.remove(), 2700);
  }
}

function makeConfetti(){
  const layer = document.querySelector('#confetti');
  const colors = ['#f19bb5','#ffe4a8','#a7d9dc','#b5b8f1'];
  for(let i = 0; i < 48; i++){
    const piece = document.createElement('i');
    piece.className = 'confetti-piece';
    piece.style.left = `${42 + Math.random() * 16}%`;
    piece.style.top = `${28 + Math.random() * 12}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--x', `${(Math.random() - .5) * 90}vw`);
    piece.style.animationDelay = `${Math.random() * .45}s`;
    layer.append(piece);
    setTimeout(() => piece.remove(), 2700);
  }
}

async function showLetter(){
  stage.classList.remove('closing');
  stage.classList.add('opening');
  openButton.disabled = true;
  await wait(900);
  stage.classList.add('opened');
  caption.textContent = '';
  hint.textContent = '';
  await wait(1250);
  for(const lineText of message){
    const line = document.createElement('p');
    letterCopy.append(line);
    await typeLine(lineText, line);
    await wait(230);
  }
  letterActions.hidden = false;
  document.querySelector('.stars-front').classList.add('bright');
  floatHearts();
  makeConfetti();
}

function resetLetter(){
  stage.classList.remove('opened','opening');
  stage.classList.add('closing');
  letterActions.hidden = true;
  letterCopy.replaceChildren();
  document.querySelector('.stars-front').classList.remove('bright');
  setTimeout(() => {
    stage.classList.remove('closing');
    caption.textContent = 'Someone left you a letter...';
    hint.textContent = 'take your time';
    openButton.disabled = false;
  }, reducedMotion ? 0 : 1500);
}

openButton.addEventListener('click', showLetter);
waxSeal.addEventListener('click', showLetter);
document.querySelector('#readAgain').addEventListener('click', resetLetter);
document.querySelector('#closeLetter').addEventListener('click', resetLetter);
makeAmbientParticles();
