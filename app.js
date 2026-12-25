/* ==========================================================================
   Ôn Tập Hóa Học 12 HK I — Azota-Style Interactive Quiz Engine
   ========================================================================== */

const STORAGE_KEY = 'hoa12_bachdang_hk1_v1';
const SESSION_GREET_KEY = 'hoa12_bachdang_greeted_v1';
const LETTERS = ['A', 'B', 'C', 'D'];

const LUCKY_QUOTES = [
  'Bình tĩnh – Tự tin – Làm câu nào trúng câu đó, bứt phá điểm 10 cuối kỳ I môn Hóa 12 nhé!',
  'Chúc bạn nạp đầy năng lượng như pin Galvani, giải vèo vèo cả Polymer lẫn Điện phân!',
  'Mọi công thức đều nhớ như in, gặp câu khó là ra ngay hướng giải — thi đâu thắng đó!',
  'Gửi trọn vía may mắn, đầu óc sáng suốt và thật nhiều điểm cao cho kỳ thi cuối kỳ I sắp tới!'
];

const App = {
  state: {
    store: {
      userName: '',
      bestScores: {},      // { sectionId: { score10, correct, total, date } }
      attempts: 0,
      wrongIds: [],        // question IDs answered wrong in online sessions
      savedSession: null,  // auto-saved in-progress session
      prefs: {
        shuffleQ: true,
        shuffleOpts: true,
        shuffleTF: false
      }
    },
    modal: {
      targetId: null,
      title: '',
      mode: 'exam'         // 'exam' | 'practice'
    },
    exam: null,            // active exam session object
    timerInterval: null,
    confettiRaf: null
  },

  // ==================== INITIALIZATION ====================
  init() {
    this.loadStore();
    this.applySavedPrefsToUI();
    this.populateKeyFilter();
    this.updateUserNameUI();
    this.renderHome();

    // Prompt for name when opening a new visit/tab so the good-luck effect plays on entry
    const greetedThisSession = sessionStorage.getItem(SESSION_GREET_KEY);
    if (!this.state.store.userName || !greetedThisSession) {
      this.openWelcomeModal(false);
    }
  },

  // ==================== WELCOME, NAME & LUCKY CONFETTI ====================
  openWelcomeModal(isManualEdit = false) {
    const overlay = document.getElementById('welcomeOverlay');
    const input = document.getElementById('welcomeNameInput');
    if (input) {
      input.value = this.state.store.userName || '';
    }
    overlay.classList.remove('hidden');
    setTimeout(() => {
      if (input) {
        input.focus();
        if (isManualEdit) input.select();
      }
    }, 60);
  },

  submitUserName(event) {
    event.preventDefault();
    const input = document.getElementById('welcomeNameInput');
    const raw = (input ? input.value : '').trim();
    if (!raw) return;

    this.state.store.userName = raw;
    this.saveStore();
    sessionStorage.setItem(SESSION_GREET_KEY, '1');

    document.getElementById('welcomeOverlay').classList.add('hidden');
    this.updateUserNameUI();
    this.showBlessing(raw);
  },

  updateUserNameUI() {
    const name = this.state.store.userName || 'bạn';
    const navEl = document.getElementById('navUserName');
    const heroEl = document.getElementById('heroGreeting');
    if (navEl) navEl.textContent = name;
    if (heroEl) heroEl.textContent = `Chúc ${name} ôn thi thật may mắn & đạt điểm cao!`;
  },

  showBlessing(name) {
    const overlay = document.getElementById('blessingOverlay');
    const nameEl = document.getElementById('blessingName');
    const quoteEl = document.getElementById('blessingQuote');
    if (nameEl) nameEl.textContent = name;
    if (quoteEl) {
      quoteEl.textContent = LUCKY_QUOTES[Math.floor(Math.random() * LUCKY_QUOTES.length)];
    }
    overlay.classList.remove('hidden');
    this.launchConfetti(3600);
  },

  replayBlessing() {
    const name = this.state.store.userName;
    if (!name) {
      this.openWelcomeModal(false);
      return;
    }
    this.showBlessing(name);
  },

  closeBlessing() {
    document.getElementById('blessingOverlay').classList.add('hidden');
  },

  launchConfetti(durationMs = 3400) {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    if (this.state.confettiRaf) {
      cancelAnimationFrame(this.state.confettiRaf);
      this.state.confettiRaf = null;
    }

    canvas.classList.remove('hidden');
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const colors = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#a855f7', '#fbbf24'];
    const particles = [];
    const W = window.innerWidth;
    const H = window.innerHeight;

    const spawnBurst = (originX, originY, count, spreadRad, baseAngle, speedMin, speedMax) => {
      for (let i = 0; i < count; i++) {
        const angle = baseAngle + (Math.random() - 0.5) * spreadRad;
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 6 + Math.random() * 7,
          color: colors[Math.floor(Math.random() * colors.length)],
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.22,
          shape: Math.random() < 0.28 ? 'star' : (Math.random() < 0.5 ? 'rect' : 'circle'),
          gravity: 0.14 + Math.random() * 0.08,
          drag: 0.985,
          alpha: 1
        });
      }
    };

    // Initial side cannons + top center sparkle burst
    spawnBurst(W * 0.15, H * 0.72, 55, 0.9, -Math.PI * 0.36, 7, 15);
    spawnBurst(W * 0.85, H * 0.72, 55, 0.9, -Math.PI * 0.64, 7, 15);
    spawnBurst(W * 0.5, H * 0.28, 60, Math.PI * 2, 0, 3, 10);

    const startTime = performance.now();
    let secondWaveDone = false;

    const drawStar = (x, y, r) => {
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
        const px = x + Math.cos(a) * r;
        const py = y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    };

    const tick = (now) => {
      const elapsed = now - startTime;
      if (!secondWaveDone && elapsed > 520) {
        secondWaveDone = true;
        spawnBurst(W * 0.5, H * 0.18, 45, Math.PI * 1.4, Math.PI * 0.5, 2, 8);
      }

      ctx.clearRect(0, 0, W, H);
      let alive = 0;

      for (const p of particles) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;

        if (elapsed > durationMs - 900) {
          p.alpha = Math.max(0, p.alpha - 0.025);
        }
        if (p.alpha <= 0 || p.y > H + 40) continue;
        alive++;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.58);
        } else if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          drawStar(0, 0, p.size * 0.62);
        }
        ctx.restore();
      }

      if (alive > 0 && elapsed < durationMs + 600) {
        this.state.confettiRaf = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, W, H);
        canvas.classList.add('hidden');
        this.state.confettiRaf = null;
      }
    };

    this.state.confettiRaf = requestAnimationFrame(tick);
  },

  loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const savedPrefs = Object.assign({ shuffleQ: true, shuffleOpts: true, shuffleTF: false }, parsed.prefs || {});
        this.state.store = Object.assign(this.state.store, parsed, { prefs: savedPrefs });
      }
    } catch (e) {
      console.warn('Could not read localStorage:', e);
    }
  },

  applySavedPrefsToUI() {
    const p = this.state.store.prefs;
    const hq = document.getElementById('homeShuffleQ');
    const ho = document.getElementById('homeShuffleOpts');
    const mq = document.getElementById('optShuffleQ');
    const mo = document.getElementById('optShuffleOpts');
    const mtf = document.getElementById('optShuffleTF');
    if (hq) hq.checked = !!p.shuffleQ;
    if (ho) ho.checked = !!p.shuffleOpts;
    if (mq) mq.checked = !!p.shuffleQ;
    if (mo) mo.checked = !!p.shuffleOpts;
    if (mtf) mtf.checked = !!p.shuffleTF;
  },

  syncHomeShufflePrefs() {
    this.state.store.prefs.shuffleQ = document.getElementById('homeShuffleQ').checked;
    this.state.store.prefs.shuffleOpts = document.getElementById('homeShuffleOpts').checked;
    this.applySavedPrefsToUI();
    this.saveStore();
  },

  saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state.store));
    } catch (e) {
      console.warn('Could not save localStorage:', e);
    }
  },

  // ==================== HELPERS ====================
  getQuestionsByTarget(targetId) {
    if (targetId === 'all') return [...window.QUESTIONS];
    if (targetId === 'focus45') {
      return window.QUESTIONS.filter(q => q.sectionId.startsWith('ch4') || q.sectionId.startsWith('ch5'));
    }
    if (targetId === 'ch4_all') {
      return window.QUESTIONS.filter(q => q.sectionId.startsWith('ch4'));
    }
    if (targetId === 'ch5_all') {
      return window.QUESTIONS.filter(q => q.sectionId.startsWith('ch5'));
    }
    if (targetId === 'paper_mismatch') {
      return window.QUESTIONS.filter(q => q.paperStatus === 'mismatch' || q.paperStatus === 'fixed');
    }
    if (targetId === 'mistakes') {
      const set = new Set([
        ...window.QUESTIONS.filter(q => q.paperStatus === 'mismatch').map(q => q.id),
        ...(this.state.store.wrongIds || [])
      ]);
      const list = window.QUESTIONS.filter(q => set.has(q.id));
      return list.length > 0 ? list : window.QUESTIONS.filter(q => q.paperStatus !== 'ok');
    }
    return window.QUESTIONS.filter(q => q.sectionId === targetId);
  },

  shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  normalizeShort(val) {
    return String(val || '')
      .trim()
      .replace(/\s+/g, '')
      .replace(',', '.')
      .replace('%', '')
      .toLowerCase();
  },

  isShortCorrect(q, userVal) {
    const norm = this.normalizeShort(userVal);
    if (!norm) return false;
    const accepted = q.accepted || [q.answer];
    return accepted.some(a => this.normalizeShort(a) === norm);
  },

  formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  },

  // Score calculation for a single question (2025 THPT structure)
  evaluateQuestion(q, userAns) {
    if (q.type === 'mcq') {
      if (userAns === undefined || userAns === null) {
        return { answered: false, status: 'unanswered', earned: 0, max: 0.25 };
      }
      const ok = userAns === q.answer;
      return { answered: true, status: ok ? 'correct' : 'wrong', earned: ok ? 0.25 : 0, max: 0.25 };
    }
    if (q.type === 'tf') {
      const map = userAns || {};
      const keys = q.statements.map(s => s.key);
      const answeredCount = keys.filter(k => map[k] === true || map[k] === false).length;
      if (answeredCount === 0) {
        return { answered: false, status: 'unanswered', earned: 0, max: 1.0, correctSubs: 0 };
      }
      let correctSubs = 0;
      q.statements.forEach(s => {
        if (map[s.key] === s.answer) correctSubs++;
      });
      const table = [0, 0.1, 0.25, 0.5, 1.0];
      const earned = table[correctSubs];
      const status = correctSubs === 4 ? 'correct' : (correctSubs === 0 ? 'wrong' : 'partial');
      return { answered: answeredCount === 4, partialAnswered: answeredCount > 0, status, earned, max: 1.0, correctSubs };
    }
    if (q.type === 'short') {
      const text = (userAns || '').trim();
      if (!text) return { answered: false, status: 'unanswered', earned: 0, max: 0.5 };
      const ok = this.isShortCorrect(q, text);
      return { answered: true, status: ok ? 'correct' : 'wrong', earned: ok ? 0.5 : 0, max: 0.5 };
    }
    return { answered: false, status: 'unanswered', earned: 0, max: 0 };
  },

  // ==================== VIEW SWITCHING ====================
  showView(name) {
    document.getElementById('homeView').classList.toggle('hidden', name !== 'home');
    document.getElementById('examView').classList.toggle('hidden', name !== 'exam');
    document.getElementById('answerKeyView').classList.toggle('hidden', name !== 'key');
    document.getElementById('mainNavbar').classList.toggle('hidden', name === 'exam');
    document.getElementById('navHomeBtn').classList.toggle('hidden', name === 'home');
    document.getElementById('navKeyBtn').classList.toggle('hidden', name === 'key');
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  goHome() {
    this.stopTimer();
    this.renderHome();
    this.showView('home');
  },

  // ==================== HOME RENDER ====================
  renderHome() {
    const totalQ = window.QUESTIONS.length;
    const completedSections = Object.keys(this.state.store.bestScores).length;
    const mistakePool = this.getQuestionsByTarget('mistakes').length;

    document.getElementById('mistakeCountLabel').textContent = `${mistakePool} câu cần ưu tiên ôn lại`;

    document.getElementById('heroStats').innerHTML = `
      <div class="hero-stat-box">
        <div class="hero-stat-val">${totalQ}</div>
        <div class="hero-stat-lbl">Tổng câu hỏi</div>
      </div>
      <div class="hero-stat-box">
        <div class="hero-stat-val">${completedSections}/${window.EXAM_SECTIONS.length}</div>
        <div class="hero-stat-lbl">Phần đã luyện</div>
      </div>
      <div class="hero-stat-box">
        <div class="hero-stat-val">${this.state.store.attempts}</div>
        <div class="hero-stat-lbl">Lượt làm bài</div>
      </div>
    `;

    // Resume unfinished session banner
    const resumeEl = document.getElementById('resumeBanner');
    const saved = this.state.store.savedSession;
    if (saved && !saved.submitted && saved.questions && saved.questions.length > 0) {
      const answeredCount = saved.questions.filter(q => {
        const ev = this.evaluateQuestion(q, saved.answers[q.id]);
        return ev.answered || ev.partialAnswered;
      }).length;
      resumeEl.classList.remove('hidden');
      resumeEl.innerHTML = `
        <div style="background: #fffbeb; border: 1px solid #fcd34d; border-radius: 12px; padding: 14px 18px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;">
          <div>
            <strong style="color: #92400e; font-size: 14px;">📌 Bạn đang có bài làm dang dở: ${saved.title}</strong>
            <div style="font-size: 12.5px; color: #b45309;">Đã làm ${answeredCount}/${saved.questions.length} câu • Thời gian: ${this.formatTime(saved.elapsed || 0)}</div>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-primary btn-sm" onclick="App.resumeSavedSession()">▶ Tiếp tục làm</button>
            <button class="btn btn-secondary btn-sm" onclick="App.discardSavedSession()">Bỏ qua</button>
          </div>
        </div>
      `;
    } else {
      resumeEl.classList.add('hidden');
      resumeEl.innerHTML = '';
    }

    // Group sections by chapter
    const chapters = [
      {
        name: 'Chương I + II + III (Kiến thức giữa kỳ I — 20%)',
        action: null,
        ids: ['ch123-mcq']
      },
      {
        name: 'Chương IV: Polymer (Trọng tâm)',
        action: { id: 'ch4_all', label: 'Làm trọn Chương IV (35 câu)' },
        ids: ['ch4-p1', 'ch4-p2', 'ch4-p3']
      },
      {
        name: 'Chương V: Pin điện & Điện phân (Trọng tâm)',
        action: { id: 'ch5_all', label: 'Làm trọn Chương V (50 câu)' },
        ids: ['ch5-p1', 'ch5-p2', 'ch5-p3']
      }
    ];

    const html = chapters.map(ch => {
      const cards = ch.ids.map(secId => {
        const sec = window.EXAM_SECTIONS.find(s => s.id === secId);
        const count = window.QUESTIONS.filter(q => q.sectionId === secId).length;
        const best = this.state.store.bestScores[secId];
        const badgeClass = sec.type === 'mcq' ? 'badge-mcq' : (sec.type === 'tf' ? 'badge-tf' : 'badge-short');
        const subInfo = sec.type === 'tf' ? `${count} câu (${count * 4} ý)` : `${count} câu`;

        return `
          <div class="part-card">
            <div>
              <span class="part-type-badge ${badgeClass}">${sec.typeLabel}</span>
              <h4>${sec.title}</h4>
              <p class="part-desc">${sec.desc}</p>
            </div>
            <div>
              <div class="part-meta">
                <span>📝 ${subInfo}</span>
                <span>⏱ ~${sec.suggestedMinutes} phút</span>
                ${best ? `<span class="part-score-badge">Cao nhất: ${best.score10}/10</span>` : ''}
              </div>
              <div class="part-actions" style="margin-top: 12px;">
                <button class="btn btn-primary btn-sm" onclick="App.openConfigModal('${sec.id}', '${sec.title.replace(/'/g, "\\'")}')">
                  Làm phần này
                </button>
                <button class="btn btn-soft btn-sm" onclick="App.quickStartPractice('${sec.id}', '${sec.title.replace(/'/g, "\\'")}')">
                  Luyện nhanh
                </button>
                <button class="btn btn-secondary btn-sm" style="flex: 0 0 auto; padding: 6px 10px;" title="Trộn câu hỏi & đáp án phần này ngay" onclick="App.quickStartShuffled('${sec.id}', '${sec.title.replace(/'/g, "\\'")}')">
                  🔀
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="section-heading">
          <h3><span class="chapter-pill">Phần thi</span> ${ch.name}</h3>
          ${ch.action ? `<button class="btn btn-secondary btn-sm" onclick="App.openConfigModal('${ch.action.id}', '${ch.action.label}')">▶ ${ch.action.label}</button>` : ''}
        </div>
        <div class="parts-grid">${cards}</div>
      `;
    }).join('');

    document.getElementById('partsContainer').innerHTML = html;
  },

  // ==================== MODAL & START EXAM ====================
  openConfigModal(targetId, title) {
    this.state.modal.targetId = targetId;
    this.state.modal.title = title;
    document.getElementById('modalTitle').textContent = title;
    this.applySavedPrefsToUI();
    document.getElementById('configModal').classList.remove('hidden');
  },

  closeConfigModal() {
    document.getElementById('configModal').classList.add('hidden');
  },

  setModalMode(mode) {
    this.state.modal.mode = mode;
    document.getElementById('modeExamOpt').classList.toggle('active', mode === 'exam');
    document.getElementById('modePracticeOpt').classList.toggle('active', mode === 'practice');
  },

  quickStartPractice(targetId, title) {
    const p = this.state.store.prefs;
    this.startExam({
      targetId,
      title,
      mode: 'practice',
      shuffleQ: !!p.shuffleQ,
      shuffleOpts: !!p.shuffleOpts,
      shuffleTF: !!p.shuffleTF,
      singleMode: false
    });
  },

  quickStartShuffled(targetId, title) {
    this.startExam({
      targetId,
      title,
      mode: 'exam',
      shuffleQ: true,
      shuffleOpts: true,
      shuffleTF: false,
      singleMode: false
    });
  },

  // Generate a randomized 28-question mock test following the 20% Ch.I-III / 80% Ch.IV-V matrix
  buildStandardMixedQuestions() {
    const pick = (secId, n) => this.shuffleArray(window.QUESTIONS.filter(q => q.sectionId === secId)).slice(0, n);
    // 18 MCQ: 4 from Ch I-III (~22%) + 6 from Ch IV + 8 from Ch V
    const mcq = this.shuffleArray([
      ...pick('ch123-mcq', 4),
      ...pick('ch4-p1', 6),
      ...pick('ch5-p1', 8)
    ]);
    // 4 True/False: 2 from Ch IV + 2 from Ch V
    const tf = this.shuffleArray([
      ...pick('ch4-p2', 2),
      ...pick('ch5-p2', 2)
    ]);
    // 6 Short Answer: 3 from Ch IV + 3 from Ch V
    const shortQ = this.shuffleArray([
      ...pick('ch4-p3', 3),
      ...pick('ch5-p3', 3)
    ]);
    return [...mcq, ...tf, ...shortQ];
  },

  startStandardMixedExam() {
    const code = Math.floor(100 + Math.random() * 900);
    const list = this.buildStandardMixedQuestions();
    this.startExam({
      targetId: 'standard_mix',
      title: `Đề thi trộn chuẩn 20%–80% (Mã đề ${code})`,
      mode: 'exam',
      shuffleQ: true,
      shuffleOpts: true,
      shuffleTF: false,
      singleMode: false
    }, list);
  },

  startFromModal() {
    const shuffleQ = document.getElementById('optShuffleQ').checked;
    const shuffleOpts = document.getElementById('optShuffleOpts').checked;
    const shuffleTF = document.getElementById('optShuffleTF').checked;
    this.state.store.prefs = { shuffleQ, shuffleOpts, shuffleTF };
    this.applySavedPrefsToUI();
    this.saveStore();

    const opts = {
      targetId: this.state.modal.targetId,
      title: this.state.modal.title,
      mode: this.state.modal.mode,
      shuffleQ,
      shuffleOpts,
      shuffleTF,
      singleMode: document.getElementById('optSingleMode').checked
    };
    this.closeConfigModal();
    this.startExam(opts);
  },

  prepareQuestion(q, shuffleOpts, shuffleTF) {
    const clone = JSON.parse(JSON.stringify(q));
    if (clone.type === 'mcq' && shuffleOpts) {
      const indexed = clone.options.map((text, idx) => ({ text, isCorrect: idx === clone.answer }));
      const mixed = this.shuffleArray(indexed);
      clone.options = mixed.map(m => m.text);
      clone.answer = mixed.findIndex(m => m.isCorrect);
    }
    if (clone.type === 'tf' && shuffleTF) {
      const mixed = this.shuffleArray(clone.statements);
      const keys = ['a', 'b', 'c', 'd'];
      clone.statements = mixed.map((st, idx) => ({ ...st, key: keys[idx] }));
    }
    return clone;
  },

  startExam(config, customQuestions = null) {
    let rawList = customQuestions ? [...customQuestions] : this.getQuestionsByTarget(config.targetId);
    if (rawList.length === 0) {
      alert('Không có câu hỏi nào trong mục này!');
      return;
    }
    // Keep standard_mix grouped by Part I (MCQ) -> Part II (TF) -> Part III (Short) while shuffled inside each part
    if (config.shuffleQ && config.targetId !== 'standard_mix') {
      rawList = this.shuffleArray(rawList);
    }
    const questions = rawList.map(q => this.prepareQuestion(q, config.shuffleOpts, config.shuffleTF));

    this.state.exam = {
      targetId: config.targetId,
      title: config.title,
      mode: config.mode,           // 'exam' | 'practice'
      singleMode: config.singleMode,
      shuffleQ: config.shuffleQ,
      shuffleOpts: config.shuffleOpts,
      shuffleTF: !!config.shuffleTF,
      questions,
      answers: {},                 // { qId: idx | {a:bool,...} | string }
      checkedPractice: {},         // { qId: true } for practice short-answer or finalized
      flags: {},                   // { qId: true }
      submitted: false,
      filter: 'all',               // 'all' | 'wrong' | 'correct' | 'flagged'
      currentIndex: 0,
      elapsed: 0
    };

    this.persistActiveSession();
    this.openExamUI();
  },

  reshuffleCurrentExam() {
    const ex = this.state.exam;
    if (!ex) return;
    if (!ex.submitted) {
      const answeredCount = ex.questions.filter(q => {
        const ev = this.evaluateQuestion(q, ex.answers[q.id]);
        return ev.answered || ev.partialAnswered;
      }).length;
      if (answeredCount > 0 && !confirm('Trộn lại câu hỏi sẽ tạo mã đề mới và xóa các câu đang chọn. Bạn muốn tiếp tục?')) {
        return;
      }
    }
    if (ex.targetId === 'standard_mix') {
      this.startStandardMixedExam();
      return;
    }
    const originals = ex.questions
      .map(q => window.QUESTIONS.find(orig => orig.id === q.id))
      .filter(Boolean);
    this.startExam({
      targetId: ex.targetId,
      title: ex.title,
      mode: ex.mode,
      shuffleQ: true,
      shuffleOpts: true,
      shuffleTF: ex.shuffleTF,
      singleMode: ex.singleMode
    }, originals);
  },

  resumeSavedSession() {
    if (!this.state.store.savedSession) return;
    this.state.exam = JSON.parse(JSON.stringify(this.state.store.savedSession));
    this.openExamUI();
  },

  discardSavedSession() {
    this.state.store.savedSession = null;
    this.saveStore();
    this.renderHome();
  },

  persistActiveSession() {
    if (!this.state.exam) return;
    if (this.state.exam.submitted) {
      this.state.store.savedSession = null;
    } else {
      this.state.store.savedSession = this.state.exam;
    }
    this.saveStore();
  },

  openExamUI() {
    const ex = this.state.exam;
    document.getElementById('examTitle').textContent = ex.title;
    const chip = document.getElementById('examModeChip');
    chip.textContent = ex.mode === 'practice' ? 'Luyện tập' : 'Thi thử';
    chip.classList.toggle('practice', ex.mode === 'practice');

    const shuffleChip = document.getElementById('examShuffleChip');
    if (shuffleChip) {
      shuffleChip.classList.toggle('hidden', !(ex.shuffleQ || ex.shuffleOpts || ex.shuffleTF));
    }

    document.getElementById('submitExamBtn').classList.toggle('hidden', ex.submitted);
    document.getElementById('sidebarSubmitBtn').classList.toggle('hidden', ex.submitted);
    document.getElementById('retryExamBtn').classList.toggle('hidden', !ex.submitted);
    document.getElementById('resultSummaryContainer').classList.toggle('hidden', !ex.submitted);

    this.showView('exam');
    this.renderExamQuestions();
    this.renderPalette();
    this.startTimer();
  },

  // ==================== TIMER ====================
  startTimer() {
    this.stopTimer();
    const el = document.getElementById('examTimer');
    el.textContent = this.formatTime(this.state.exam.elapsed);
    if (this.state.exam.submitted) return;

    this.state.timerInterval = setInterval(() => {
      if (!this.state.exam || this.state.exam.submitted) {
        this.stopTimer();
        return;
      }
      this.state.exam.elapsed++;
      el.textContent = this.formatTime(this.state.exam.elapsed);
      if (this.state.exam.elapsed % 10 === 0) {
        this.persistActiveSession();
      }
    }, 1000);
  },

  stopTimer() {
    if (this.state.timerInterval) {
      clearInterval(this.state.timerInterval);
      this.state.timerInterval = null;
    }
  },

  // ==================== RENDER EXAM QUESTIONS ====================
  isQuestionRevealed(q) {
    const ex = this.state.exam;
    if (ex.submitted) return true;
    if (ex.mode !== 'practice') return false;

    const ans = ex.answers[q.id];
    if (q.type === 'mcq') return ans !== undefined && ans !== null;
    if (q.type === 'tf') {
      const m = ans || {};
      return q.statements.every(s => m[s.key] === true || m[s.key] === false);
    }
    if (q.type === 'short') return !!ex.checkedPractice[q.id];
    return false;
  },

  renderExamQuestions() {
    const ex = this.state.exam;
    const container = document.getElementById('questionsList');
    const singleNav = document.getElementById('singleNavContainer');

    let indices = ex.questions.map((_, i) => i);

    if (ex.submitted && ex.filter !== 'all') {
      indices = indices.filter(i => {
        const q = ex.questions[i];
        const ev = this.evaluateQuestion(q, ex.answers[q.id]);
        if (ex.filter === 'correct') return ev.status === 'correct';
        if (ex.filter === 'wrong') return ev.status !== 'correct';
        if (ex.filter === 'flagged') return !!ex.flags[q.id];
        return true;
      });
    }

    if (ex.singleMode && !ex.submitted) {
      indices = [ex.currentIndex];
      singleNav.classList.remove('hidden');
      singleNav.innerHTML = `
        <button class="btn btn-secondary" ${ex.currentIndex === 0 ? 'disabled style="opacity:0.45"' : ''} onclick="App.stepQuestion(-1)">← Câu trước</button>
        <span style="font-size: 13.5px; font-weight: 700; color: var(--text-secondary);">Câu ${ex.currentIndex + 1} / ${ex.questions.length}</span>
        <button class="btn btn-primary" ${ex.currentIndex >= ex.questions.length - 1 ? 'disabled style="opacity:0.45"' : ''} onclick="App.stepQuestion(1)">Câu tiếp →</button>
      `;
    } else {
      singleNav.classList.add('hidden');
    }

    if (indices.length === 0) {
      container.innerHTML = `<div class="q-card" style="text-align:center; padding: 36px; color: var(--text-muted);">Không có câu hỏi nào thuộc bộ lọc này.</div>`;
      return;
    }

    let lastGroup = null;
    const isStandardMix = ex.targetId === 'standard_mix';
    const showDividers = !ex.singleMode && (isStandardMix || (!ex.shuffleQ && new Set(ex.questions.map(q => q.sectionId)).size > 1));
    const mixGroupTitles = {
      mcq: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (18 câu)',
      tf: 'PHẦN II. Câu trắc nghiệm đúng sai (4 câu)',
      short: 'PHẦN III. Câu trắc nghiệm yêu cầu trả lời ngắn (6 câu)'
    };

    container.innerHTML = indices.map(idx => {
      const q = ex.questions[idx];
      let dividerHtml = '';
      if (showDividers) {
        const groupKey = isStandardMix ? q.type : q.sectionId;
        if (groupKey !== lastGroup) {
          lastGroup = groupKey;
          if (isStandardMix) {
            dividerHtml = `<div class="part-divider">${mixGroupTitles[q.type]}</div>`;
          } else {
            const sec = window.EXAM_SECTIONS.find(s => s.id === q.sectionId);
            if (sec) dividerHtml = `<div class="part-divider">${sec.title}</div>`;
          }
        }
      }
      return dividerHtml + this.renderSingleQuestionCard(q, idx);
    }).join('');
  },

  renderSingleQuestionCard(q, idx) {
    const ex = this.state.exam;
    const revealed = this.isQuestionRevealed(q);
    const ev = this.evaluateQuestion(q, ex.answers[q.id]);
    const isFlagged = !!ex.flags[q.id];

    let cardClass = 'q-card';
    if (revealed) {
      if (ev.status === 'correct') cardClass += ' q-correct';
      else if (ev.status === 'partial') cardClass += ' q-partial';
      else cardClass += ' q-wrong';
    }

    const diagramHtml = q.diagram && window.DIAGRAMS[q.diagram]
      ? `<div class="q-diagram">${window.DIAGRAMS[q.diagram]}</div>`
      : '';

    const noteBadge = q.paperStatus === 'mismatch'
      ? `<span class="q-note-pill mismatch">Từng lệch trên giấy</span>`
      : (q.paperStatus === 'fixed' ? `<span class="q-note-pill">Từng sửa đỏ</span>` : '');

    let bodyHtml = '';

    // --- MCQ ---
    if (q.type === 'mcq') {
      const isLong = q.options.some(o => o.length > 42);
      const userAns = ex.answers[q.id];
      bodyHtml = `<div class="options-grid ${isLong ? 'single-col' : ''}">` +
        q.options.map((opt, optIdx) => {
          let cls = 'opt-btn';
          if (revealed) {
            if (optIdx === q.answer) cls += ' correct';
            else if (optIdx === userAns) cls += ' wrong';
          } else if (optIdx === userAns) {
            cls += ' selected';
          }
          const disabled = revealed ? 'disabled' : '';
          return `
            <button class="${cls}" ${disabled} onclick="App.selectMCQ('${q.id}', ${optIdx})">
              <span class="opt-letter">${LETTERS[optIdx]}</span>
              <span>${opt}</span>
            </button>
          `;
        }).join('') + `</div>`;
    }

    // --- TRUE / FALSE ---
    if (q.type === 'tf') {
      const userMap = ex.answers[q.id] || {};
      bodyHtml = `<div class="tf-list">` +
        q.statements.map(st => {
          const val = userMap[st.key];
          const subReveal = revealed || (ex.mode === 'practice' && (val === true || val === false));
          let rowCls = 'tf-row';
          if (subReveal) {
            rowCls += (val === st.answer) ? ' tf-correct' : ' tf-wrong';
          }

          const btnCls = (targetBool) => {
            let c = 'tf-btn';
            if (subReveal) {
              if (targetBool === st.answer) c += ' correct';
              else if (val === targetBool) c += ' wrong';
            } else if (val === targetBool) {
              c += ' selected';
            }
            return c;
          };

          const dis = (ex.submitted || (ex.mode === 'practice' && (val === true || val === false))) ? 'disabled' : '';
          return `
            <div class="${rowCls}">
              <div class="tf-stmt"><strong>${st.key})</strong> ${st.text}</div>
              <div class="tf-btns">
                <button class="${btnCls(true)}" ${dis} onclick="App.selectTF('${q.id}', '${st.key}', true)">Đúng</button>
                <button class="${btnCls(false)}" ${dis} onclick="App.selectTF('${q.id}', '${st.key}', false)">Sai</button>
              </div>
            </div>
          `;
        }).join('') + `</div>`;
    }

    // --- SHORT ANSWER ---
    if (q.type === 'short') {
      const userVal = ex.answers[q.id] || '';
      let inputCls = 'short-input';
      if (revealed) {
        inputCls += this.isShortCorrect(q, userVal) ? ' correct' : ' wrong';
      }
      const dis = revealed ? 'disabled' : '';
      bodyHtml = `
        <div class="short-wrap">
          <input type="text" class="${inputCls}" placeholder="Nhập đáp án (VD: 0,98)" value="${String(userVal).replace(/"/g, '&quot;')}" ${dis}
            oninput="App.inputShort('${q.id}', this.value)"
            onkeydown="if(event.key==='Enter' && App.state.exam.mode==='practice') App.checkPracticeShort('${q.id}')" />
          ${!revealed && ex.mode === 'practice' ? `<button class="btn btn-primary btn-sm" onclick="App.checkPracticeShort('${q.id}')">Kiểm tra</button>` : ''}
          ${revealed ? `<span class="short-ans-reveal">Đáp án đúng: ${q.answer}</span>` : ''}
        </div>
      `;
    }

    // Explanation
    const explainHtml = revealed ? `
      <div class="q-explain">
        <strong>💡 Giải thích:</strong> ${q.explanation}
      </div>
    ` : '';

    return `
      <article class="${cardClass}" id="qcard-${idx}">
        <div class="q-header">
          <div class="q-num-wrap">
            <span class="q-num">Câu ${idx + 1}</span>
            <span class="q-paper-ref">${q.paperLabel}</span>
            ${noteBadge}
          </div>
          <button class="btn-flag ${isFlagged ? 'flagged' : ''}" onclick="App.toggleFlag('${q.id}', ${idx})">
            ${isFlagged ? '🚩 Đã đánh dấu' : '⚐ Đánh dấu'}
          </button>
        </div>
        <div class="q-prompt">${q.prompt}</div>
        ${diagramHtml}
        ${bodyHtml}
        ${explainHtml}
      </article>
    `;
  },

  // ==================== INTERACTIONS ====================
  selectMCQ(qId, optIdx) {
    const ex = this.state.exam;
    if (ex.submitted) return;
    if (ex.mode === 'practice' && ex.answers[qId] !== undefined) return;
    ex.answers[qId] = optIdx;
    this.persistActiveSession();
    this.refreshQuestionById(qId);
    this.renderPalette();
  },

  selectTF(qId, key, boolVal) {
    const ex = this.state.exam;
    if (ex.submitted) return;
    if (!ex.answers[qId]) ex.answers[qId] = {};
    if (ex.mode === 'practice' && ex.answers[qId][key] !== undefined) return;
    ex.answers[qId][key] = boolVal;
    this.persistActiveSession();
    this.refreshQuestionById(qId);
    this.renderPalette();
  },

  inputShort(qId, val) {
    const ex = this.state.exam;
    if (ex.submitted) return;
    ex.answers[qId] = val;
    this.persistActiveSession();
    this.renderPalette();
  },

  checkPracticeShort(qId) {
    const ex = this.state.exam;
    ex.checkedPractice[qId] = true;
    this.persistActiveSession();
    this.refreshQuestionById(qId);
    this.renderPalette();
  },

  toggleFlag(qId, idx) {
    const ex = this.state.exam;
    ex.flags[qId] = !ex.flags[qId];
    this.persistActiveSession();
    this.refreshQuestionById(qId);
    this.renderPalette();
  },

  refreshQuestionById(qId) {
    const ex = this.state.exam;
    const idx = ex.questions.findIndex(q => q.id === qId);
    if (idx === -1) return;
    const existing = document.getElementById(`qcard-${idx}`);
    if (existing) {
      const temp = document.createElement('div');
      temp.innerHTML = this.renderSingleQuestionCard(ex.questions[idx], idx).trim();
      existing.replaceWith(temp.firstElementChild);
    }
  },

  stepQuestion(delta) {
    const ex = this.state.exam;
    const next = ex.currentIndex + delta;
    if (next < 0 || next >= ex.questions.length) return;
    ex.currentIndex = next;
    this.renderExamQuestions();
    this.renderPalette();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  jumpToQuestion(idx) {
    const ex = this.state.exam;
    if (ex.singleMode && !ex.submitted) {
      ex.currentIndex = idx;
      this.renderExamQuestions();
      this.renderPalette();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const card = document.getElementById(`qcard-${idx}`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    document.getElementById('paletteSidebar').classList.remove('open');
  },

  toggleMobilePalette() {
    document.getElementById('paletteSidebar').classList.toggle('open');
  },

  // ==================== PALETTE ====================
  renderPalette() {
    const ex = this.state.exam;
    let answeredCount = 0;

    const tiles = ex.questions.map((q, idx) => {
      const ev = this.evaluateQuestion(q, ex.answers[q.id]);
      const isDone = ev.answered || ev.partialAnswered;
      if (isDone) answeredCount++;

      const revealed = this.isQuestionRevealed(q);
      let cls = 'p-tile';
      if (revealed) {
        if (ev.status === 'correct') cls += ' correct';
        else if (ev.status === 'partial') cls += ' partial';
        else cls += ' wrong';
      } else if (isDone) {
        cls += ' answered';
      }
      if (ex.flags[q.id]) cls += ' flagged';
      if (ex.singleMode && !ex.submitted && idx === ex.currentIndex) cls += ' current';

      return `<button class="${cls}" onclick="App.jumpToQuestion(${idx})">${idx + 1}</button>`;
    }).join('');

    const total = ex.questions.length;
    const pct = total ? Math.round((answeredCount / total) * 100) : 0;

    document.getElementById('paletteGrid').innerHTML = tiles;
    document.getElementById('paletteProgressText').textContent = `${answeredCount}/${total}`;
    document.getElementById('mobileProgressText').textContent = `${answeredCount}/${total}`;
    document.getElementById('paletteProgressFill').style.width = `${pct}%`;
  },

  // ==================== SUBMIT & GRADING ====================
  submitExam() {
    const ex = this.state.exam;
    if (ex.submitted) return;

    const unanswered = ex.questions.filter(q => !this.evaluateQuestion(q, ex.answers[q.id]).answered).length;
    if (unanswered > 0) {
      const ok = confirm(`Bạn còn ${unanswered} câu chưa hoàn thành đủ. Bạn có chắc muốn nộp bài ngay không?`);
      if (!ok) return;
    }

    ex.submitted = true;
    this.stopTimer();

    let totalEarned = 0;
    let totalMax = 0;
    let fullCorrect = 0;
    let wrongIdsInThisRun = [];
    let correctIdsInThisRun = [];

    ex.questions.forEach(q => {
      const ev = this.evaluateQuestion(q, ex.answers[q.id]);
      totalEarned += ev.earned;
      totalMax += ev.max;
      if (ev.status === 'correct') {
        fullCorrect++;
        correctIdsInThisRun.push(q.id);
      } else {
        wrongIdsInThisRun.push(q.id);
      }
    });

    const score10 = totalMax > 0 ? Number(((totalEarned / totalMax) * 10).toFixed(2)) : 0;

    // Update persistent stats
    this.state.store.attempts++;
    const wrongSet = new Set(this.state.store.wrongIds || []);
    wrongIdsInThisRun.forEach(id => wrongSet.add(id));
    correctIdsInThisRun.forEach(id => wrongSet.delete(id));
    this.state.store.wrongIds = Array.from(wrongSet);

    // Save best score if this is one of the 7 standard sections
    if (window.EXAM_SECTIONS.some(s => s.id === ex.targetId)) {
      const prev = this.state.store.bestScores[ex.targetId];
      if (!prev || score10 >= prev.score10) {
        this.state.store.bestScores[ex.targetId] = {
          score10,
          correct: fullCorrect,
          total: ex.questions.length,
          date: new Date().toLocaleDateString('vi-VN')
        };
      }
    }

    this.state.store.savedSession = null;
    this.saveStore();

    // Update UI
    document.getElementById('submitExamBtn').classList.add('hidden');
    document.getElementById('sidebarSubmitBtn').classList.add('hidden');
    document.getElementById('retryExamBtn').classList.remove('hidden');

    this.renderResultSummary(score10, fullCorrect, ex.questions.length, wrongIdsInThisRun.length);
    this.renderExamQuestions();
    this.renderPalette();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (score10 >= 8) {
      this.launchConfetti(2800);
    }
  },

  renderResultSummary(score10, fullCorrect, total, wrongCount) {
    const ex = this.state.exam;
    const box = document.getElementById('resultSummaryContainer');
    box.classList.remove('hidden');
    const flaggedCount = Object.values(ex.flags).filter(Boolean).length;
    const studentName = this.state.store.userName || 'bạn';
    const praise = score10 >= 9
      ? `🎉 Xuất sắc quá ${studentName} ơi! Phong độ 10 điểm Hóa 12 đây rồi!`
      : (score10 >= 7.5
        ? `🍀 Làm tốt lắm ${studentName}! Ôn lại vài câu sai nữa là chắc chắn điểm cao!`
        : `💪 Cố lên ${studentName} nhé! Xem giải thích và làm lại các câu sai là nhớ ngay!`);

    box.innerHTML = `
      <div class="result-banner">
        <div class="result-greeting">${praise}</div>
        <div class="result-top">
          <div class="score-circle">
            <span class="big">${score10}</span>
            <span class="small">thang 10</span>
          </div>
          <div class="result-stats">
            <div class="r-stat">
              <div class="v" style="color: var(--success);">${fullCorrect}/${total}</div>
              <div class="l">Đúng hoàn toàn</div>
            </div>
            <div class="r-stat">
              <div class="v" style="color: var(--danger);">${wrongCount}</div>
              <div class="l">Cần xem lại</div>
            </div>
            <div class="r-stat">
              <div class="v">${this.formatTime(ex.elapsed)}</div>
              <div class="l">Thời gian</div>
            </div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            ${wrongCount > 0 ? `<button class="btn btn-primary btn-sm" onclick="App.retryWrongOnly()">🎯 Làm lại ${wrongCount} câu sai</button>` : ''}
            <button class="btn btn-secondary btn-sm" onclick="App.goHome()">← Chọn phần khác</button>
          </div>
        </div>
        <div class="result-filters">
          <span style="font-size: 13px; font-weight: 600; color: var(--text-muted);">Lọc xem bài:</span>
          <button class="filter-pill ${ex.filter === 'all' ? 'active' : ''}" onclick="App.setResultFilter('all')">Tất cả (${total})</button>
          <button class="filter-pill ${ex.filter === 'wrong' ? 'active' : ''}" onclick="App.setResultFilter('wrong')">Câu sai / thiếu (${wrongCount})</button>
          <button class="filter-pill ${ex.filter === 'correct' ? 'active' : ''}" onclick="App.setResultFilter('correct')">Câu đúng (${fullCorrect})</button>
          <button class="filter-pill ${ex.filter === 'flagged' ? 'active' : ''}" onclick="App.setResultFilter('flagged')">Đã đánh dấu (${flaggedCount})</button>
        </div>
      </div>
    `;
  },

  setResultFilter(filter) {
    this.state.exam.filter = filter;
    // Update active pill highlight
    const ex = this.state.exam;
    let totalEarned = 0, totalMax = 0, fullCorrect = 0, wrongCount = 0;
    ex.questions.forEach(q => {
      const ev = this.evaluateQuestion(q, ex.answers[q.id]);
      totalEarned += ev.earned;
      totalMax += ev.max;
      if (ev.status === 'correct') fullCorrect++;
      else wrongCount++;
    });
    const score10 = totalMax > 0 ? Number(((totalEarned / totalMax) * 10).toFixed(2)) : 0;
    this.renderResultSummary(score10, fullCorrect, ex.questions.length, wrongCount);
    this.renderExamQuestions();
  },

  retryCurrentExam() {
    const ex = this.state.exam;
    if (ex.targetId === 'standard_mix') {
      this.startStandardMixedExam();
      return;
    }
    this.startExam({
      targetId: ex.targetId,
      title: ex.title,
      mode: ex.mode,
      shuffleQ: ex.shuffleQ,
      shuffleOpts: ex.shuffleOpts,
      shuffleTF: ex.shuffleTF,
      singleMode: ex.singleMode
    });
  },

  retryWrongOnly() {
    const ex = this.state.exam;
    const wrongOriginals = ex.questions
      .filter(q => this.evaluateQuestion(q, ex.answers[q.id]).status !== 'correct')
      .map(q => window.QUESTIONS.find(orig => orig.id === q.id))
      .filter(Boolean);
    if (wrongOriginals.length === 0) return;

    this.startExam({
      targetId: 'retry_wrong',
      title: `Làm lại câu sai — ${ex.title}`,
      mode: 'practice',
      shuffleQ: false,
      shuffleOpts: false,
      singleMode: false
    }, wrongOriginals);
  },

  confirmExitExam() {
    const ex = this.state.exam;
    if (ex && !ex.submitted) {
      this.persistActiveSession();
    }
    this.goHome();
  },

  // ==================== ANSWER KEY & COMPARISON VIEW ====================
  populateKeyFilter() {
    const sel = document.getElementById('keySectionFilter');
    window.EXAM_SECTIONS.forEach(sec => {
      const opt = document.createElement('option');
      opt.value = sec.id;
      opt.textContent = sec.title;
      sel.appendChild(opt);
    });
  },

  openAnswerKey() {
    this.stopTimer();
    this.renderAnswerKeyTable();
    this.showView('key');
  },

  formatCorrectAnswer(q) {
    if (q.type === 'mcq') return LETTERS[q.answer];
    if (q.type === 'tf') {
      return q.statements.map(s => `${s.key}-${s.answer ? 'Đ' : 'S'}`).join(' | ');
    }
    return q.answer;
  },

  renderAnswerKeyTable() {
    const secFilter = document.getElementById('keySectionFilter').value;
    const statusFilter = document.getElementById('keyStatusFilter').value;

    const list = window.QUESTIONS.filter(q => {
      if (secFilter !== 'all' && q.sectionId !== secFilter) return false;
      if (statusFilter === 'mismatch') return q.paperStatus === 'mismatch';
      if (statusFilter === 'fixed') return q.paperStatus === 'fixed';
      if (statusFilter === 'not_ok') return q.paperStatus !== 'ok';
      return true;
    });

    if (list.length === 0) {
      document.getElementById('answerKeyContent').innerHTML =
        `<div class="q-card" style="text-align:center; padding: 32px; color: var(--text-muted);">Không có câu hỏi nào khớp bộ lọc.</div>`;
      return;
    }

    const rows = list.map(q => {
      const rowCls = q.paperStatus === 'mismatch' ? 'row-mismatch' : (q.paperStatus === 'fixed' ? 'row-fixed' : '');
      const statusBadge = q.paperStatus === 'mismatch'
        ? `<span class="status-err">❌ Lệch</span>`
        : (q.paperStatus === 'fixed' ? `<span class="status-warn">⚠️ Đã sửa đỏ</span>` : `<span class="status-ok">✅ Khớp</span>`);

      return `
        <tr class="${rowCls}">
          <td style="white-space: nowrap; font-weight: 700;">${q.paperLabel}</td>
          <td><span class="ans-pill">${this.formatCorrectAnswer(q)}</span></td>
          <td style="white-space: nowrap;">${q.paperAnswer || '—'}</td>
          <td style="white-space: nowrap;">${statusBadge}</td>
          <td style="font-size: 13px; color: var(--text-secondary);">${q.explanation}</td>
        </tr>
      `;
    }).join('');

    document.getElementById('answerKeyContent').innerHTML = `
      <div class="key-table-wrap">
        <table class="key-table">
          <thead>
            <tr>
              <th>Câu hỏi (trên giấy)</th>
              <th>Đáp án chuẩn</th>
              <th>Bài làm trên giấy</th>
              <th>Đối chiếu</th>
              <th>Giải thích ngắn gọn</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  },

  // ==================== RESET ====================
  resetAllProgress() {
    if (!confirm('Xóa toàn bộ điểm cao nhất, lịch sử làm bài và bài làm dang dở?')) return;
    const keepName = this.state.store.userName || '';
    localStorage.removeItem(STORAGE_KEY);
    this.state.store = {
      userName: keepName,
      bestScores: {},
      attempts: 0,
      wrongIds: [],
      savedSession: null,
      prefs: { shuffleQ: true, shuffleOpts: true, shuffleTF: false }
    };
    this.saveStore();
    this.applySavedPrefsToUI();
    this.updateUserNameUI();
    this.renderHome();
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
