// ui.js — Helpers UI : navigation, modals, toasts, formats, IA
// Contient aussi les listeners globaux et l'initialisation.

function showPage(name, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-'+name).classList.add('active');
  if (el) {
    document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));
    el.classList.add('active');
  }
  if (name === 'dashboard') loadDashboard();
}

function switchTab(tab) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-login').style.display = tab==='login'?'block':'none';
  document.getElementById('tab-register').style.display = tab==='register'?'block':'none';
  event.currentTarget.classList.add('active');
}

function switchDetailTab(name, el) {
  document.querySelectorAll('.detail-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.detail-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('dtab-'+name).classList.add('active');
  el.classList.add('active');
}

function openModal(name) {
  document.getElementById('modal-'+name).classList.add('open');
  setTodayDate();
}

function closeModal(name) {
  document.getElementById('modal-'+name).classList.remove('open');
}

function showMsg(id, msg, type) {
  const el = document.getElementById(id);
  el.textContent = msg; el.className = 'auth-msg ' + type;
  el.style.display = msg ? 'block' : 'none';
}

function showToast(msg, type='success') {
  const t = document.getElementById('toast');
  t.textContent = msg; t.className = 'toast ' + type + ' show';
  setTimeout(() => t.classList.remove('show'), 3000);
}

function clearForm(ids) { ids.forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; }); }

function formatDate(d) {
  if (!d) return '—';
  const dt = new Date(d);
  return dt.toLocaleDateString('fr-FR', { day:'2-digit', month:'2-digit', year:'numeric' });
}

async function askAI() {
  const q = document.getElementById('ai-q').value.trim();
  const resp = document.getElementById('ai-resp');
  if (!q) return;
  resp.style.display = 'block'; resp.textContent = 'Analyse en cours…';
  document.getElementById('ai-q').value = '';
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ model:'claude-sonnet-4-20250514', max_tokens:1000,
        system:"Tu es un assistant clinique pour pharmaciens professionnels. Réponds en français, de manière concise et rigoureuse. Cite les doses précises, contre-indications, et recommandations ANSM/HAS.",
        messages:[{ role:'user', content:q }] })
    });
    const data = await res.json();
    resp.textContent = data.content?.[0]?.text || 'Erreur.';
  } catch(e) { resp.textContent = 'Erreur de connexion.'; }
}

document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
});

init();

document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
});

init();
