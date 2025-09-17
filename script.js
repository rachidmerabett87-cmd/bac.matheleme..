// Landing
const landing=document.getElementById('landing');
const book=document.getElementById('book');
const calculator=document.getElementById('calculator');
book.addEventListener('click',()=>{landing.style.display='none';calculator.style.display='block';window.scrollTo({top:0,behavior:'smooth'});});

// Elements
const tbodyEl=document.getElementById('tbody');
const moySpan=document.getElementById('moy');
const finalBox=document.getElementById('finalBox');
const calcBtn=document.getElementById('calcBtn');
let confettiShown=false;

// Function to calculate average
function calculate(){
  let total=0,totalCoef=0;
  tbodyEl.querySelectorAll('tr').forEach(tr=>{
    const noteEl=tr.querySelector('.note');
    if(noteEl.value>20) noteEl.value=20;
    if(noteEl.value<0) noteEl.value=0;
    const coef=parseFloat(tr.querySelector('.coef').innerText)||0;
    const note=parseFloat(noteEl.value)||0;
    const res=note*coef;
    tr.querySelector('.res').innerText=res.toFixed(2);
    total+=res; totalCoef+=coef;
    // Color feedback
    if(note<10) noteEl.style.background='rgba(255,50,50,0.2)';
    else if(note<12) noteEl.style.background='rgba(255,215,77,0.2)';
    else noteEl.style.background='rgba(0,255,150,0.2)';
  });
  const moyenne=totalCoef?total/totalCoef:0;
  moySpan.innerText=moyenne.toFixed(2);
  finalBox.className='result-box';
  if(moyenne>=12) finalBox.classList.add('result-success');
  else if(moyenne>=10) finalBox.classList.add('result-warning');
  else finalBox.classList.add('result-fail');

  // Confetti once if moyenne >=10
  if(!confettiShown && moyenne>=10){
    confettiShown=true;
    launchConfetti();
  }
}

// Button triggers
calcBtn.addEventListener('click',calculate);
document.getElementById('resetBtn').addEventListener('click',()=>{
  tbodyEl.querySelectorAll('.note').forEach(n=>n.value='');
  confettiShown=false;
  calculate();
});
document.getElementById('printBtn').addEventListener('click',()=>window.print());
document.getElementById('downloadBtn').addEventListener('click',()=>{
  let content='Résultat BAC — Mathéleme\nMoyenne: '+moySpan.innerText+'\n\nDétails:\n';
  tbodyEl.querySelectorAll('tr').forEach(tr=>{
    const s=tr.querySelector('.subject').innerText;
    const n=tr.querySelector('.note').value||0;
    const c=tr.querySelector('.coef').innerText;
    const r=tr.querySelector('.res').innerText;
    content+=`${s}: ${n} x ${c} = ${r}\n`;
  });
  const blob=new Blob([content],{type:'text/plain;charset=utf-8'});
  const link=document.createElement('a');
  link.href=URL.createObjectURL(blob);
  link.download='Resultat_BAC_'+new Date().toISOString().slice(0,10)+'.txt';
  document.body.appendChild(link);link.click();link.remove();
});

// Confetti function
function launchConfetti(){
  const colors=['#ff0','#0ff','#f0f','#ff4500','#00ff00','#ffd700'];
  for(let i=0;i<150;i++){
    const conf=document.createElement('div');
    conf.className='confetti-piece';
    conf.style.background=colors[Math.floor(Math.random()*colors.length)];
    conf.style.left=Math.random()*100+'vw';
    conf.style.width=5+Math.random()*8+'px';
    conf.style.height=5+Math.random()*8+'px';
    conf.style.transform='rotate('+Math.random()*360+'deg)';
    conf.style.animation='fall '+(2+Math.random()*3)+'s linear forwards';
    document.body.appendChild(conf);
    conf.addEventListener('animationend',()=>conf.remove());
  }
}

// Initial calculation
calculate();
