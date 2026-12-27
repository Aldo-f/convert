// ONLY uses api.convert.aldof.duckdns.org — no client-side conversion fallback
const API_BASE = 'https://api.convert.aldof.duckdns.org';
const FORMATS = ['txt','md','docx','png','jpg','webp','gif','mp3','wav','mp4','webm','mkv'];
let fileName = '', sourcePath = '';

function renderGrid() {
  const grid = document.getElementById('formatGrid');
  grid.innerHTML = FORMATS.map(f =>
    `<button class="format-btn" onclick="selectFormat('${f}')">${f}</button>`
  ).join('');
}
function selectFormat(fmt) {
  document.querySelectorAll('.format-btn').forEach(b => b.classList.toggle('active', b.textContent === fmt));
  document.getElementById('cliCommand').textContent = `convert ${fileName || 'input.'+fileName.split('.').pop()} output.${fmt}`;
}
document.getElementById('dropZone').onclick = () => document.getElementById('fileInput').click();
document.getElementById('fileInput').onchange = e => {
  const f = e.target.files[0]; if(!f) return;
  fileName = f.name; sourcePath = '/tmp/'+f.name;
  document.getElementById('fileInfo').textContent = f.name + ' (' + f.size + ' bytes) — using API: ' + API_BASE;
  renderGrid();
};
dropZone.ondragover = e => { e.preventDefault(); dropZone.classList.add('dragover'); };
dropZone.ondragleave = () => dropZone.classList.remove('dragover');
dropZone.ondrop = e => { e.preventDefault(); dropZone.classList.remove('dragover'); document.getElementById('fileInput').files = e.dataTransfer.files; document.getElementById('fileInput').onchange({target:{files:e.dataTransfer.files}}); };
document.getElementById('copyBtn').onclick = () => navigator.clipboard.writeText(document.getElementById('cliCommand').textContent);
fetch(API_BASE + '/health').then(r => r.ok ? (document.getElementById('apiStatus').textContent='API online', document.getElementById('apiStatus').className='api-status online') : '').catch(() => (document.getElementById('apiStatus').textContent='API offline', document.getElementById('apiStatus').className='api-status offline'));
renderGrid();
