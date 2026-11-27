
import './style.css';
import { levels } from './data/levels.js';
import { sieve, primeFactors, isPrime } from './logic/math.js';

const STORAGE_KEY = 'primequest-progress-v1';
const saved = JSON.parse(
  localStorage.getItem(STORAGE_KEY) || '{"completed":[],"score":0}'
);

const state = {
  completed: Array.isArray(saved.completed) ? saved.completed : [],
  score: Number(saved.score) || 0,
  page: 'home',
  activeLevel: null,
  selected: []
};

const app = document.querySelector('#app');

const save = () => localStorage.setItem(
  STORAGE_KEY,
  JSON.stringify({
    completed: state.completed,
    score: state.score
  })
);

const esc = (s) => String(s).replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));

const unlocked = id => id === 1 || state.completed.includes(id - 1);
const progress = () => Math.round(state.completed.length / levels.length * 100);

function header() {
  return `
    <header class="topbar">
      <button class="brand" data-page="home">
        <span class="brand-mark">✦</span> PRIME<span>QUEST</span>
      </button>
      <div class="top-stats">
        <span>⭐ ${state.score} poin</span>
        <span>🏅 ${state.completed.length}/6 level</span>
      </div>
    </header>
  `;
}

function home() {
  return `
    <main class="hero page-wrap">
      <div class="hero-copy">
        <span class="eyebrow">✦ PETUALANGAN MATEMATIKA DIMULAI</span>
        <h1>Jadilah penjelajah<br><em>dunia bilangan prima!</em></h1>
        <p>Taklukkan enam wilayah, pecahkan teka-teki angka, dan temukan rahasia bilangan prima bersama PrimeQuest.</p>
        <div class="hero-actions">
          <button class="btn primary" data-page="map">Mulai petualangan <span>→</span></button>
          <button class="btn ghost" data-page="guide">Cara bermain</button>
        </div>
        <div class="hero-mini">
          <span>🧠 Belajar sambil bermain</span>
          <span>🗺️ 6 wilayah misi</span>
        </div>
      </div>

      <div class="hero-art">
        <div class="sun"></div>
        <div class="floating f1">2</div>
        <div class="floating f2">3</div>
        <div class="island">
          <div class="castle">🏰</div>
          <div class="tree t1">🌲</div>
          <div class="tree t2">🌳</div>
          <div class="path"></div>
        </div>
        <div class="art-label">DUNIA NUMERIA</div>
      </div>

      <section class="feature-row">
        <article><b>01</b><strong>Pelajari</strong><span>Pahami konsep dengan materi singkat.</span></article>
        <article><b>02</b><strong>Selesaikan misi</strong><span>Jawab tantangan di setiap wilayah.</span></article>
        <article><b>03</b><strong>Kumpulkan poin</strong><span>Buka level dan raih penghargaan.</span></article>
      </section>
    </main>
  `;
}

function mapPage() {
  const pct = progress();

  return `
    <main class="page-wrap content-page">
      <div class="section-heading">
        <div>
          <span class="eyebrow">PETA DUNIA NUMERIA</span>
          <h1>Pilih petualanganmu</h1>
          <p>Selesaikan misi untuk membuka wilayah berikutnya.</p>
        </div>
        <div class="progress-card">
          <span>Progres petualangan</span>
          <strong>${pct}%</strong>
          <div class="progress"><i style="width:${pct}%"></i></div>
        </div>
      </div>

            <div class="map-world">
  <svg class="map-route" viewBox="0 0 1000 650" preserveAspectRatio="none">
    <path d="M150 120 C300 30 350 300 500 250 S750 100 850 180 S750 480 600 500 S300 580 150 450"
      fill="none" stroke="#f5c66b" stroke-width="12"
      stroke-linecap="round" stroke-dasharray="3 22"/>
  </svg>

  ${levels.map(l => `
    <button
      class="level-card island-${l.id} ${unlocked(l.id) ? '' : 'locked'} ${state.completed.includes(l.id) ? 'done' : ''}"
      data-level="${l.id}"
      ${unlocked(l.id) ? '' : 'disabled'}
    >
      <span class="level-number">${String(l.id).padStart(2, '0')}</span>
      <span class="level-icon">${l.icon}</span>
      <strong>${esc(l.title)}</strong>
      <small>${esc(l.place)}</small>
      <span class="level-status">
        ${state.completed.includes(l.id) ? '✓ SELESAI' : unlocked(l.id) ? 'MASUK MISI' : '🔒 TERKUNCI'}
      </span>
    </button>
  `).join('')}
</div>

      <div class="map-note">💡 Tips: baca materi sebelum mengerjakan misi. Setiap level yang selesai memberi 100 poin.</div>
    </main>
  `;
}

function guidePage() {
  return `
    <main class="page-wrap content-page narrow">
      <span class="eyebrow">PANDUAN PENJELAJAH</span>
      <h1>Bagaimana cara bermain?</h1>

      <div class="guide-list">
        <article><b>1</b><div><strong>Pilih wilayah</strong><p>Mulai dari Gerbang Bilangan. Level berikutnya terbuka setelah misi sebelumnya selesai.</p></div></article>
        <article><b>2</b><div><strong>Pelajari materi</strong><p>Baca penjelasan singkat dan contoh sebelum mengerjakan tantangan.</p></div></article>
        <article><b>3</b><div><strong>Kerjakan misi</strong><p>Pilih jawaban. Beberapa misi meminta lebih dari satu pilihan.</p></div></article>
        <article><b>4</b><div><strong>Periksa hasil</strong><p>Baca pembahasan untuk memahami alasan jawaban benar.</p></div></article>
      </div>

      <button class="btn primary" data-page="map">Lihat peta petualangan →</button>
    </main>
  `;
}

function levelPage(id) {
  const l = levels.find(x => x.id === id);
    if (!l) return mapPage();

  const done = state.completed.includes(id);

  return `
    <main class="page-wrap content-page narrow">
      <button class="back-link" data-page="map">← Kembali ke peta</button>

      <div class="mission-head">
        <span class="mission-icon">${l.icon}</span>
        <div>
          <span class="eyebrow">LEVEL ${l.id} · ${esc(l.place.toUpperCase())}</span>
          <h1>${esc(l.title)}</h1>
          <p>${esc(l.topic)}</p>
        </div>
      </div>

      <section class="lesson-card">
        <span class="card-kicker">📖 BEKAL PENJELAJAH</span>
        <h2>Pelajari konsepnya</h2>
        <p>${esc(l.lesson)}</p>

        ${l.id === 3 ? `<div class="math-example">Prima sampai 30: <b>${sieve(30).join(', ')}</b></div>` : ''}
        ${l.id === 4 ? `<div class="math-example">Contoh: 60 = ${primeFactors(60).join(' × ')}</div>` : ''}
        ${l.id === 5 ? `<div class="math-example">Uji 29: ${isPrime(29) ? '29 adalah bilangan prima.' : '29 bukan prima.'}</div>` : ''}
      </section>

      <section class="mission-card">
        <span class="card-kicker">⚔️ MISI LEVEL ${l.id}</span>
        <h2>${esc(l.mission)}</h2>
        <p class="question">${esc(l.question)}</p>

        <div class="options ${l.type === 'multi' ? 'multi' : ''}">
          ${l.options.map(opt => `
            <button class="option ${state.selected.includes(opt) ? 'selected' : ''}" data-option="${esc(opt)}">
              ${l.type === 'multi' ? '<span class="check"></span>' : ''}
              ${esc(opt)}
            </button>
          `).join('')}
        </div>

        <div class="mission-actions">
          <span class="hint">${l.type === 'multi' ? 'Pilih semua jawaban yang benar.' : 'Pilih satu jawaban.'}</span>
          <button class="btn primary" id="check-answer">Periksa jawaban</button>
        </div>

        <div id="feedback"></div>

        ${done ? `<div class="already-done">🏅 Level ini sudah pernah diselesaikan. Kamu boleh mengulang untuk belajar lagi.</div>` : ''}
      </section>
    </main>
  `;
}

function finalPage() {
  return `
    <main class="page-wrap content-page narrow final-page">
      <div class="trophy">🏆</div>
      <span class="eyebrow">PETUALANGAN SELESAI</span>
      <h1>Penjelajah Hebat!</h1>
      <p>Kamu telah menaklukkan dunia bilangan prima.</p>
      <div class="final-score">
        <strong>${state.score}</strong>
        <span>TOTAL POIN</span>
      </div>
      <button class="btn primary" data-page="map">Lihat peta lagi</button>
      <button class="btn ghost" id="reset-game">Mulai ulang progres</button>
    </main>
  `;
}

function render() {
  const content =
    state.page === 'home' ? home() :
    state.page === 'map' ? mapPage() :
    state.page === 'guide' ? guidePage() :
    state.page === 'final' ? finalPage() :
    levelPage(state.activeLevel);

  app.innerHTML = `
    ${header()}
    ${content}
    <footer>PRIMEQUEST <span>·</span> Belajar bilangan, taklukkan tantangan.</footer>
  `;
}

function selectOption(value) {
  const l = levels.find(x => x.id === state.activeLevel);
  if (!l) return;

  if (l.type === 'multi') {
    state.selected = state.selected.includes(value)
      ? state.selected.filter(x => x !== value)
      : [...state.selected, value];
  } else {
    state.selected = [value];
  }

  render();
}

function checkAnswer() {
  const l = levels.find(x => x.id === state.activeLevel);
  if (!l) return;

  const correct = l.type === 'multi'
    ? state.selected.length === l.answer.length &&
      l.answer.every(x => state.selected.includes(x))
    : state.selected[0] === l.answer;

  const feedback = document.querySelector('#feedback');

  if (!state.selected.length) {
    feedback.innerHTML = '<div class="feedback wrong">Pilih jawaban terlebih dahulu, ya.</div>';
    return;
  }

  if (correct) {
    if (!state.completed.includes(l.id)) {
      state.completed.push(l.id);
      state.score += 100;
      save();
    }

    feedback.innerHTML = `
      <div class="feedback right">
        <strong>🎉 Hebat! Jawabanmu benar.</strong>
        <p>${esc(l.explanation)}</p>
        <button class="btn primary" id="continue">
          ${l.id === 6 ? 'Lihat hasil akhir' : 'Lanjutkan petualangan →'}
        </button>
      </div>
    `;

    document.querySelectorAll('.option').forEach(b => {
      b.disabled = true;
    });
  } else {
    feedback.innerHTML = `
      <div class="feedback wrong">
        <strong>Belum tepat! Coba lagi, penjelajah.</strong>
        <p>Perhatikan kembali konsepnya, lalu pilih jawaban yang menurutmu benar.</p>
        <p>${esc(l.explanation)}</p>
      </div>
    `;

    state.selected = [];

    document.querySelectorAll('.option').forEach(b => {
      b.classList.remove('selected');
      b.disabled = false;
    });
  }
}

app.addEventListener('click', e => {
  const pageBtn = e.target.closest('[data-page]');

  if (pageBtn) {
    state.page = pageBtn.dataset.page;
    state.selected = [];
    render();
    return;
  }

  const levelBtn = e.target.closest('[data-level]');

  if (levelBtn) {
    state.activeLevel = Number(levelBtn.dataset.level);
    state.selected = [];
    state.page = 'level';
    render();
    return;
  }

  const option = e.target.closest('[data-option]');

  if (option) {
    selectOption(option.dataset.option);
    return;
  }

  if (e.target.closest('#check-answer')) {
    checkAnswer();
    return;
  }

  if (e.target.closest('#continue')) {
    if (state.activeLevel === 6) {
      state.page = 'final';
    } else {
      state.activeLevel += 1;
      state.selected = [];
    }

    render();
    return;
  }

  if (e.target.closest('#reset-game')) {
    if (confirm('Yakin ingin menghapus seluruh progres permainan di browser ini?')) {
      state.completed = [];
      state.score = 0;
      state.page = 'map';
      state.selected = [];
      save();
      render();
    }
  }
});

render();
