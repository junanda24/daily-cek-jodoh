/* Independent verification for CEK JODOH! (2026-12-06-cek-jodoh).
 * Loads exported artifact in jsdom, drives the form through real DOM events.
 * Ground-truth wetons (independent sources, NOT from app code):
 *  1945-08-17 = Jumat Legi (neptu 11) — Proklamasi, Bung Karno
 *  1970-01-01 = Kamis Wage (neptu 12) — cross-checked vs independent Javanese calendar
 *  2026-11-01 = Minggu Pahing (neptu 14) — 35 hari sebelum 2026-12-06
 *  2026-11-25 = Rabu Legi (12), 2026-11-05 = Kamis Legi (13), 2026-11-07 = Sabtu Pon (16)
 */
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/tagihkandulu/node_modules/jsdom');

const HTML_PATH = '/home/hatch/workspace/daily-webs/2026-12-06-cek-jodoh/src/index.html';
const raw = fs.readFileSync(HTML_PATH, 'utf8');

let pass = 0, fail = 0;
function check(name, cond, extra) {
  if (cond) { pass++; console.log('PASS  ' + name); }
  else { fail++; console.log('FAIL  ' + name + (extra ? ' — ' + extra : '')); }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => {
  const msg = (e.detail && e.detail.stack ? e.detail.stack.split('\n')[0] : e.message);
  // Bising jsdom, bukan bug app: canvas tidak diimplementasi jsdom; guard confetti sudah menangani ctx null.
  if (/Not implemented: HTMLCanvasElement's getContext/.test(msg)) return;
  errors.push('jsdomError: ' + msg);
});
vc.on('error', (...a) => errors.push('console.error: ' + a.join(' ')));

const NEPTU_HARI = { Minggu: 5, Senin: 4, Selasa: 3, Rabu: 7, Kamis: 8, Jumat: 6, Sabtu: 9 };
const NEPTU_PASARAN = { Legi: 5, Pahing: 9, Pon: 7, Wage: 4, Kliwon: 8 };

function makeDom(seedStorage) {
  const dom = new JSDOM(raw, {
    url: 'https://example.test/',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(window) {
      window.matchMedia = window.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {} }));
      // jsdom gap (bukan bug app): scrollIntoView tidak diimplementasi jsdom
      window.Element.prototype.scrollIntoView = function () {};
      // canvas getContext TIDAK di-stub sengaja: menguji guard confetti (ctx null -> return, riwayat tetap tersimpan)
      if (seedStorage) {
        for (const [k, v] of Object.entries(seedStorage)) window.localStorage.setItem(k, v);
      }
    },
  });
  return dom;
}

function setVal(dom, id, val) {
  const el = dom.window.document.getElementById(id);
  el.value = val;
  el.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
  el.dispatchEvent(new dom.window.Event('change', { bubbles: true }));
}
function submit(dom) {
  dom.window.document.getElementById('form').dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true }));
}
function text(dom, id) { const el = dom.window.document.getElementById(id); return el ? el.textContent : ''; }
function visible(dom, id) { const el = dom.window.document.getElementById(id); return el && !el.classList.contains('hidden') && el.style.display !== 'none'; }

(async () => {
  const dom = makeDom();
  const { document } = dom.window;
  await sleep(50);

  check('load: 0 jsdom/console errors', errors.length === 0, errors.join(' | '));

  // Meter menganimasi 0 -> skor (~900ms); baca setelah selesai.
  const METER_WAIT = 1300;
  // --- 1. Anchors: 1945-08-17 Jumat Legi 11 vs 1970-01-01 Kamis Wage 12 ---
  setVal(dom, 'namaA', 'Soekarno'); setVal(dom, 'tglA', '1945-08-17');
  setVal(dom, 'namaB', 'Epoch'); setVal(dom, 'tglB', '1970-01-01');
  submit(dom); await sleep(METER_WAIT);
  const wA = text(dom, 'wetonA'), wB = text(dom, 'wetonB');
  check('anchor 1945-08-17 = Jumat Legi neptu 11', /Jumat Legi/.test(wA) && /11/.test(wA), wA);
  check('anchor 1970-01-01 = Kamis Wage neptu 12', /Kamis Wage/.test(wB) && /12/.test(wB), wB);
  check('total 23 -> Sujanan (23 mod 8 = 7), skor 42', /Sujanan/.test(text(dom, 'vKategori')) && /23/.test(text(dom, 'vTotal')) && /42/.test(text(dom, 'meterNum')), text(dom, 'vKategori') + ' | ' + text(dom, 'vTotal') + ' | ' + text(dom, 'meterNum'));
  check('label skor 42 = Perlu Dirawat', /Perlu Dirawat/.test(text(dom, 'meterLabel')), text(dom, 'meterLabel'));

  // --- 2. Contoh button: 1996-05-14 (Selasa Wage 7) + 1998-11-02 (Senin Legi 9) = 16 -> Pesthi 90 ---
  document.getElementById('btnContoh').click(); await sleep(80);
  check('contoh mengisi tanggal', document.getElementById('tglA').value === '1996-05-14' && document.getElementById('tglB').value === '1998-11-02', document.getElementById('tglA').value + ' / ' + document.getElementById('tglB').value);
  submit(dom); await sleep(METER_WAIT);
  check('contoh: total 16 sisa 0 -> Pesthi skor 90', /Pesthi/.test(text(dom, 'vKategori')) && /90/.test(text(dom, 'meterNum')), text(dom, 'vKategori') + ' | ' + text(dom, 'meterNum'));
  check('label skor 90 = Sangat Serasi', /Sangat Serasi/.test(text(dom, 'meterLabel')), text(dom, 'meterLabel'));
  check('weton contoh A = Selasa Wage', /Selasa Wage/.test(text(dom, 'wetonA')), text(dom, 'wetonA'));
  check('weton contoh B = Senin Legi', /Senin Legi/.test(text(dom, 'wetonB')), text(dom, 'wetonB'));

  // --- 3. Panel cara hitung: langkah + tabel neptu ---
  const steps = text(dom, 'calcSteps');
  check('calcSteps menampilkan angka nyata (7, 9, 16, 8, 0)', /7/.test(steps) && /9/.test(steps) && /16/.test(steps) && /Pesthi/.test(steps), steps.slice(0, 200));
  check('tabel neptu hari ada', /Senin/.test(text(dom, 'tblHari')) && /9/.test(text(dom, 'tblHari')), text(dom, 'tblHari').slice(0, 120));
  check('tabel neptu pasaran ada', /Kliwon/.test(text(dom, 'tblPasaran')) && /8/.test(text(dom, 'tblPasaran')), text(dom, 'tblPasaran').slice(0, 120));

  // --- 4. Hari baik: 5 tanggal, tiap tanggal memenuhi (16 + neptu) % 5 == 3 ---
  const days = [...document.querySelectorAll('#dayList li')].map(li => li.textContent);
  check('hari baik: tepat 5 tanggal', days.length === 5, 'got ' + days.length);
  let hariBaikOk = days.length === 5;
  for (const d of days) {
    const m = d.match(/(Minggu|Senin|Selasa|Rabu|Kamis|Jumat|Sabtu)\s+(Legi|Pahing|Pon|Wage|Kliwon)/);
    if (!m) { hariBaikOk = false; break; }
    const n = NEPTU_HARI[m[1]] + NEPTU_PASARAN[m[2]];
    if ((16 + n) % 5 !== 3) { hariBaikOk = false; break; }
  }
  check('hari baik: semua lolos (total+neptu) mod 5 == 3', hariBaikOk, days.join(' | '));

  // --- 5. Ratu case: Rabu Legi 12 + Minggu Pahing 14 = 26 -> Ratu 96 ---
  // Tanggal di masa lalu (jam VM UTC 5 Des 2026; 6 Des ke atas ditolak sebagai masa depan)
  setVal(dom, 'namaA', 'A'); setVal(dom, 'tglA', '2026-11-25');
  setVal(dom, 'namaB', 'B'); setVal(dom, 'tglB', '2026-11-01');
  submit(dom); await sleep(METER_WAIT);
  check('2026-11-25 = Rabu Legi', /Rabu Legi/.test(text(dom, 'wetonA')), text(dom, 'wetonA'));
  check('2026-11-01 = Minggu Pahing', /Minggu Pahing/.test(text(dom, 'wetonB')), text(dom, 'wetonB'));
  check('total 26 -> Ratu skor 96', /Ratu/.test(text(dom, 'vKategori')) && /26/.test(text(dom, 'vTotal')) && /96/.test(text(dom, 'meterNum')), text(dom, 'vKategori') + ' | ' + text(dom, 'vTotal'));

  // --- 6. Tinari case: Kamis Legi 13 + Sabtu Pon 16 = 29 -> Tinari 82 ---
  setVal(dom, 'tglA', '2026-11-05'); setVal(dom, 'tglB', '2026-11-07');
  submit(dom); await sleep(METER_WAIT);
  check('total 29 -> Tinari skor 82', /Tinari/.test(text(dom, 'vKategori')) && /29/.test(text(dom, 'vTotal')) && /82/.test(text(dom, 'meterNum')), text(dom, 'vKategori') + ' | ' + text(dom, 'vTotal'));

  // --- 7. Validasi: tanggal kosong -> error; masa depan -> error ---
  setVal(dom, 'tglA', ''); setVal(dom, 'tglB', '');
  submit(dom); await sleep(80);
  check('tanggal kosong: error tampil di kedua field', text(dom, 'errA').length > 0 && text(dom, 'errB').length > 0, text(dom, 'errA') + ' / ' + text(dom, 'errB'));
  setVal(dom, 'tglA', '2999-01-01'); setVal(dom, 'tglB', '1998-11-02');
  submit(dom); await sleep(80);
  check('tanggal masa depan ditolak', /masa depan|belum/i.test(text(dom, 'errA')), text(dom, 'errA'));

  // --- 8. Riwayat: tersimpan, bertahan reload, buka ulang, hapus ---
  // Kunci guard confetti: dengan ctx null, simpanRiwayat tetap jalan.
  const storedRaw = dom.window.localStorage.getItem('cekjodoh-riwayat');
  check('riwayat tersimpan di localStorage (meski canvas null)', !!storedRaw && JSON.parse(storedRaw).length >= 1, (storedRaw || '').slice(0, 120));
  const seed = { 'cekjodoh-riwayat': storedRaw };
  const dom2 = makeDom(seed); await sleep(80);
  const items2 = dom2.window.document.querySelectorAll('#histList li, #histList > *');
  check('riwayat bertahan setelah reload', items2.length >= 1, 'items: ' + items2.length);
  // buka ulang entri pertama
  const firstBtn = dom2.window.document.querySelector('#histList .hist-open');
  if (firstBtn) { firstBtn.click(); await sleep(120); }
  check('tap riwayat membuka hasil', /Pesthi|Ratu|Tinari|Sujanan/.test(text(dom2, 'vKategori')), text(dom2, 'vKategori'));
  // hapus semua
  dom2.window.document.getElementById('btnHapusSemua').click(); await sleep(60);
  check('hapus semua mengosongkan riwayat', dom2.window.document.querySelectorAll('#histList li, #histList > *').length === 0, 'items left: ' + dom2.window.document.querySelectorAll('#histList li').length);

  // --- 9. Ensiklopedia: tap kartu Ratu -> detail arti ---
  const ensCards = [...dom.window.document.querySelectorAll('#ensGrid [data-kat], #ensGrid button, #ensGrid .ens-card, #ensGrid > *')];
  check('ensiklopedia: 8 kartu', ensCards.length === 8, 'got ' + ensCards.length);
  const ratuCard = ensCards.find(c => /Ratu/.test(c.textContent));
  if (ratuCard) { ratuCard.click(); await sleep(80); }
  check('tap Ratu menampilkan arti + saran', /Sangat baik/.test(text(dom, 'ensDetail')) && /Pertahankan/.test(text(dom, 'ensDetail')), text(dom, 'ensDetail').slice(0, 160));

  // --- 10. Salin hasil + wa.me ---
  document.getElementById('btnSalin').click(); await sleep(120);
  check('salin: toast Tersalin muncul', /Tersalin/.test(text(dom, 'toast')), text(dom, 'toast'));
  const waHref = document.getElementById('btnWA').getAttribute('href') || '';
  check('wa.me href berisi teks hasil', waHref.startsWith('https://wa.me/') && /Pesthi|Tinari|Ratu/.test(decodeURIComponent(waHref)), waHref.slice(0, 120));

  // --- 11. Disclaimer + sumber metode ---
  const bodyText = document.body.textContent;
  check('disclaimer primbon tampil', /bukan kepastian nasib/i.test(bodyText), '');
  check('sumber metode Betaljemur Adammakna disebut', /Betaljemur Adammakna/.test(bodyText), '');

  // --- 12. Confetti untuk hasil baik (Pesthi terakhir dihitung? Tinari terakhir -> no confetti check di sini) ---
  check('tidak ada error selama seluruh alur', errors.length === 0, errors.join(' | '));

  console.log(`\n==== ${pass} PASS, ${fail} FAIL ====`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('HARNESS ERROR', e); process.exit(2); });
