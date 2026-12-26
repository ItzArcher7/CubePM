const progress=document.getElementById('load-progress');
const number=document.getElementById('load-number');
const loader=document.getElementById('loader');
let value=0;
const timer=setInterval(()=>{
 value=Math.min(value+Math.ceil(Math.random()*9),100);
 progress.style.width=value+'%';
 number.textContent=value+'%';
 if(value>=100){
  clearInterval(timer);
  setTimeout(()=>loader.classList.add('hide'),350);
 }
},110);
