const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<textarea id="t">Type text here...</textarea>';
function run(){const t=document.getElementById('t').value.toLowerCase();const m={};for(const ch of t){if(/[a-z]/.test(ch))m[ch]=(m[ch]||0)+1;}const top=Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,10);out.textContent=top.length?top.map(([k,v])=>`${k}: ${'█'.repeat(Math.min(30,v))} ${v}`).join('\n'):'No letter data';}
ui.addEventListener('input',run);run();
