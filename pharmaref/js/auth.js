// auth.js — Authentification (login, register, logout, showApp)

async function init() {
  const { data: { session } } = await sb.auth.getSession();
  if (session) showApp(session.user);
}

async function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pwd = document.getElementById('login-pwd').value;
  showMsg('login-msg', '', '');
  const { data, error } = await sb.auth.signInWithPassword({ email, password: pwd });
  if (error) return showMsg('login-msg', error.message, 'error');
  showApp(data.user);
}

async function doRegister() {
  const name = document.getElementById('reg-name').value.trim();
  const pharma = document.getElementById('reg-pharma').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pwd = document.getElementById('reg-pwd').value;
  if (!name || !email || !pwd) return showMsg('reg-msg', 'Veuillez remplir tous les champs obligatoires.', 'error');
  const { data, error } = await sb.auth.signUp({ email, password: pwd, options: { data: { full_name: name, pharmacy_name: pharma } } });
  if (error) return showMsg('reg-msg', error.message, 'error');
  showMsg('reg-msg', 'Compte créé ! Vérifiez votre e-mail pour confirmer.', 'success');
}

async function doLogout() {
  await sb.auth.signOut();
  document.getElementById('auth-wrap').style.display = 'flex';
  document.getElementById('app-wrap').style.display = 'none';
  currentUser = null;
}

function showApp(user) {
  currentUser = user;
  document.getElementById('auth-wrap').style.display = 'none';
  document.getElementById('app-wrap').style.display = 'flex';
  const meta = user.user_metadata || {};
  const name = meta.full_name || user.email;
  document.getElementById('nav-name').textContent = name;
  document.getElementById('nav-avatar').textContent = name.charAt(0).toUpperCase();
  loadDashboard();
  loadPatients();
  renderDrugs(drugs);
  setTodayDate();
}

function setTodayDate() {
  const today = new Date().toISOString().split('T')[0];
  const d = document.getElementById('o-date');
  if (d) d.value = today;
}

// ---- PATIENTS ----
