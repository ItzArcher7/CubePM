const loader=document.getElementById('loader');
const progress=document.getElementById('progress');
const percent=document.getElementById('percent');
let amount=0;
const loading=setInterval(()=>{
 amount=Math.min(100,amount+Math.ceil(Math.random()*8));
 progress.style.width=amount+'%';
 percent.textContent=amount+'%';
 if(amount>=100){
  clearInterval(loading);
  setTimeout(()=>loader.classList.add('hide'),450);
 }
},100);

const filters=document.querySelectorAll('.filter');
const cards=document.querySelectorAll('.plugin-card');
const search=document.getElementById('search');
let activeFilter='all';

function updatePlugins(){
 const term=search.value.trim().toLowerCase();
 cards.forEach(card=>{
  const matchesType=activeFilter==='all'||card.dataset.type===activeFilter;
  const matchesText=card.dataset.search.toLowerCase().includes(term)||card.innerText.toLowerCase().includes(term);
  card.style.display=matchesType&&matchesText?'':'none';
 });
}
filters.forEach(button=>{
 button.addEventListener('click',()=>{
  filters.forEach(item=>item.classList.remove('active'));
  button.classList.add('active');
  activeFilter=button.dataset.filter;
  updatePlugins();
 });
});
search.addEventListener('input',updatePlugins);
