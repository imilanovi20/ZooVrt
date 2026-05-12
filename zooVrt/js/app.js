// ======================================================
// ZOO VRT SPLIT - Glavni JavaScript
// ======================================================

// ---- INICIJALNA DEMO BAZA PODATAKA ----
const DB_KEY = 'zooVrtSplit_db';

function getDefaultData() {
  return {
    zivotinje: [
      { id: 'ZIV-001', serBroj: 'HR-DAL-2021-001', vrsta: 'Magarac', sorta: 'Dalmatinski magarac', spol: 'M', datumRodenja: '2018-03-15', datumNabave: '2021-06-10', izvorNabave: 'Uzgajivač Petar Kovač, Sinj', status: 'Aktivan', nastamba: 'Paddock A', tezina: 180, napomena: 'Zdravo grlo, sudjeluje u Marjanskoj magareće stazi' },
      { id: 'ZIV-002', serBroj: 'HR-DAL-2021-002', vrsta: 'Magarac', sorta: 'Dalmatinski magarac', spol: 'Ž', datumRodenja: '2019-05-20', datumNabave: '2021-06-10', izvorNabave: 'Uzgajivač Petar Kovač, Sinj', status: 'Aktivan', nastamba: 'Paddock A', tezina: 160, napomena: '' },
      { id: 'ZIV-003', serBroj: 'HR-IST-2020-015', vrsta: 'Ovca', sorta: 'Paška ovca', spol: 'Ž', datumRodenja: '2017-02-10', datumNabave: '2020-04-22', izvorNabave: 'Uzgajivač Mirko Jurić, Pag', status: 'Aktivan', nastamba: 'Pašnjak B', tezina: 45, napomena: 'Sudjeluje u Festival vune' },
      { id: 'ZIV-004', serBroj: 'HR-IST-2020-016', vrsta: 'Ovca', sorta: 'Paška ovca', spol: 'Ž', datumRodenja: '2018-01-05', datumNabave: '2020-04-22', izvorNabave: 'Uzgajivač Mirko Jurić, Pag', status: 'Aktivan', nastamba: 'Pašnjak B', tezina: 42, napomena: '' },
      { id: 'ZIV-005', serBroj: 'HR-POZ-2022-003', vrsta: 'Koza', sorta: 'Hrvatska bijela koza', spol: 'Ž', datumRodenja: '2020-03-12', datumNabave: '2022-03-01', izvorNabave: 'OPG Anić, Knin', status: 'Aktivan', nastamba: 'Kozograd', tezina: 55, napomena: '' },
      { id: 'ZIV-006', serBroj: 'HR-POZ-2019-007', vrsta: 'Svinja', sorta: 'Crna slavonska svinja', spol: 'M', datumRodenja: '2019-08-25', datumNabave: '2019-12-10', izvorNabave: 'Farma Slavonija, Đakovo', status: 'Aktivan', nastamba: 'Svinjac C', tezina: 190, napomena: 'Genetski čisto grlo' },
      { id: 'ZIV-007', serBroj: 'HR-ZG-2023-011', vrsta: 'Kokoš', sorta: 'Zagorska kokoš', spol: 'Ž', datumRodenja: '2022-09-01', datumNabave: '2023-01-15', izvorNabave: 'Zoo Zagreb - razmjena', status: 'Aktivan', nastamba: 'Kokošinjac D', tezina: 2.2, napomena: 'Porijeklo iz uzgajivačkog programa' },
      { id: 'ZIV-008', serBroj: 'HR-ZG-2023-012', vrsta: 'Kokoš', sorta: 'Zagorska kokoš', spol: 'M', datumRodenja: '2022-08-15', datumNabave: '2023-01-15', izvorNabave: 'Zoo Zagreb - razmjena', status: 'Aktivan', nastamba: 'Kokošinjac D', tezina: 3.1, napomena: 'Pijetao' },
    ],
    transakcije: [
      { id: 'T-001', datum: '2024-11-15', tip: 'Prodaja', zivotinjaId: null, vrsta: 'Magarac', kolicina: 1, iznos: 2500, partner: 'OPG Marković, Makarska', napomena: 'Prodaja godišnjeg teleta' },
      { id: 'T-002', datum: '2024-12-01', tip: 'Nabava', zivotinjaId: 'ZIV-007', vrsta: 'Kokoš', kolicina: 2, iznos: 0, partner: 'Zoo Zagreb', napomena: 'Razmjena genetskog materijala' },
      { id: 'T-003', datum: '2025-01-10', tip: 'Okot', zivotinjaId: null, vrsta: 'Ovca', kolicina: 2, iznos: 0, partner: '', napomena: 'Janjenje - 2 jarad' },
      { id: 'T-004', datum: '2025-02-20', tip: 'Uginuće', zivotinjaId: null, vrsta: 'Kokoš', kolicina: 1, iznos: 0, partner: '', napomena: 'Prirodna smrt - starost' },
    ],
    zdravstveni_zapisi: [
      { id: 'ZZ-001', datum: '2025-01-05', zivotinjaId: 'ZIV-001', tip: 'Pregled', dijagnoza: 'Uredan opći nalaz', terapija: 'Bez terapije', veterinar: 'dr. Ana Perić', trosakKn: 120, sljedeciPregled: '2025-07-05', napomena: '' },
      { id: 'ZZ-002', datum: '2025-01-05', zivotinjaId: 'ZIV-003', tip: 'Cijepljenje', dijagnoza: 'Godišnje cijepljenje', terapija: 'Ovilis Heptavac', veterinar: 'dr. Ana Perić', trosakKn: 85, sljedeciPregled: '2026-01-05', napomena: '' },
      { id: 'ZZ-003', datum: '2025-02-18', zivotinjaId: 'ZIV-005', tip: 'Liječenje', dijagnoza: 'Blaga infekcija kopita', terapija: 'Antifungalni spray, 7 dana', veterinar: 'dr. Marko Blažević', trosakKn: 350, sljedeciPregled: '2025-03-04', napomena: 'Prati se oporavak' },
    ],
    dnevno_stanje: [
      { id: 'DS-001', datum: '2025-06-01', zivotinjaId: 'ZIV-001', prehrana: 'Normalna', aktivnost: 'Normalna', ponasanje: 'Miran', tjelesnaTemp: 37.8, napomena: '' },
      { id: 'DS-002', datum: '2025-06-01', zivotinjaId: 'ZIV-003', prehrana: 'Smanjena', aktivnost: 'Smanjena', ponasanje: 'Povučena', tjelesnaTemp: 39.1, napomena: 'Promatrati - povišena temperatura' },
    ],
    mjere: [
      { id: 'MJ-001', naziv: 'Godišnje cijepljenje - ovce', vrstaZivotinja: 'Ovca', rok: '2025-12-31', periodDana: 365, opis: 'Ovilis Heptavac - cijepljenje protiv enterotoksemije', status: 'Aktivna', zadnjaProvedba: '2025-01-05' },
      { id: 'MJ-002', naziv: 'Dezinfekcija nastambi', vrstaZivotinja: 'Sve', rok: '2025-07-01', periodDana: 30, opis: 'Dezinfekcija svih nastambi sredstvima na bazi kvaterni amonijevih soli', status: 'Aktivna', zadnjaProvedba: '2025-05-01' },
      { id: 'MJ-003', naziv: 'Zaštita od komaraca', vrstaZivotinja: 'Sve', rok: '2025-06-15', periodDana: 20, opis: 'Tretman insekticidom - zaštita od komaraca i ostalih insekata', status: 'Aktivna', zadnjaProvedba: '2025-05-20' },
    ],
    inspekcije: [
      { id: 'INS-001', datum: '2024-10-15', tip: 'Veterinarska inspekcija', inspektor: 'Mr. sc. Ivica Stipić', ustanova: 'Veterinarska inspekcija MPPEI', nalaz: 'Pozitivan', dokumentBr: 'VI-2024-SPL-042', napomena: 'Sve nastambe u urednom stanju. Preporučeno proširenje Paddocka A.' },
      { id: 'INS-002', datum: '2024-11-20', tip: 'Inspekcija MZO', inspektor: 'Maja Horvat', ustanova: 'Ministarstvo zaštite okoliša', nalaz: 'Pozitivan', dokumentBr: 'MZO-2024-089', napomena: 'Odobren program zaštite autohtonih pasmina.' },
    ],
    ishrana: [
      { vrstaZivotinja: 'Magarac', jutarniObrok: 'Sijeno - 3 kg, Koncent. hrana - 0.5 kg', podnevniObrok: 'Ispust - slobodna ispaša', vecerniObrok: 'Sijeno - 2 kg, Mineralni lizalac', dnevnaKolicina: '5.5 kg suhe tvari', napomena: 'Svježa voda uvijek dostupna' },
      { vrstaZivotinja: 'Ovca', jutarniObrok: 'Sijeno - 1.5 kg, Peciva za obogaćivanje', podnevniObrok: 'Ispaša na pašnjaku', vecerniObrok: 'Sijeno - 1 kg, Granule 200g', dnevnaKolicina: '2.5 kg', napomena: 'Pojačana prehrana u gestaciji' },
      { vrstaZivotinja: 'Koza', jutarniObrok: 'Sijeno - 2 kg, Voće/povrće', podnevniObrok: 'Ispaša', vecerniObrok: 'Sijeno - 1.5 kg', dnevnaKolicina: '3.5 kg', napomena: '' },
      { vrstaZivotinja: 'Svinja', jutarniObrok: 'Kukuruzna kaša - 2 kg', podnevniObrok: 'Povrće, mekinje - 1 kg', vecerniObrok: 'Kukuruzna kaša - 1.5 kg', dnevnaKolicina: '4.5 kg', napomena: 'Bez aditiva, tradicionalna prehrana' },
      { vrstaZivotinja: 'Kokoš', jutarniObrok: 'Žitarice mješavina - 100g', podnevniObrok: 'Slobodan ispust, insekti', vecerniObrok: 'Kukuruz - 80g', dnevnaKolicina: '180g + ispust', napomena: 'Kreč za nosnost uvijek dostupan' },
    ],
    nabava_hrane: [
      { id: 'NH-001', datum: '2025-05-10', artikl: 'Sijeno 1. košnje', kolicina: '500 kg', cijena: 750, dobavljac: 'OPG Tomljanović, Trilj', racun: 'R-2025-0142', napomena: '' },
      { id: 'NH-002', datum: '2025-05-10', artikl: 'Kukuruz cijeli', kolicina: '200 kg', cijena: 280, dobavljac: 'Agroprodukt d.o.o.', racun: 'R-2025-0143', napomena: '' },
      { id: 'NH-003', datum: '2025-05-25', artikl: 'Mineralni dodaci - komplet', kolicina: '5 vreća', cijena: 320, dobavljac: 'Vetero d.o.o.', racun: 'R-2025-0201', napomena: 'Vitamini A, D, E' },
    ],
    ddd: [
      { id: 'DDD-001', datum: '2025-05-01', tip: 'Dezinfekcija', provoditelj: 'DDD Sanitas Split', nastambe: 'Sve nastambe', sredstvo: 'Virkon S 1%', sljedeci: '2025-06-01', dokumentBr: 'DDD-2025-018', napomena: '' },
      { id: 'DDD-002', datum: '2025-05-20', tip: 'Zaštita od insekata', provoditelj: 'DDD Sanitas Split', nastambe: 'Sve nastambe + ispusti', sredstvo: 'K-Othrine SC 25', sljedeci: '2025-06-09', dokumentBr: 'DDD-2025-024', napomena: 'Komarci, muhe' },
    ],
    lijekovi: [
      { id: 'LIJ-001', datum: '2025-04-15', naziv: 'Ovilis Heptavac', kolicina: '10 doza', dobavljac: 'Medica d.o.o.', racun: 'M-2025-0382', rok: '2026-04-15', napomena: 'Cjepivo za ovce' },
      { id: 'LIJ-002', datum: '2025-05-10', naziv: 'Ivermectin 1%', kolicina: '5 bočica x 50ml', dobavljac: 'Vetero d.o.o.', racun: 'V-2025-0156', rok: '2026-09-30', napomena: 'Antiparazitik' },
      { id: 'LIJ-003', datum: '2025-05-10', naziv: 'Penicilin G 600.000 IJ', kolicina: '20 amp.', dobavljac: 'Medica d.o.o.', racun: 'M-2025-0401', rok: '2026-05-10', napomena: 'Hitna zaliha' },
    ],
    suradnja: [
      { id: 'SUR-001', datum: '2023-01-15', zooVrt: 'Zoo Zagreb', tip: 'Razmjena životinja', opis: 'Razmjena 2 kom. Zagorske kokoši za 1 Posavskog konja - u tijeku pregovora', status: 'Završeno', kontakt: 'dr. Tomislav Babić' },
      { id: 'SUR-002', datum: '2024-06-20', zooVrt: 'Zoo Osijek', tip: 'Stručna suradnja', opis: 'Zajednički projekt zaštite Crne slavonske svinje', status: 'Aktivno', kontakt: 'mr. Vesna Radić' },
    ],
    nastambe: [
      { id: 'NS-001', naziv: 'Paddock A', namjena: 'Magarci', povrsina: '800 m²', kapacitet: 4, status: 'Uredna', zadnjiPregled: '2025-05-01', napomena: '' },
      { id: 'NS-002', naziv: 'Pašnjak B', namjena: 'Ovce', povrsina: '1200 m²', kapacitet: 8, status: 'Uredna', zadnjiPregled: '2025-05-01', napomena: '' },
      { id: 'NS-003', naziv: 'Kozograd', namjena: 'Koze', povrsina: '600 m²', kapacitet: 5, status: 'Uredna', zadnjiPregled: '2025-04-20', napomena: '' },
      { id: 'NS-004', naziv: 'Svinjac C', namjena: 'Svinje', povrsina: '300 m²', kapacitet: 6, status: 'Uredna', zadnjiPregled: '2025-04-20', napomena: '' },
      { id: 'NS-005', naziv: 'Kokošinjac D', namjena: 'Perad', povrsina: '150 m²', kapacitet: 20, status: 'Potrebna sanacija', zadnjiPregled: '2025-03-10', napomena: 'Krov pukotina - prijava MRIPEI' },
    ],
    vet_nalazi: [
      { id: 'VN-001', datum: '2025-02-20', vrsta: 'Uginuće - obdukcija', zivotinja: 'Kokoš - neoznačena', laboratorij: 'Veterinarski zavod Split', nalaz: 'Aspiracija hrane - slučajna smrt', dokumentBr: 'VZS-2025-0081', napomena: '' },
    ]
  };
}

// ---- DATA LAYER ----
function loadDB() {
  const saved = localStorage.getItem(DB_KEY);
  if (saved) return JSON.parse(saved);
  const def = getDefaultData();
  saveDB(def);
  return def;
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

let DB = loadDB();

// ---- NAVIGATION ----
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  if (page) {
    page.classList.add('active');
    document.getElementById('page-title').textContent = page.dataset.title || 'Zoo Vrt Split';
  }
  const navItem = document.querySelector(`[data-page="${pageId}"]`);
  if (navItem) navItem.classList.add('active');

  // Refresh page content
  if (pageId === 'dashboard') renderDashboard();
  if (pageId === 'fond') renderFond();
  if (pageId === 'zdravlje') renderZdravlje();
  if (pageId === 'mjere') renderMjere();
  if (pageId === 'inspekcija') renderInspekcija();
  if (pageId === 'ishrana') renderIshrana();
  if (pageId === 'nabava-hrane') renderNabavaHrane();
  if (pageId === 'ddd') renderDDD();
  if (pageId === 'lijekovi') renderLijekovi();
  if (pageId === 'suradnja') renderSuradnja();
  if (pageId === 'nastambe') renderNastambe();
  if (pageId === 'vet-nalazi') renderVetNalazi();
  if (pageId === 'transakcije') renderTransakcije();
}

// ---- UTILS ----
function genId(prefix) {
  return prefix + '-' + Date.now().toString(36).toUpperCase();
}

function formatDate(d) {
  if (!d) return '-';
  return new Date(d).toLocaleDateString('hr-HR');
}

function today() {
  return new Date().toISOString().split('T')[0];
}

function showToast(msg, type = 'success') {
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.style.cssText = `position:fixed;bottom:24px;right:24px;z-index:9999;padding:14px 20px;border-radius:10px;font-size:13px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.2);animation:fadeIn .3s;`;
  const colors = { success: '#2D6A4F', error: '#C0392B', warning: '#D4A017', info: '#1A6B8A' };
  t.style.background = colors[type] || colors.success;
  t.style.color = 'white';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function confirmDelete(msg, cb) {
  if (confirm(msg || 'Obrisati zapis?')) cb();
}

// ---- MODAL ----
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  const form = document.querySelector(`#${id} form`);
  if (form) form.reset();
}

// ---- DASHBOARD ----
function renderDashboard() {
  const ukupno = DB.zivotinje.filter(z => z.status === 'Aktivan').length;
  const vrsteSet = new Set(DB.zivotinje.filter(z => z.status === 'Aktivan').map(z => z.vrsta));
  const uginaHrana = DB.transakcije.filter(t => t.tip === 'Uginuće').length;
  const nabavljeno = DB.transakcije.filter(t => t.tip === 'Nabava').length;
  const prodano = DB.transakcije.filter(t => t.tip === 'Prodaja').length;
  const okoti = DB.transakcije.filter(t => t.tip === 'Okot').length;

  document.getElementById('stat-ukupno').textContent = ukupno;
  document.getElementById('stat-vrste').textContent = vrsteSet.size;
  document.getElementById('stat-uginuca').textContent = uginaHrana;
  document.getElementById('stat-nastambe').textContent = DB.nastambe.length;

  // Mjere upozorenja
  const danas = new Date();
  const alerts = DB.mjere.filter(m => {
    const rok = new Date(m.rok);
    const diff = (rok - danas) / (1000 * 60 * 60 * 24);
    return diff <= 30;
  });

  const alertDiv = document.getElementById('dashboard-alerts');
  alertDiv.innerHTML = '';
  if (alerts.length === 0) {
    alertDiv.innerHTML = `<div class="alert alert-success">✅ Sve nadređene mjere su uredne. Nema hitnih rokova.</div>`;
  } else {
    alerts.forEach(m => {
      const rok = new Date(m.rok);
      const diff = Math.ceil((rok - danas) / (1000 * 60 * 60 * 24));
      const cls = diff < 0 ? 'alert-danger' : diff < 7 ? 'alert-warning' : 'alert-info';
      const icon = diff < 0 ? '🔴' : diff < 7 ? '⚠️' : 'ℹ️';
      alertDiv.innerHTML += `<div class="alert ${cls}">${icon} <strong>${m.naziv}</strong> — Rok: ${formatDate(m.rok)} ${diff < 0 ? '(PROŠLO!)' : `(za ${diff} dana)`}</div>`;
    });
  }

  // Zadnje transakcije
  const tbody = document.getElementById('dash-transakcije');
  tbody.innerHTML = DB.transakcije.slice(-5).reverse().map(t => `
    <tr>
      <td>${formatDate(t.datum)}</td>
      <td><span class="badge ${tipBadge(t.tip)}">${t.tip}</span></td>
      <td>${t.vrsta}</td>
      <td>${t.partner || '-'}</td>
      <td>${t.napomena || '-'}</td>
    </tr>
  `).join('');

  // Raspodjela po vrstama
  const counts = {};
  DB.zivotinje.filter(z => z.status === 'Aktivan').forEach(z => { counts[z.vrsta] = (counts[z.vrsta] || 0) + 1; });
  const bar = document.getElementById('dash-vrste-bar');
  bar.innerHTML = Object.entries(counts).map(([vrsta, br]) => {
    const pct = Math.round(br / ukupno * 100);
    return `<div style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px"><span>${vrsta}</span><strong>${br} kom (${pct}%)</strong></div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>`;
  }).join('');
}

function tipBadge(tip) {
  const map = { 'Nabava': 'badge-zelena', 'Prodaja': 'badge-zlatna', 'Uginuće': 'badge-crvena', 'Okot': 'badge-plava' };
  return map[tip] || 'badge-siva';
}

// ---- FOND ŽIVOTINJA ----
function renderFond(filter = '') {
  const tbody = document.getElementById('fond-tbody');
  const ziv = DB.zivotinje.filter(z =>
    !filter || z.vrsta.toLowerCase().includes(filter) || z.serBroj.toLowerCase().includes(filter) || z.sorta.toLowerCase().includes(filter)
  );

  if (ziv.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9"><div class="empty-state"><span class="icon">🐾</span>Nema životinja za prikaz</div></td></tr>`;
    return;
  }

  tbody.innerHTML = ziv.map(z => `
    <tr>
      <td><code style="font-size:11px;background:#f0ede8;padding:2px 6px;border-radius:4px">${z.serBroj}</code></td>
      <td><strong>${z.vrsta}</strong></td>
      <td>${z.sorta}</td>
      <td>${z.spol === 'M' ? '♂ Muško' : '♀ Žensko'}</td>
      <td>${formatDate(z.datumRodenja)}</td>
      <td>${z.nastamba}</td>
      <td><span class="badge ${z.status === 'Aktivan' ? 'badge-zelena' : z.status === 'Uginulo' ? 'badge-crvena' : 'badge-siva'}">${z.status}</span></td>
      <td>
        <button class="btn btn-sm btn-info" onclick="editZivotinja('${z.id}')">✏️</button>
        <button class="btn btn-sm btn-warning" onclick="manualEdit('${z.id}')">🔢</button>
        <button class="btn btn-sm btn-danger" onclick="deleteZivotinja('${z.id}')">🗑️</button>
      </td>
    </tr>
  `).join('');
}

function deleteZivotinja(id) {
  confirmDelete('Obrisati ovu životinju iz evidencije?', () => {
    DB.zivotinje = DB.zivotinje.filter(z => z.id !== id);
    saveDB(DB);
    renderFond();
    renderDashboard();
    showToast('Životinja uklonjena iz evidencije.');
  });
}

function editZivotinja(id) {
  const z = DB.zivotinje.find(z => z.id === id);
  if (!z) return;
  document.getElementById('edit-id').value = z.id;
  document.getElementById('edit-serBroj').value = z.serBroj;
  document.getElementById('edit-vrsta').value = z.vrsta;
  document.getElementById('edit-sorta').value = z.sorta;
  document.getElementById('edit-spol').value = z.spol;
  document.getElementById('edit-datumRodenja').value = z.datumRodenja;
  document.getElementById('edit-datumNabave').value = z.datumNabave;
  document.getElementById('edit-izvorNabave').value = z.izvorNabave;
  document.getElementById('edit-status').value = z.status;
  document.getElementById('edit-nastamba').value = z.nastamba;
  document.getElementById('edit-tezina').value = z.tezina;
  document.getElementById('edit-napomena').value = z.napomena;
  openModal('modal-edit-zivotinja');
}

function manualEdit(id) {
  const z = DB.zivotinje.find(z => z.id === id);
  if (!z) return;
  document.getElementById('manual-id').value = z.id;
  document.getElementById('manual-info').textContent = `${z.vrsta} (${z.sorta}) — ${z.serBroj}`;
  document.getElementById('manual-status').value = z.status;
  document.getElementById('manual-napomena').value = z.napomena;
  openModal('modal-manual-edit');
}

function saveManualEdit() {
  const id = document.getElementById('manual-id').value;
  const z = DB.zivotinje.find(z => z.id === id);
  if (!z) return;
  z.status = document.getElementById('manual-status').value;
  z.napomena = document.getElementById('manual-napomena').value;
  if (z.status === 'Uginulo') {
    DB.transakcije.push({ id: genId('T'), datum: today(), tip: 'Uginuće', zivotinjaId: id, vrsta: z.vrsta, kolicina: 1, iznos: 0, partner: '', napomena: 'Ručna izmjena statusa' });
  }
  saveDB(DB);
  closeModal('modal-manual-edit');
  renderFond();
  showToast('Status životinje ažuriran.');
}

function saveEditZivotinja() {
  const id = document.getElementById('edit-id').value;
  const z = DB.zivotinje.find(z => z.id === id);
  if (!z) return;
  z.serBroj = document.getElementById('edit-serBroj').value;
  z.vrsta = document.getElementById('edit-vrsta').value;
  z.sorta = document.getElementById('edit-sorta').value;
  z.spol = document.getElementById('edit-spol').value;
  z.datumRodenja = document.getElementById('edit-datumRodenja').value;
  z.datumNabave = document.getElementById('edit-datumNabave').value;
  z.izvorNabave = document.getElementById('edit-izvorNabave').value;
  z.status = document.getElementById('edit-status').value;
  z.nastamba = document.getElementById('edit-nastamba').value;
  z.tezina = parseFloat(document.getElementById('edit-tezina').value) || 0;
  z.napomena = document.getElementById('edit-napomena').value;
  saveDB(DB);
  closeModal('modal-edit-zivotinja');
  renderFond();
  showToast('Podaci životinje ažurirani.');
}

function saveNovaZivotinja() {
  const z = {
    id: genId('ZIV'),
    serBroj: document.getElementById('nova-serBroj').value,
    vrsta: document.getElementById('nova-vrsta').value,
    sorta: document.getElementById('nova-sorta').value,
    spol: document.getElementById('nova-spol').value,
    datumRodenja: document.getElementById('nova-datumRodenja').value,
    datumNabave: document.getElementById('nova-datumNabave').value || today(),
    izvorNabave: document.getElementById('nova-izvorNabave').value,
    status: 'Aktivan',
    nastamba: document.getElementById('nova-nastamba').value,
    tezina: parseFloat(document.getElementById('nova-tezina').value) || 0,
    napomena: document.getElementById('nova-napomena').value
  };
  if (!z.serBroj || !z.vrsta) { showToast('Serijski broj i vrsta su obavezni!', 'error'); return; }
  DB.zivotinje.push(z);
  DB.transakcije.push({ id: genId('T'), datum: z.datumNabave, tip: 'Nabava', zivotinjaId: z.id, vrsta: z.vrsta, kolicina: 1, iznos: 0, partner: z.izvorNabave, napomena: 'Nova nabava' });
  saveDB(DB);
  closeModal('modal-nova-zivotinja');
  renderFond();
  showToast('Nova životinja dodana u fond.');
}

// ---- TRANSAKCIJE ----
function renderTransakcije(filter = '') {
  const tbody = document.getElementById('transakcije-tbody');
  let tr = DB.transakcije;
  if (filter) tr = tr.filter(t => t.tip === filter);
  tbody.innerHTML = tr.slice().reverse().map(t => `
    <tr>
      <td>${formatDate(t.datum)}</td>
      <td><span class="badge ${tipBadge(t.tip)}">${t.tip}</span></td>
      <td>${t.vrsta}</td>
      <td>${t.kolicina}</td>
      <td>${t.partner || '-'}</td>
      <td>${t.iznos ? t.iznos + ' €' : '-'}</td>
      <td>${t.napomena || '-'}</td>
      <td><button class="btn btn-sm btn-danger" onclick="deleteTransakcija('${t.id}')">🗑️</button></td>
    </tr>
  `).join('');
}

function deleteTransakcija(id) {
  confirmDelete('Obrisati transakciju?', () => {
    DB.transakcije = DB.transakcije.filter(t => t.id !== id);
    saveDB(DB);
    renderTransakcije();
    showToast('Transakcija obrisana.');
  });
}

function saveNovaTransakcija() {
  const t = {
    id: genId('T'),
    datum: document.getElementById('tr-datum').value || today(),
    tip: document.getElementById('tr-tip').value,
    vrsta: document.getElementById('tr-vrsta').value,
    kolicina: parseInt(document.getElementById('tr-kolicina').value) || 1,
    partner: document.getElementById('tr-partner').value,
    iznos: parseFloat(document.getElementById('tr-iznos').value) || 0,
    napomena: document.getElementById('tr-napomena').value
  };
  if (t.tip === 'Okot' || t.tip === 'Nabava') {
    const novaBroj = t.kolicina;
    for (let i = 0; i < novaBroj; i++) {
      DB.zivotinje.push({
        id: genId('ZIV'), serBroj: 'PRIVREMENI-' + Date.now() + '-' + i,
        vrsta: t.vrsta, sorta: t.vrsta, spol: '?',
        datumRodenja: t.datum, datumNabave: t.datum,
        izvorNabave: t.tip === 'Okot' ? 'Okot u Zoo vrtu' : t.partner,
        status: 'Aktivan', nastamba: '-', tezina: 0, napomena: t.tip === 'Okot' ? 'Princova - dodijeliti serijski broj' : ''
      });
    }
  }
  DB.transakcije.push(t);
  saveDB(DB);
  closeModal('modal-nova-transakcija');
  renderTransakcije();
  renderDashboard();
  showToast('Transakcija zapisana.');
}

// ---- ZDRAVLJE ----
function renderZdravlje() {
  const tbody = document.getElementById('zdravlje-tbody');
  tbody.innerHTML = DB.zdravstveni_zapisi.slice().reverse().map(z => {
    const ziv = DB.zivotinje.find(a => a.id === z.zivotinjaId);
    return `<tr>
      <td>${formatDate(z.datum)}</td>
      <td>${ziv ? ziv.serBroj + ' - ' + ziv.vrsta : z.zivotinjaId || '-'}</td>
      <td><span class="badge ${z.tip === 'Liječenje' ? 'badge-crvena' : z.tip === 'Cijepljenje' ? 'badge-plava' : 'badge-zelena'}">${z.tip}</span></td>
      <td>${z.dijagnoza}</td>
      <td>${z.terapija || '-'}</td>
      <td>${z.veterinar}</td>
      <td>${formatDate(z.sljedeciPregled)}</td>
      <td><button class="btn btn-sm btn-danger" onclick="deleteZdravlje('${z.id}')">🗑️</button></td>
    </tr>`;
  }).join('');

  // Dnevno stanje
  const dsTbody = document.getElementById('dnevno-stanje-tbody');
  dsTbody.innerHTML = DB.dnevno_stanje.slice().reverse().map(d => {
    const ziv = DB.zivotinje.find(a => a.id === d.zivotinjaId);
    const tempClass = d.tjelesnaTemp > 39.5 ? 'badge-crvena' : d.tjelesnaTemp > 38.5 ? 'badge-zlatna' : 'badge-zelena';
    return `<tr>
      <td>${formatDate(d.datum)}</td>
      <td>${ziv ? ziv.serBroj + ' - ' + ziv.vrsta : '-'}</td>
      <td>${d.prehrana}</td>
      <td>${d.aktivnost}</td>
      <td>${d.ponasanje}</td>
      <td><span class="badge ${tempClass}">${d.tjelesnaTemp} °C</span></td>
      <td>${d.napomena || '-'}</td>
      <td><button class="btn btn-sm btn-danger" onclick="deleteDnevnoStanje('${d.id}')">🗑️</button></td>
    </tr>`;
  }).join('');
}

function deleteZdravlje(id) {
  confirmDelete('Obrisati zapis?', () => {
    DB.zdravstveni_zapisi = DB.zdravstveni_zapisi.filter(z => z.id !== id);
    saveDB(DB); renderZdravlje(); showToast('Zapis obrisan.');
  });
}

function deleteDnevnoStanje(id) {
  confirmDelete('Obrisati zapis?', () => {
    DB.dnevno_stanje = DB.dnevno_stanje.filter(d => d.id !== id);
    saveDB(DB); renderZdravlje(); showToast('Zapis obrisan.');
  });
}

function populateZivotinjeSelect(selectId) {
  const sel = document.getElementById(selectId);
  if (!sel) return;
  sel.innerHTML = '<option value="">Odaberi životinju</option>' +
    DB.zivotinje.filter(z => z.status === 'Aktivan').map(z => `<option value="${z.id}">${z.serBroj} - ${z.vrsta} (${z.sorta})</option>`).join('');
}

function saveZdravstveniZapis() {
  const z = {
    id: genId('ZZ'),
    datum: document.getElementById('zz-datum').value || today(),
    zivotinjaId: document.getElementById('zz-zivotinja').value,
    tip: document.getElementById('zz-tip').value,
    dijagnoza: document.getElementById('zz-dijagnoza').value,
    terapija: document.getElementById('zz-terapija').value,
    veterinar: document.getElementById('zz-veterinar').value,
    trosakKn: parseFloat(document.getElementById('zz-trosak').value) || 0,
    sljedeciPregled: document.getElementById('zz-sljedeci').value,
    napomena: document.getElementById('zz-napomena').value
  };
  DB.zdravstveni_zapisi.push(z);
  saveDB(DB);
  closeModal('modal-novi-zdravlje');
  renderZdravlje();
  showToast('Zdravstveni zapis dodan.');
}

function saveDnevnoStanje() {
  const d = {
    id: genId('DS'),
    datum: document.getElementById('ds-datum').value || today(),
    zivotinjaId: document.getElementById('ds-zivotinja').value,
    prehrana: document.getElementById('ds-prehrana').value,
    aktivnost: document.getElementById('ds-aktivnost').value,
    ponasanje: document.getElementById('ds-ponasanje').value,
    tjelesnaTemp: parseFloat(document.getElementById('ds-temp').value) || 38.5,
    napomena: document.getElementById('ds-napomena').value
  };
  DB.dnevno_stanje.push(d);
  saveDB(DB);
  closeModal('modal-novo-dnevno-stanje');
  renderZdravlje();
  showToast('Dnevno stanje zabilježeno.');
}

// ---- MJERE ----
function renderMjere() {
  const tbody = document.getElementById('mjere-tbody');
  const danas = new Date();
  tbody.innerHTML = DB.mjere.map(m => {
    const rok = new Date(m.rok);
    const diff = Math.ceil((rok - danas) / (1000 * 60 * 60 * 24));
    const statusCls = diff < 0 ? 'badge-crvena' : diff < 14 ? 'badge-zlatna' : 'badge-zelena';
    const rokLabel = diff < 0 ? `⚠️ PROŠLO (${Math.abs(diff)} dana)` : `za ${diff} dana`;
    return `<tr>
      <td><strong>${m.naziv}</strong></td>
      <td>${m.vrstaZivotinja}</td>
      <td>${formatDate(m.zadnjaProvedba)}</td>
      <td>${m.periodDana} dana</td>
      <td>${formatDate(m.rok)} <span class="badge ${statusCls}" style="margin-left:6px">${rokLabel}</span></td>
      <td>${m.opis}</td>
      <td>
        <button class="btn btn-sm btn-success" onclick="provediMjeru('${m.id}')">✅ Provedeno</button>
        <button class="btn btn-sm btn-danger" onclick="deleteMjera('${m.id}')">🗑️</button>
      </td>
    </tr>`;
  }).join('');
}

function provediMjeru(id) {
  const m = DB.mjere.find(m => m.id === id);
  if (!m) return;
  m.zadnjaProvedba = today();
  const d = new Date();
  d.setDate(d.getDate() + m.periodDana);
  m.rok = d.toISOString().split('T')[0];
  saveDB(DB);
  renderMjere();
  showToast('Mjera označena kao provedena. Novi rok izračunat.');
}

function deleteMjera(id) {
  confirmDelete('Obrisati mjeru?', () => {
    DB.mjere = DB.mjere.filter(m => m.id !== id);
    saveDB(DB); renderMjere(); showToast('Mjera obrisana.');
  });
}

function saveNovaMjera() {
  const m = {
    id: genId('MJ'),
    naziv: document.getElementById('mj-naziv').value,
    vrstaZivotinja: document.getElementById('mj-vrsta').value,
    periodDana: parseInt(document.getElementById('mj-period').value) || 365,
    opis: document.getElementById('mj-opis').value,
    status: 'Aktivna',
    zadnjaProvedba: '-',
    rok: document.getElementById('mj-rok').value || today()
  };
  DB.mjere.push(m);
  saveDB(DB);
  closeModal('modal-nova-mjera');
  renderMjere();
  showToast('Nova mjera dodana.');
}

// ---- INSPEKCIJA ----
function renderInspekcija() {
  const tbody = document.getElementById('inspekcija-tbody');
  tbody.innerHTML = DB.inspekcije.slice().reverse().map(i => `
    <tr>
      <td>${formatDate(i.datum)}</td>
      <td>${i.tip}</td>
      <td>${i.inspektor}</td>
      <td>${i.ustanova}</td>
      <td><span class="badge ${i.nalaz === 'Pozitivan' ? 'badge-zelena' : i.nalaz === 'Negativan' ? 'badge-crvena' : 'badge-zlatna'}">${i.nalaz}</span></td>
      <td><code style="font-size:11px">${i.dokumentBr}</code></td>
      <td>${i.napomena || '-'}</td>
      <td><button class="btn btn-sm btn-danger" onclick="deleteInspekcija('${i.id}')">🗑️</button></td>
    </tr>
  `).join('');
}

function deleteInspekcija(id) {
  confirmDelete('Obrisati inspekcijski zapis?', () => {
    DB.inspekcije = DB.inspekcije.filter(i => i.id !== id);
    saveDB(DB); renderInspekcija(); showToast('Zapis obrisan.');
  });
}

function saveNovaInspekcija() {
  const i = {
    id: genId('INS'),
    datum: document.getElementById('ins-datum').value || today(),
    tip: document.getElementById('ins-tip').value,
    inspektor: document.getElementById('ins-inspektor').value,
    ustanova: document.getElementById('ins-ustanova').value,
    nalaz: document.getElementById('ins-nalaz').value,
    dokumentBr: document.getElementById('ins-dokument').value,
    napomena: document.getElementById('ins-napomena').value
  };
  DB.inspekcije.push(i);
  saveDB(DB);
  closeModal('modal-nova-inspekcija');
  renderInspekcija();
  showToast('Inspekcijski zapis dodan.');
}

// ---- ISHRANA ----
function renderIshrana() {
  const tbody = document.getElementById('ishrana-tbody');
  tbody.innerHTML = DB.ishrana.map((i, idx) => `
    <tr>
      <td><strong>${i.vrstaZivotinja}</strong></td>
      <td>${i.jutarniObrok}</td>
      <td>${i.podnevniObrok}</td>
      <td>${i.vecerniObrok}</td>
      <td>${i.dnevnaKolicina}</td>
      <td>${i.napomena || '-'}</td>
      <td>
        <button class="btn btn-sm btn-info" onclick="editIshrana(${idx})">✏️</button>
        <button class="btn btn-sm btn-danger" onclick="deleteIshrana(${idx})">🗑️</button>
      </td>
    </tr>
  `).join('');
}

function editIshrana(idx) {
  const i = DB.ishrana[idx];
  document.getElementById('ish-idx').value = idx;
  document.getElementById('ish-vrsta').value = i.vrstaZivotinja;
  document.getElementById('ish-jutro').value = i.jutarniObrok;
  document.getElementById('ish-podne').value = i.podnevniObrok;
  document.getElementById('ish-vecer').value = i.vecerniObrok;
  document.getElementById('ish-kolicina').value = i.dnevnaKolicina;
  document.getElementById('ish-napomena').value = i.napomena;
  openModal('modal-edit-ishrana');
}

function saveEditIshrana() {
  const idx = parseInt(document.getElementById('ish-idx').value);
  DB.ishrana[idx] = {
    vrstaZivotinja: document.getElementById('ish-vrsta').value,
    jutarniObrok: document.getElementById('ish-jutro').value,
    podnevniObrok: document.getElementById('ish-podne').value,
    vecerniObrok: document.getElementById('ish-vecer').value,
    dnevnaKolicina: document.getElementById('ish-kolicina').value,
    napomena: document.getElementById('ish-napomena').value
  };
  saveDB(DB);
  closeModal('modal-edit-ishrana');
  renderIshrana();
  showToast('Tablica ishrane ažurirana.');
}

function deleteIshrana(idx) {
  confirmDelete('Obrisati zapis ishrane?', () => {
    DB.ishrana.splice(idx, 1);
    saveDB(DB); renderIshrana(); showToast('Zapis obrisan.');
  });
}

function saveNovaIshrana() {
  DB.ishrana.push({
    vrstaZivotinja: document.getElementById('nova-ish-vrsta').value,
    jutarniObrok: document.getElementById('nova-ish-jutro').value,
    podnevniObrok: document.getElementById('nova-ish-podne').value,
    vecerniObrok: document.getElementById('nova-ish-vecer').value,
    dnevnaKolicina: document.getElementById('nova-ish-kolicina').value,
    napomena: document.getElementById('nova-ish-napomena').value
  });
  saveDB(DB);
  closeModal('modal-nova-ishrana');
  renderIshrana();
  showToast('Novi zapis ishrane dodan.');
}

// ---- NABAVA HRANE ----
function renderNabavaHrane() {
  const tbody = document.getElementById('nabava-hrane-tbody');
  const ukupno = DB.nabava_hrane.reduce((s, n) => s + (n.cijena || 0), 0);
  document.getElementById('nabava-hrane-ukupno').textContent = ukupno.toFixed(2) + ' €';
  tbody.innerHTML = DB.nabava_hrane.slice().reverse().map(n => `
    <tr>
      <td>${formatDate(n.datum)}</td>
      <td><strong>${n.artikl}</strong></td>
      <td>${n.kolicina}</td>
      <td><strong>${n.cijena} €</strong></td>
      <td>${n.dobavljac}</td>
      <td><code style="font-size:11px">${n.racun}</code></td>
      <td>${n.napomena || '-'}</td>
      <td><button class="btn btn-sm btn-danger" onclick="deleteNabavaHrane('${n.id}')">🗑️</button></td>
    </tr>
  `).join('');
}

function deleteNabavaHrane(id) {
  confirmDelete('Obrisati nabavu?', () => {
    DB.nabava_hrane = DB.nabava_hrane.filter(n => n.id !== id);
    saveDB(DB); renderNabavaHrane(); showToast('Nabava obrisana.');
  });
}

function saveNovaNabavaHrane() {
  const n = {
    id: genId('NH'),
    datum: document.getElementById('nh-datum').value || today(),
    artikl: document.getElementById('nh-artikl').value,
    kolicina: document.getElementById('nh-kolicina').value,
    cijena: parseFloat(document.getElementById('nh-cijena').value) || 0,
    dobavljac: document.getElementById('nh-dobavljac').value,
    racun: document.getElementById('nh-racun').value,
    napomena: document.getElementById('nh-napomena').value
  };
  DB.nabava_hrane.push(n);
  saveDB(DB);
  closeModal('modal-nova-nabava-hrane');
  renderNabavaHrane();
  showToast('Nabava hrane dodana.');
}

// ---- DDD ----
function renderDDD() {
  const tbody = document.getElementById('ddd-tbody');
  tbody.innerHTML = DB.ddd.slice().reverse().map(d => {
    const sljedeci = new Date(d.sljedeci);
    const diff = Math.ceil((sljedeci - new Date()) / (1000 * 60 * 60 * 24));
    const cls = diff < 0 ? 'badge-crvena' : diff < 7 ? 'badge-zlatna' : 'badge-zelena';
    return `<tr>
      <td>${formatDate(d.datum)}</td>
      <td><span class="badge badge-plava">${d.tip}</span></td>
      <td>${d.provoditelj}</td>
      <td>${d.nastambe}</td>
      <td>${d.sredstvo}</td>
      <td><span class="badge ${cls}">${formatDate(d.sljedeci)}</span></td>
      <td><code style="font-size:11px">${d.dokumentBr}</code></td>
      <td><button class="btn btn-sm btn-danger" onclick="deleteDDD('${d.id}')">🗑️</button></td>
    </tr>`;
  }).join('');
}

function deleteDDD(id) {
  confirmDelete('Obrisati DDD zapis?', () => {
    DB.ddd = DB.ddd.filter(d => d.id !== id);
    saveDB(DB); renderDDD(); showToast('Zapis obrisan.');
  });
}

function saveNovaDDD() {
  const d = {
    id: genId('DDD'),
    datum: document.getElementById('ddd-datum').value || today(),
    tip: document.getElementById('ddd-tip').value,
    provoditelj: document.getElementById('ddd-provoditelj').value,
    nastambe: document.getElementById('ddd-nastambe').value,
    sredstvo: document.getElementById('ddd-sredstvo').value,
    sljedeci: document.getElementById('ddd-sljedeci').value,
    dokumentBr: document.getElementById('ddd-dokument').value,
    napomena: document.getElementById('ddd-napomena').value
  };
  DB.ddd.push(d);
  saveDB(DB);
  closeModal('modal-nova-ddd');
  renderDDD();
  showToast('DDD mjera dodana.');
}

// ---- LIJEKOVI ----
function renderLijekovi() {
  const tbody = document.getElementById('lijekovi-tbody');
  tbody.innerHTML = DB.lijekovi.slice().reverse().map(l => {
    const rok = new Date(l.rok);
    const diff = Math.ceil((rok - new Date()) / (1000 * 60 * 60 * 24));
    const cls = diff < 0 ? 'badge-crvena' : diff < 60 ? 'badge-zlatna' : 'badge-zelena';
    return `<tr>
      <td>${formatDate(l.datum)}</td>
      <td><strong>${l.naziv}</strong></td>
      <td>${l.kolicina}</td>
      <td>${l.dobavljac}</td>
      <td><code style="font-size:11px">${l.racun}</code></td>
      <td><span class="badge ${cls}">${formatDate(l.rok)}</span></td>
      <td>${l.napomena || '-'}</td>
      <td><button class="btn btn-sm btn-danger" onclick="deleteLijek('${l.id}')">🗑️</button></td>
    </tr>`;
  }).join('');
}

function deleteLijek(id) {
  confirmDelete('Obrisati lijek?', () => {
    DB.lijekovi = DB.lijekovi.filter(l => l.id !== id);
    saveDB(DB); renderLijekovi(); showToast('Lijek obrisan.');
  });
}

function saveNoviLijek() {
  const l = {
    id: genId('LIJ'),
    datum: document.getElementById('lij-datum').value || today(),
    naziv: document.getElementById('lij-naziv').value,
    kolicina: document.getElementById('lij-kolicina').value,
    dobavljac: document.getElementById('lij-dobavljac').value,
    racun: document.getElementById('lij-racun').value,
    rok: document.getElementById('lij-rok').value,
    napomena: document.getElementById('lij-napomena').value
  };
  DB.lijekovi.push(l);
  saveDB(DB);
  closeModal('modal-novi-lijek');
  renderLijekovi();
  showToast('Lijek/preparat dodan.');
}

// ---- SURADNJA ----
function renderSuradnja() {
  const tbody = document.getElementById('suradnja-tbody');
  tbody.innerHTML = DB.suradnja.slice().reverse().map(s => `
    <tr>
      <td>${formatDate(s.datum)}</td>
      <td><strong>${s.zooVrt}</strong></td>
      <td><span class="badge badge-plava">${s.tip}</span></td>
      <td>${s.opis}</td>
      <td>${s.kontakt}</td>
      <td><span class="badge ${s.status === 'Aktivno' ? 'badge-zelena' : s.status === 'Završeno' ? 'badge-siva' : 'badge-zlatna'}">${s.status}</span></td>
      <td><button class="btn btn-sm btn-danger" onclick="deleteSuradnja('${s.id}')">🗑️</button></td>
    </tr>
  `).join('');
}

function deleteSuradnja(id) {
  confirmDelete('Obrisati zapis?', () => {
    DB.suradnja = DB.suradnja.filter(s => s.id !== id);
    saveDB(DB); renderSuradnja(); showToast('Zapis obrisan.');
  });
}

function saveNovaSuradnja() {
  const s = {
    id: genId('SUR'),
    datum: document.getElementById('sur-datum').value || today(),
    zooVrt: document.getElementById('sur-zoovrt').value,
    tip: document.getElementById('sur-tip').value,
    opis: document.getElementById('sur-opis').value,
    kontakt: document.getElementById('sur-kontakt').value,
    status: document.getElementById('sur-status').value
  };
  DB.suradnja.push(s);
  saveDB(DB);
  closeModal('modal-nova-suradnja');
  renderSuradnja();
  showToast('Suradnja dodana.');
}

// ---- NASTAMBE ----
function renderNastambe() {
  const tbody = document.getElementById('nastambe-tbody');
  tbody.innerHTML = DB.nastambe.map(n => `
    <tr>
      <td><strong>${n.naziv}</strong></td>
      <td>${n.namjena}</td>
      <td>${n.povrsina}</td>
      <td>${n.kapacitet}</td>
      <td><span class="badge ${n.status === 'Uredna' ? 'badge-zelena' : 'badge-crvena'}">${n.status}</span></td>
      <td>${formatDate(n.zadnjiPregled)}</td>
      <td>${n.napomena || '-'}</td>
      <td>
        <button class="btn btn-sm btn-info" onclick="editNastamba('${n.id}')">✏️</button>
        <button class="btn btn-sm btn-danger" onclick="deleteNastamba('${n.id}')">🗑️</button>
      </td>
    </tr>
  `).join('');
}

function editNastamba(id) {
  const n = DB.nastambe.find(n => n.id === id);
  if (!n) return;
  document.getElementById('nas-id').value = n.id;
  document.getElementById('nas-naziv').value = n.naziv;
  document.getElementById('nas-namjena').value = n.namjena;
  document.getElementById('nas-povrsina').value = n.povrsina;
  document.getElementById('nas-kapacitet').value = n.kapacitet;
  document.getElementById('nas-status').value = n.status;
  document.getElementById('nas-pregled').value = n.zadnjiPregled;
  document.getElementById('nas-napomena').value = n.napomena;
  openModal('modal-edit-nastamba');
}

function saveEditNastamba() {
  const id = document.getElementById('nas-id').value;
  const n = DB.nastambe.find(n => n.id === id);
  if (!n) return;
  n.naziv = document.getElementById('nas-naziv').value;
  n.namjena = document.getElementById('nas-namjena').value;
  n.povrsina = document.getElementById('nas-povrsina').value;
  n.kapacitet = parseInt(document.getElementById('nas-kapacitet').value) || 0;
  n.status = document.getElementById('nas-status').value;
  n.zadnjiPregled = document.getElementById('nas-pregled').value;
  n.napomena = document.getElementById('nas-napomena').value;
  saveDB(DB);
  closeModal('modal-edit-nastamba');
  renderNastambe();
  showToast('Nastamba ažurirana.');
}

function deleteNastamba(id) {
  confirmDelete('Obrisati nastambu?', () => {
    DB.nastambe = DB.nastambe.filter(n => n.id !== id);
    saveDB(DB); renderNastambe(); showToast('Nastamba obrisana.');
  });
}

function saveNovaNastamba() {
  const n = {
    id: genId('NS'),
    naziv: document.getElementById('nova-nas-naziv').value,
    namjena: document.getElementById('nova-nas-namjena').value,
    povrsina: document.getElementById('nova-nas-povrsina').value,
    kapacitet: parseInt(document.getElementById('nova-nas-kapacitet').value) || 0,
    status: document.getElementById('nova-nas-status').value,
    zadnjiPregled: today(),
    napomena: document.getElementById('nova-nas-napomena').value
  };
  DB.nastambe.push(n);
  saveDB(DB);
  closeModal('modal-nova-nastamba');
  renderNastambe();
  showToast('Nastamba dodana.');
}

// ---- VET NALAZI ----
function renderVetNalazi() {
  const tbody = document.getElementById('vet-nalazi-tbody');
  tbody.innerHTML = DB.vet_nalazi.slice().reverse().map(v => `
    <tr>
      <td>${formatDate(v.datum)}</td>
      <td><span class="badge badge-plava">${v.vrsta}</span></td>
      <td>${v.zivotinja}</td>
      <td>${v.laboratorij}</td>
      <td>${v.nalaz}</td>
      <td><code style="font-size:11px">${v.dokumentBr}</code></td>
      <td>${v.napomena || '-'}</td>
      <td><button class="btn btn-sm btn-danger" onclick="deleteVetNalaz('${v.id}')">🗑️</button></td>
    </tr>
  `).join('');
}

function deleteVetNalaz(id) {
  confirmDelete('Obrisati nalaz?', () => {
    DB.vet_nalazi = DB.vet_nalazi.filter(v => v.id !== id);
    saveDB(DB); renderVetNalazi(); showToast('Nalaz obrisan.');
  });
}

function saveNoviVetNalaz() {
  const v = {
    id: genId('VN'),
    datum: document.getElementById('vn-datum').value || today(),
    vrsta: document.getElementById('vn-vrsta').value,
    zivotinja: document.getElementById('vn-zivotinja').value,
    laboratorij: document.getElementById('vn-laboratorij').value,
    nalaz: document.getElementById('vn-nalaz').value,
    dokumentBr: document.getElementById('vn-dokument').value,
    napomena: document.getElementById('vn-napomena').value
  };
  DB.vet_nalazi.push(v);
  saveDB(DB);
  closeModal('modal-novi-vet-nalaz');
  renderVetNalazi();
  showToast('Veterinarski nalaz dodan.');
}

// ---- EXPORT ----
function exportToCSV(data, filename) {
  if (!data || data.length === 0) { showToast('Nema podataka za export', 'warning'); return; }
  const keys = Object.keys(data[0]);
  const csv = [keys.join(','), ...data.map(row => keys.map(k => `"${(row[k] || '').toString().replace(/"/g, '""')}"`).join(','))].join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  showToast('CSV export uspješan.');
}

function exportAll() {
  exportToCSV(DB.zivotinje, 'zivotinje.csv');
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  // Set today date in topbar
  document.getElementById('topbar-date').textContent = new Date().toLocaleDateString('hr-HR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  showPage('dashboard');
});
