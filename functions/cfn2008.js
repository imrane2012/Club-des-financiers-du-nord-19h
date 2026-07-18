const ADMIN_HTML = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex,nofollow">
<title>Admin — Club des Financiers du Nord</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  :root{
    --bg:#f9f9f9;
    --surface:#ffffff;
    --text:#333;
    --muted:#666;
    --accent:#b30000;
    --line:rgba(0,0,0,.08);
    --shadow:0 4px 15px rgba(0,0,0,.08);
    --radius:8px;
  }
  *{box-sizing:border-box}
  html,body{margin:0;padding:0;background:var(--bg);color:var(--text);font-family:'Poppins',system-ui,sans-serif}
  h1,h2,h3{font-family:'Playfair Display',serif}
  a{text-decoration:none;color:inherit}
  .topbar{
    position:sticky;top:0;z-index:20;
    display:flex;justify-content:space-between;align-items:center;gap:16px;
    padding:18px 8%;
    background:#fff;
    box-shadow:0 2px 10px rgba(0,0,0,.1);
  }
  .brand{display:flex;align-items:center;gap:12px}
  .brand img{width:42px;height:42px;object-fit:contain}
  .brand h1{margin:0;font-size:18px;color:var(--accent)}
  .badge-admin{background:rgba(179,0,0,.1);color:var(--accent);padding:6px 10px;border-radius:999px;font-size:12px;font-weight:700}
  .btn{
    display:inline-flex;align-items:center;justify-content:center;
    border:0;border-radius:5px;padding:10px 14px;
    background:var(--accent);color:#fff;font-weight:600;cursor:pointer;
  }
  .btn.secondary{background:#666}
  .btn.dark{background:#333}
  main{max-width:1100px;margin:0 auto;padding:26px 16px 46px}
  .panel{
    background:var(--surface);border:1px solid var(--line);border-top:4px solid var(--accent);
    border-radius:var(--radius);box-shadow:var(--shadow);padding:22px;margin-bottom:24px;
  }
  .panel h2{margin:0 0 16px;font-size:20px;color:#111}
  .sub{color:var(--muted);margin:-8px 0 18px;font-size:14px;line-height:1.6}
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  label{display:block;font-size:12px;color:#555;margin:0 0 4px}
  input,textarea{
    width:100%;padding:10px 12px;margin-bottom:12px;
    border:1px solid #ccc;border-radius:5px;background:#fff;font:inherit;
  }
  textarea{min-height:96px;resize:vertical}
  input:focus,textarea:focus{outline:0;border-color:var(--accent);box-shadow:0 0 0 3px rgba(179,0,0,.08)}
  .actions{display:flex;flex-wrap:wrap;gap:10px}
  .msg{font-size:13px;margin-bottom:12px;min-height:18px}
  .msg.ok{color:green}
  .msg.err{color:var(--accent)}
  .auth-box{max-width:420px;margin:52px auto 0}
  .hidden{display:none!important}
  .event-row{
    border:1px solid var(--line);border-radius:8px;padding:16px;margin-bottom:12px;background:#fff
  }
  .event-row h3{margin:0 0 6px;font-size:17px}
  .meta{font-size:12px;color:#888;margin-bottom:10px}
  .thumbs{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}
  .thumbs img{width:64px;height:64px;object-fit:cover;border-radius:4px;background:#eee}
  .row-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
  .hint{font-size:12px;color:var(--muted);margin-top:-6px;margin-bottom:10px}
  .hero-note{background:rgba(179,0,0,.06);border:1px solid rgba(179,0,0,.12);padding:12px 14px;border-radius:8px;margin-bottom:16px}
.event-row{
  border:1px solid var(--line);
  border-radius:22px;
  padding:18px;
  margin-bottom:14px;
  background:linear-gradient(180deg,#fff,#fbfbfc);
  box-shadow:var(--shadow);
}
.event-row h3{margin:0 0 6px;font-size:19px;color:var(--accent)}
.meta{font-size:12px;color:var(--muted);margin-bottom:10px}
.thumbs{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.thumbs img{width:76px;height:76px;object-fit:cover;border-radius:14px;background:#eee}
.row-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.row-actions .btn,.actions .btn{border-radius:999px}
.panel{border-radius:22px}
.auth-box{max-width:460px;margin:52px auto 0}
.hero-note{border-radius:18px}
main{padding-bottom:60px}
@media (max-width: 720px){
  .topbar{
    padding:14px 16px;
    flex-direction:column;
    align-items:flex-start;
  }
  .grid2{grid-template-columns:1fr}
  .actions,.row-actions{flex-direction:column}
  .actions .btn,.row-actions .btn{width:100%}
  .thumbs img{width:62px;height:62px}
  .panel{padding:18px}
  .topbar .brand h1{font-size:16px}
}
</style>
</head>
<body>
<header class="topbar">
  <div class="brand">
    <img src="/logo.jpg" alt="Logo CFN">
    <div>
      <h1>Club des Financiers du Nord</h1>
      <div class="badge-admin">Administration</div>
    </div>
  </div>
  <button id="logoutBtn" class="btn dark hidden">Déconnexion</button>
</header>
<main>
  <div class="hero-note">
    Cette page garde le même style que le site public. Les événements créés ici prendront automatiquement le style des cartes existantes.
  </div>

  <div class="panel auth-box" id="authBox">
    <h2>Connexion admin</h2>
    <p class="sub">Accès sécurisé au panneau d’administration.</p>
    <div id="authMsg" class="msg"></div>
    <label>Utilisateur</label>
    <input id="username" autocomplete="username">
    <label>Mot de passe</label>
    <input id="password" type="password" autocomplete="current-password">
    <button class="btn" id="loginBtn" style="width:100%">Se connecter</button>
  </div>

  <div id="dashboard" class="hidden">
    <div class="panel">
      <h2 id="formTitle">Ajouter un événement</h2>
      <p class="sub">Ajoute, modifie ou supprime des événements. Les photos sont facultatives.</p>
      <div id="createMsg" class="msg"></div>
      <input type="hidden" id="editId">
      <label>Titre</label>
      <input id="title">
      <div class="grid2">
        <div><label>Date</label><input type="date" id="date"></div>
        <div><label>Badge affiché (ex: Juin 2026) — optionnel</label><input id="badge" placeholder="auto si vide"></div>
      </div>
      <label>Description</label>
      <textarea id="description"></textarea>
      <label>Photos (facultatif, plusieurs possibles)</label>
      <input type="file" id="photos" multiple accept="image/*">
      <div class="actions">
        <button class="btn" id="saveBtn">Ajouter l'événement</button>
        <button class="btn secondary" id="cancelEditBtn">Nouveau</button>
      </div>
    </div>

    <div class="panel">
      <h2>Événements existants</h2>
      <p class="sub">Les cartes ci-dessous conservent le même style que le site public.</p>
      <div id="eventsList">Chargement…</div>
    </div>
  </div>
</main>

<script>
const $ = s => document.querySelector(s);
let events = [];
let editingId = null;

function monthLabel(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
}
function escapeHTML(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[c]));
}
async function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}
async function api(path, method, body) {
  const res = await fetch(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Erreur');
  return data;
}

async function checkAuth() {
  try {
    const res = await fetch('/api/auth/me', { cache: 'no-store' });
    return res.ok;
  } catch { return false; }
}

function showDashboard(show) {
  $('#authBox').classList.toggle('hidden', show);
  $('#dashboard').classList.toggle('hidden', !show);
  $('#logoutBtn').classList.toggle('hidden', !show);
}

async function loadEvents() {
  const res = await fetch('/api/events', { cache: 'no-store' });
  events = await res.json();
  renderList();
}

function renderList() {
  const list = $('#eventsList');
  if (!events.length) { list.innerHTML = '<p>Aucun événement.</p>'; return; }
  list.innerHTML = events.map(function(ev) {
    const thumbs = (ev.images || []).slice(0, 6).map(function(img) {
      return '<img src="' + img + '" alt="">';
    }).join('');
    return '<div class="event-row">' +
      '<h3>' + escapeHTML(ev.title) + '</h3>' +
      '<div class="meta">' + escapeHTML(ev.badge || '') + ' — ' + ev.date + '</div>' +
      '<div class="thumbs">' + thumbs + '</div>' +
      '<p>' + escapeHTML(ev.description) + '</p>' +
      '<div class="row-actions">' +
        '<button class="btn secondary" data-edit="' + ev.id + '">Modifier</button>' +
        '<button class="btn dark" data-delete="' + ev.id + '">Supprimer</button>' +
      '</div>' +
    '</div>';
  }).join('');

  list.querySelectorAll('[data-edit]').forEach(btn => {
    btn.addEventListener('click', () => loadIntoForm(btn.dataset.edit));
  });
  list.querySelectorAll('[data-delete]').forEach(btn => {
    btn.addEventListener('click', async () => {
      if (!confirm("Supprimer cet événement ?")) return;
      await api('/api/events', 'DELETE', { id: btn.dataset.delete });
      await loadEvents();
    });
  });
}

function loadIntoForm(id) {
  const ev = events.find(e => e.id === id);
  if (!ev) return;
  editingId = id;
  $('#title').value = ev.title;
  $('#date').value = ev.date;
  $('#badge').value = ev.badge;
  $('#description').value = ev.description;
  $('#photos').value = '';
  $('#formTitle').textContent = 'Modifier l\'événement';
  $('#saveBtn').textContent = 'Enregistrer les modifications';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
  editingId = null;
  $('#title').value = '';
  $('#date').value = '';
  $('#badge').value = '';
  $('#description').value = '';
  $('#photos').value = '';
  $('#formTitle').textContent = 'Ajouter un événement';
  $('#saveBtn').textContent = "Ajouter l'événement";
}

$('#cancelEditBtn').addEventListener('click', resetForm);

$('#saveBtn').addEventListener('click', async () => {
  const msg = $('#createMsg');
  const title = $('#title').value.trim();
  const date = $('#date').value;
  const description = $('#description').value.trim();
  let badge = $('#badge').value.trim();
  if (!title || !date || !description) {
    msg.textContent = 'Titre, date et description sont requis.'; msg.className = 'msg err'; return;
  }
  if (!badge) badge = monthLabel(date);
  const files = Array.from($('#photos').files || []);
  const newImages = await Promise.all(files.map(fileToDataURL));

  msg.textContent = 'Enregistrement…'; msg.className = 'msg';
  try {
    if (editingId) {
      const existing = events.find(e => e.id === editingId);
      const images = [...(existing?.images || []), ...newImages];
      await api('/api/events', 'PUT', { id: editingId, title, date, badge, description, images });
      msg.textContent = 'Événement modifié.'; msg.className = 'msg ok';
    } else {
      await api('/api/events', 'POST', { title, date, badge, description, images: newImages });
      msg.textContent = 'Événement ajouté.'; msg.className = 'msg ok';
    }
    resetForm();
    await loadEvents();
  } catch (e) {
    msg.textContent = e.message; msg.className = 'msg err';
  }
});

$('#loginBtn').addEventListener('click', async () => {
  const msg = $('#authMsg');
  try {
    await api('/api/auth/login', 'POST', { username: $('#username').value.trim(), password: $('#password').value });
    showDashboard(true);
    await loadEvents();
  } catch (e) {
    msg.textContent = 'Identifiants incorrects.'; msg.className = 'msg err';
  }
});
$('#password').addEventListener('keydown', e => { if (e.key === 'Enter') $('#loginBtn').click(); });

$('#logoutBtn').addEventListener('click', async () => {
  await api('/api/auth/logout', 'POST');
  showDashboard(false);
});

(async () => {
  const authed = await checkAuth();
  showDashboard(authed);
  if (authed) await loadEvents();
})();
</script>
</body>
</html>`;
export async function onRequest() {
  return new Response(ADMIN_HTML, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store'
    }
  });
}
