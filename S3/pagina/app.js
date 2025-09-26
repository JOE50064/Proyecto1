async function fetchMessages(){
const r = await fetch(`${window.API_BASE}/messages`);
const data = await r.json();
const list = document.querySelector('#list');
list.innerHTML = '';
(data.items||[]).forEach(m => {
const div = document.createElement('div');
div.className = 'card';
div.innerHTML = `<strong>${m.name||'anon'}</strong> <small>${m.sk}</small><br/>${m.text}`;
list.appendChild(div);
});
}


document.querySelector('#f').addEventListener('submit', async (e)=>{
e.preventDefault();
const name = document.querySelector('#name').value;
const text = document.querySelector('#text').value.trim();
if(!text) return;
await fetch(`${window.API_BASE}/messages`,{
method:'POST', headers:{'Content-Type':'application/json'},
body: JSON.stringify({name, text})
});
document.querySelector('#text').value = '';
fetchMessages();
});


fetchMessages();