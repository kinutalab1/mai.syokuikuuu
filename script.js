const rows=[['☀️','あさ'],['🌞','ひる'],['🌙','よる'],['🍎','おやつ']];
const faces=['😄','😐','😢'];
const recordRows=document.getElementById('recordRows');
rows.forEach(([icon,label])=>{const div=document.createElement('div');div.className='r';div.innerHTML=`<span>${icon} ${label}</span>`+faces.map(f=>`<button>${f}</button>`).join('');recordRows.appendChild(div)});
document.querySelectorAll('.r button').forEach(btn=>btn.onclick=()=>{btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.remove('selected'));btn.classList.add('selected')});
document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.jump).scrollIntoView({behavior:'smooth'}));
const cal=document.getElementById('calendar');for(let i=1;i<=31;i++){const d=document.createElement('div');d.className='day';d.textContent=[1,8,20].includes(i)?'🦁':[5,12,19,26].includes(i)?i+' ❤️':[9,28].includes(i)?'⭐':i;cal.appendChild(d)}
let points=1250;document.querySelectorAll('.answerGrid button').forEach(b=>b.onclick=()=>{if(b.dataset.answer==='にんじん'){points+=10;document.getElementById('points').textContent=points;alert('せいかい！10ポイントゲット！')}else alert('おしい！もういちどかんがえてみよう！')});
document.getElementById('saveRecord').onclick=()=>alert('きろくできたよ！えらいね！');
document.getElementById('nextQuiz').onclick=()=>alert('つぎのもんだいはこれから追加できるよ！');
