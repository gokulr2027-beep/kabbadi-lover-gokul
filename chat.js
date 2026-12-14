const cb=document.getElementById('cb'),body=document.getElementById('cb-body'),inp=document.getElementById('cb-t');
let history=[],busy=false;
document.getElementById('cb-fab').onclick=()=>{cb.classList.toggle('open');inp.focus()};
document.getElementById('cb-x').onclick=()=>cb.classList.remove('open');
function add(text,who){const d=document.createElement('div');d.className='cb-m '+who;d.textContent=text;body.appendChild(d);body.scrollTop=body.scrollHeight;return d}
async function ask(q){
  q=q.trim();if(!q||busy)return;busy=true;inp.value='';
  add(q,'me');history.push({role:'user',content:q});
  const t=add('Thinking…','bot');
  try{
    const r=await fetch('/.netlify/functions/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:history.slice(-8)})});
    const d=await r.json();
    if(!r.ok)throw new Error(d.error||'Error');
    t.textContent=d.reply;history.push({role:'assistant',content:d.reply});
  }catch(e){t.textContent='Sorry, I cannot reply right now. Please try again shortly.';history.pop()}
  busy=false;body.scrollTop=body.scrollHeight;
}
document.getElementById('cb-s').onclick=()=>ask(inp.value);
inp.addEventListener('keydown',e=>{if(e.key==='Enter')ask(inp.value)});
document.querySelectorAll('.cb-chips button').forEach(b=>b.onclick=()=>ask(b.textContent));
