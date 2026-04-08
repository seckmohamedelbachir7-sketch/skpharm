// drugs-ui.js — Affichage et filtrage de la base médicamenteuse

function renderDrugs(list) {
  document.getElementById('drug-list').innerHTML = list.map(d => `
    <div class="card" style="margin-bottom:12px">
      <div style="display:flex;align-items:flex-start;justify-content:space-between">
        <div>
          <div style="font-size:15px;font-weight:600;margin-bottom:2px">${d.name}</div>
          <div style="font-size:13px;color:var(--teal);margin-bottom:8px">${d.dci}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <span class="badge badge-ok">${d.classe}</span>
            ${d.alerte ? `<span class="badge badge-warn">⚠ ${d.alerte}</span>` : ''}
          </div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px">
        <div style="background:var(--gray-100);border-radius:8px;padding:12px"><div style="font-size:10px;font-weight:600;color:var(--gray-500);text-transform:uppercase;margin-bottom:4px">Posologie</div><div style="font-size:12px">${d.posologie}</div></div>
        <div style="background:var(--red-pale);border-radius:8px;padding:12px"><div style="font-size:10px;font-weight:600;color:var(--red);text-transform:uppercase;margin-bottom:4px">Contre-indications</div><div style="font-size:12px">${d.ci}</div></div>
      </div>
    </div>
  `).join('');
}

function filterDrugs(q) {
  q = q.toLowerCase();
  renderDrugs(q ? drugs.filter(d => d.name.toLowerCase().includes(q) || d.dci.toLowerCase().includes(q) || d.classe.toLowerCase().includes(q)) : drugs);
}

// ---- UI HELPERS ----
