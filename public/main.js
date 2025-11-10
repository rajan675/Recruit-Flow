const $ = sel => document.querySelector(sel);
const pages = {
  dashboard: $('#page-dashboard'),
  list: $('#page-list'),
  add: $('#page-add')
};

document.getElementById('nav-dashboard').addEventListener('click', e => showPage('dashboard'));
document.getElementById('nav-list').addEventListener('click', e => showPage('list'));
document.getElementById('nav-add').addEventListener('click', e => showPage('add'));

function showPage(name) {
  Object.values(pages).forEach(p => p.classList.add('hidden'));
  pages[name].classList.remove('hidden');
  if(name === 'dashboard') loadDashboard();
  if(name === 'list') loadCandidates();
}

async function api(path, opts={}){
  const res = await fetch('/api' + path, { headers: {'Content-Type':'application/json'}, ...opts });
  return res.json();
}

async function loadCandidates(){
  const data = await api('/candidates');
  const tbody = document.querySelector('#candidatesTable tbody');
  tbody.innerHTML = '';
  data.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${c.name}</td><td>${c.email}</td><td>${(c.skills||[]).join(', ')}</td><td>${c.experience}</td><td>${c.status}</td>
      <td>
        <select data-id="${c.id}" class="statusSelect">
          <option ${c.status==='Applied'?'selected':''}>Applied</option>
          <option ${c.status==='Shortlisted'?'selected':''}>Shortlisted</option>
          <option ${c.status==='Interviewed'?'selected':''}>Interviewed</option>
          <option ${c.status==='Hired'?'selected':''}>Hired</option>
        </select>
      </td>`;
    tbody.appendChild(tr);
  });
  document.querySelectorAll('.statusSelect').forEach(s => {
    s.addEventListener('change', async (e) => {
      const id = e.target.dataset.id;
      const status = e.target.value;
      await fetch('/api/candidates/' + id + '/status', { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({status}) });
      loadDashboard();
    });
  });
}

document.getElementById('addForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const skills = document.getElementById('skills').value;
  const exp = document.getElementById('exp').value;
  await fetch('/api/candidates', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({name,email,skills,experience:exp}) });
  document.getElementById('addForm').reset();
  showPage('list');
});

let chartInstance = null;
async function loadDashboard(){
  const data = await api('/candidates');
  const counts = { Applied:0, Shortlisted:0, Interviewed:0, Hired:0 };
  data.forEach(d => counts[d.status] = (counts[d.status]||0) + 1);
  document.getElementById('statsBoxes').innerHTML = `
    <div class="stat">Applied<br><strong>${counts.Applied}</strong></div>
    <div class="stat">Shortlisted<br><strong>${counts.Shortlisted}</strong></div>
    <div class="stat">Interviewed<br><strong>${counts.Interviewed}</strong></div>
    <div class="stat">Hired<br><strong>${counts.Hired}</strong></div>
  `;
  const ctx = document.getElementById('statusChart').getContext('2d');
  const labels = Object.keys(counts);
  const values = Object.values(counts);
  if(chartInstance) chartInstance.destroy();
  chartInstance = new Chart(ctx, {
    type: 'bar',
    data: { labels, datasets: [{ label: 'Candidates', data: values }] },
    options: { responsive:true, maintainAspectRatio:false }
  });
}

// initial show dashboard
showPage('dashboard');
