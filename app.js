// MMT Study Studio — Main Exam Builder, Quiz Engine & Analytics
(function () {
  const CHAPTERS = [
    { id: '1', name: 'Chương 1: Tổng quan mạng máy tính', sub: 'OSI/TCP-IP, Thiết bị, CSMA/CD–CA, AP, Cáp, ARP, MAC/IP' },
    { id: '2', name: 'Chương 2: Địa chỉ IP', sub: 'IPv4 5 lớp, Private/CGNAT/NAT, Subnet FLSM, VLSM, IPv6/EUI-64' },
    { id: '3', name: 'Chương 3: Kỹ thuật hạ tầng mạng', sub: 'Routing, AD/LPM, RIP/OSPF/EIGRP/BGP, VLAN/Trunk, Inter-VLAN, STP' },
    { id: '4', name: 'Chương 4: Dịch vụ mạng', sub: 'Port, DHCP (DORA/T1–T2), DNS (8 bản ghi), Web, FTP, Email' },
    { id: '5', name: 'Chương 5: Quản trị hệ thống mạng', sub: 'Workgroup/Domain, AD DS, 5 FSMO, AGDLP, Share+NTFS, GPO LSDOU' },
    { id: '6', name: 'Chương 6: An ninh mạng', sub: 'CIA/AAA, Malware, Tấn công OSI ↔ Khiên chặn, Firewall/IDS/IPS, SOC' }
  ];

  const WRONG_STORE_KEY = 'mmt_studio_wrong_ids';
  const HISTORY_STORE_KEY = 'mmt_studio_history';
  const THEME_STORE_KEY = 'mmt_studio_theme';
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  const el = (id) => document.getElementById(id);

  const CURATED = window.MMT_CURATED || [];
  const BANK = window.MMT_BANK || [];
  const BANK_EXPL = window.MMT_EXPLANATIONS || {};

  // State
  let selectedChapters = new Set(['1', '2', '3', '4', '5', '6']);
  let srcMode = 'new'; // 'new' | 'vi_all' | 'all'
  let desiredCount = 20;
  let timerMinutes = 0;

  let activeExam = [];
  let curIdx = 0;
  let answers = [];      // array of null or array of picked option keys
  let graded = [];       // boolean per question
  let hintUsed = [];     // boolean per question
  let multiDraft = [];   // temp selected keys before clicking submit on multi-choice
  let timerInterval = null;
  let secondsLeft = 0;
  let examStartMs = 0;
  let reviewFilter = 'wrong';

  function loadWrongSet() {
    try { return new Set(JSON.parse(localStorage.getItem(WRONG_STORE_KEY) || '[]')); }
    catch { return new Set(); }
  }
  function saveWrongSet(set) {
    localStorage.setItem(WRONG_STORE_KEY, JSON.stringify([...set]));
  }
  function loadHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_STORE_KEY) || '[]'); }
    catch { return []; }
  }
  function saveHistory(arr) {
    localStorage.setItem(HISTORY_STORE_KEY, JSON.stringify(arr.slice(0, 15)));
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getPoolByMode(mode) {
    if (mode === 'new') return CURATED.slice();
    if (mode === 'vi_all') return [...CURATED, ...BANK.filter((q) => q.lang === 'vi')];
    return [...CURATED, ...BANK];
  }

  function getFilteredPool() {
    let pool = getPoolByMode(srcMode).filter((q) => selectedChapters.has(q.chapter));
    if (el('onlyWrongChk').checked) {
      const wrongSet = loadWrongSet();
      pool = pool.filter((q) => wrongSet.has(q.id));
    }
    return pool;
  }

  function getExplanation(q) {
    if (q.source === 'new') return q.explanation || {};
    return BANK_EXPL[String(q.rawId)] || {};
  }

  function isQuestionCorrect(q, pickedKeys) {
    if (!pickedKeys || !pickedKeys.length) return false;
    const a = [...pickedKeys].sort().join(',');
    const b = [...(q.correctKeys || [])].sort().join(',');
    return a === b;
  }

  // ---------- SETUP SCREEN ----------
  function renderSetup() {
    const poolAll = getPoolByMode(srcMode);
    const grid = el('chapterGrid');
    grid.innerHTML = '';

    CHAPTERS.forEach((ch) => {
      const cnt = poolAll.filter((q) => q.chapter === ch.id).length;
      const checked = selectedChapters.has(ch.id);
      const card = document.createElement('label');
      card.className = `ch-card ${checked ? 'selected' : ''}`;
      card.innerHTML = `
        <input type="checkbox" ${checked ? 'checked' : ''} data-ch="${ch.id}" />
        <div style="min-width:0;">
          <div class="ch-title">${ch.name}</div>
          <div class="ch-sub">${ch.sub}</div>
        </div>
        <span class="ch-count">${cnt} câu</span>
      `;
      card.querySelector('input').addEventListener('change', (e) => {
        if (e.target.checked) selectedChapters.add(ch.id);
        else selectedChapters.delete(ch.id);
        renderSetup();
      });
      grid.appendChild(card);
    });

    const wrongSet = loadWrongSet();
    el('savedWrongCount').textContent = String(wrongSet.size);

    const avail = getFilteredPool().length;
    el('availHint').textContent = `(Khả dụng: ${avail} câu)`;
    el('customCount').max = Math.max(1, avail);

    // Sync active count pill
    const activeAllPill = document.querySelector('#countPills .pill[data-n="all"]').classList.contains('active');
    if (activeAllPill && avail > 0) {
      desiredCount = avail;
      el('customCount').value = avail;
    } else if (avail > 0 && desiredCount > avail) {
      desiredCount = avail;
      el('customCount').value = avail;
    }

    const warn = el('setupWarn');
    if (selectedChapters.size === 0) {
      warn.textContent = '⚠️ Hãy chọn ít nhất 1 chương để bắt đầu!';
      el('startExamBtn').disabled = true;
    } else if (avail === 0) {
      warn.textContent = '⚠️ Không có câu hỏi nào khớp bộ lọc (ví dụ chưa có câu sai đã lưu ở chương đã chọn).';
      el('startExamBtn').disabled = true;
    } else {
      warn.textContent = '';
      el('startExamBtn').disabled = false;
    }

    renderHistory();
  }

  function renderHistory() {
    const hist = loadHistory();
    const box = el('historyBox');
    const list = el('historyList');
    if (!hist.length) {
      box.classList.add('hidden');
      return;
    }
    box.classList.remove('hidden');
    list.innerHTML = hist.slice(0, 6).map((h) => `
      <div class="history-item">
        <div>
          <b>${h.score}/${h.total} (${h.pct}%)</b> • <span style="color:var(--muted)">${h.chapters}</span>
        </div>
        <div style="color:var(--muted); font-size:11px;">💡 ${h.hints} gợi ý • ${h.date}</div>
      </div>
    `).join('');
  }

  function startExam(customQuestionList) {
    let chosen;
    if (customQuestionList) {
      chosen = shuffle(customQuestionList);
    } else {
      const pool = getFilteredPool();
      const n = Math.min(Math.max(1, parseInt(el('customCount').value, 10) || desiredCount), pool.length);
      chosen = shuffle(pool).slice(0, n);
    }

    // Shuffle option order for every question cleanly while preserving option.key!
    activeExam = chosen.map((q) => ({
      ...q,
      options: shuffle(q.options || [])
    }));

    curIdx = 0;
    answers = new Array(activeExam.length).fill(null);
    graded = new Array(activeExam.length).fill(false);
    hintUsed = new Array(activeExam.length).fill(false);
    multiDraft = activeExam.map(() => new Set());
    examStartMs = Date.now();

    // Timer
    clearInterval(timerInterval);
    const tBadge = el('timerBadge');
    if (!customQuestionList && timerMinutes > 0) {
      secondsLeft = timerMinutes * 60;
      tBadge.classList.remove('hidden');
      updateTimerUI();
      timerInterval = setInterval(() => {
        secondsLeft--;
        updateTimerUI();
        if (secondsLeft <= 0) {
          clearInterval(timerInterval);
          finishExam();
        }
      }, 1000);
    } else {
      tBadge.classList.add('hidden');
    }

    el('setupScreen').classList.add('hidden');
    el('resultScreen').classList.add('hidden');
    el('quizScreen').classList.remove('hidden');
    el('homeBtn').classList.remove('hidden');
    renderQuestion();
  }

  function updateTimerUI() {
    const m = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const s = String(secondsLeft % 60).padStart(2, '0');
    el('timerBadge').textContent = `⏱️ ${m}:${s}`;
  }

  // ---------- ACTIVE QUIZ RENDER ----------
  function renderQuestion() {
    const q = activeExam[curIdx];
    const total = activeExam.length;
    const doneCount = graded.filter(Boolean).length;
    const rightCount = activeExam.filter((item, i) => graded[i] && isQuestionCorrect(item, answers[i])).length;
    const hints = hintUsed.filter(Boolean).length;

    el('qCounter').textContent = `Câu ${curIdx + 1} / ${total}`;
    const srcBadge = el('qSourceBadge');
    if (q.source === 'new') {
      srcBadge.className = 'badge badge-new';
      srcBadge.textContent = `✨ Giáo trình mới • Ch${q.chapter}`;
    } else {
      srcBadge.className = 'badge badge-bank';
      srcBadge.textContent = `📚 Ngân hàng Moodle #${q.rawId} • Ch${q.chapter}`;
    }
    el('qTopicBadge').textContent = q.topic || `Chương ${q.chapter}`;
    el('hintStat').textContent = `💡 Gợi ý: ${hints}`;
    el('scoreStat').textContent = `Đúng: ${rightCount}/${doneCount}`;
    el('progFill').style.width = `${Math.round(((curIdx + 1) / total) * 100)}%`;

    el('qPrompt').textContent = `${curIdx + 1}. ${q.prompt}`;

    // Images if Moodle question has diagrams
    const imgWrap = el('qImages');
    if (q.images && q.images.length) {
      imgWrap.classList.remove('hidden');
      imgWrap.innerHTML = q.images.map((im) => `<img src="images/${im}" alt="Minh họa câu hỏi" />`).join('');
    } else {
      imgWrap.classList.add('hidden');
      imgWrap.innerHTML = '';
    }

    const isMulti = q.type === 'multi';
    const isGraded = graded[curIdx];
    el('multiNote').classList.toggle('hidden', !isMulti || isGraded);
    el('multiSubmitRow').classList.toggle('hidden', !isMulti || isGraded);

    // Hint box & button
    const hb = el('hintBox');
    const hBtn = el('hintBtn');
    if (hintUsed[curIdx] && !isGraded) {
      hb.classList.remove('hidden');
      hb.innerHTML = `<strong>💡 Gợi ý:</strong> ${q.hint}`;
      hBtn.classList.add('hidden');
    } else {
      hb.classList.add('hidden');
      hBtn.classList.toggle('hidden', isGraded);
    }

    // Options
    const optList = el('optionsList');
    optList.innerHTML = '';
    const picked = answers[curIdx] || [];
    const correctSet = new Set(q.correctKeys || []);

    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      let cls = 'opt-btn';
      let status = '';

      if (isGraded) {
        const isCorr = correctSet.has(opt.key);
        const wasPicked = picked.includes(opt.key);
        if (isCorr) {
          cls += ' correct';
          status = wasPicked ? '✓ Bạn chọn đúng' : '✓ Đáp án đúng';
        } else if (wasPicked) {
          cls += ' wrong';
          status = '✕ Bạn chọn sai';
        } else {
          cls += ' dim';
        }
        btn.disabled = true;
      } else if (isMulti && multiDraft[curIdx].has(opt.key)) {
        cls += ' picked';
        status = '☑️ Đã chọn';
      }

      btn.className = cls;
      btn.innerHTML = `
        <span class="opt-key">${LETTERS[idx] || opt.key.toUpperCase()}</span>
        <span>${opt.text}</span>
        ${status ? `<span class="opt-status">${status}</span>` : ''}
      `;

      btn.addEventListener('click', () => {
        if (graded[curIdx]) return;
        if (isMulti) {
          if (multiDraft[curIdx].has(opt.key)) multiDraft[curIdx].delete(opt.key);
          else multiDraft[curIdx].add(opt.key);
          renderQuestion();
        } else {
          submitAnswer([opt.key]);
        }
      });
      optList.appendChild(btn);
    });

    // Explanation panel
    const expBox = el('explainBox');
    if (isGraded) {
      const ok = isQuestionCorrect(q, picked);
      const expl = getExplanation(q);
      expBox.className = `explain-box ${ok ? '' : 'is-wrong'}`;
      const correctLabels = q.options
        .map((o, i) => (correctSet.has(o.key) ? LETTERS[i] : null))
        .filter(Boolean)
        .join(', ');

      el('explainVerdict').innerHTML = ok
        ? `<span style="color:var(--emerald)">✓ CHÍNH XÁC!</span>`
        : `<span style="color:var(--red)">✕ CHƯA ĐÚNG (Đáp án chuẩn: ${correctLabels})</span> — Đọc kỹ giải thích để lần sau không nhầm nhé:`;

      el('explainSummary').textContent = expl.summary || '';
      el('explainDetail').textContent = expl.detail || '';
      el('explainWrong').textContent = expl.wrongAnalysis ? `⚠️ Phân tích bẫy / phương án nhiễu: ${expl.wrongAnalysis}` : '';

      const tipEl = el('explainTip');
      if (expl.tip) {
        tipEl.classList.remove('hidden');
        tipEl.innerHTML = `<strong>💡 Mẹo nhớ nhanh:</strong> ${expl.tip}`;
      } else {
        tipEl.classList.add('hidden');
      }

      const warnEl = el('moodleWarnBox');
      if (q.warningNote) {
        warnEl.classList.remove('hidden');
        warnEl.innerHTML = `<strong>⚠️ Lưu ý về đề Moodle gốc:</strong> ${q.warningNote}`;
      } else {
        warnEl.classList.add('hidden');
      }
    } else {
      expBox.classList.add('hidden');
    }

    el('prevBtn').disabled = curIdx === 0;
    el('nextBtn').textContent = curIdx === total - 1 ? 'Xem tổng kết ✓' : 'Câu tiếp →';

    renderQGrid();
  }

  function submitAnswer(keys) {
    const q = activeExam[curIdx];
    answers[curIdx] = keys;
    graded[curIdx] = true;

    // Update persistent wrong bank
    const wrongSet = loadWrongSet();
    if (isQuestionCorrect(q, keys)) wrongSet.delete(q.id);
    else wrongSet.add(q.id);
    saveWrongSet(wrongSet);

    renderQuestion();
  }

  function renderQGrid() {
    const grid = el('qGrid');
    grid.innerHTML = '';
    activeExam.forEach((q, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      let cls = 'q-dot';
      if (i === curIdx) cls += ' current';
      if (graded[i]) cls += isQuestionCorrect(q, answers[i]) ? ' ok' : ' bad';
      if (hintUsed[i]) cls += ' hinted';
      b.className = cls;
      b.textContent = String(i + 1);
      b.addEventListener('click', () => { curIdx = i; renderQuestion(); });
      grid.appendChild(b);
    });
  }

  // ---------- RESULT & ANALYTICS ----------
  function finishExam() {
    clearInterval(timerInterval);
    const total = activeExam.length;
    const correct = activeExam.filter((q, i) => graded[i] && isQuestionCorrect(q, answers[i])).length;
    const pct = Math.round((correct / total) * 100);
    const hints = hintUsed.filter(Boolean).length;
    const elapsedSec = Math.max(1, Math.round((Date.now() - examStartMs) / 1000));
    const elapsedStr = `${Math.floor(elapsedSec / 60)}p ${elapsedSec % 60}s`;

    // Save any unanswered as wrong for retry, keep history
    const chNames = [...new Set(activeExam.map((q) => `Ch${q.chapter}`))].sort().join(', ');
    const hist = loadHistory();
    hist.unshift({
      score: correct,
      total,
      pct,
      hints,
      chapters: chNames,
      date: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString('vi-VN')
    });
    saveHistory(hist);

    el('quizScreen').classList.add('hidden');
    el('resultScreen').classList.remove('hidden');

    el('finalScore').textContent = `${correct} / ${total} (${pct}%)`;
    el('finalMsg').textContent =
      pct >= 85 && hints <= 3 ? '🔥 Xuất sắc! Bạn làm chủ kiến thức cực kỳ chắc chắn!'
      : pct >= 70 ? '👍 Khá tốt! Bấm nút màu cam làm lại đúng các câu sai & cần gợi ý để lên 95%+ nhé!'
      : '💪 Đừng lo! Nút màu cam đã gom riêng các câu bạn còn vướng — làm lặp lại 1–2 lượt là nhớ cứng ngay!';

    el('finalStats').innerHTML = `
      <span>✅ Đúng: <b>${correct}</b></span>
      <span>❌ Sai / Chưa làm: <b>${total - correct}</b></span>
      <span>💡 Đã dùng gợi ý: <b>${hints}</b></span>
      <span>⏱️ Thời gian: <b>${elapsedStr}</b></span>
    `;

    // Weak items = wrong OR unanswered OR used hint
    const weakItems = activeExam.filter((q, i) => !graded[i] || !isQuestionCorrect(q, answers[i]) || hintUsed[i]);
    const retryWrongBtn = el('retryWrongBtn');
    if (weakItems.length > 0) {
      retryWrongBtn.classList.remove('hidden');
      retryWrongBtn.textContent = `🔁 Làm lại ${weakItems.length} câu sai & cần gợi ý`;
      retryWrongBtn.onclick = () => startExam(weakItems);
    } else {
      retryWrongBtn.classList.add('hidden');
    }

    // Per-chapter breakdown
    const byCh = {};
    activeExam.forEach((q, i) => {
      if (!byCh[q.chapter]) byCh[q.chapter] = { right: 0, total: 0 };
      byCh[q.chapter].total++;
      if (graded[i] && isQuestionCorrect(q, answers[i])) byCh[q.chapter].right++;
    });
    const bd = el('chapterBreakdown');
    bd.innerHTML = Object.keys(byCh).sort().map((ch) => {
      const r = byCh[ch].right, t = byCh[ch].total;
      const p = Math.round((r / t) * 100);
      const color = p >= 80 ? 'var(--emerald)' : p >= 50 ? 'var(--amber)' : 'var(--red)';
      return `
        <div class="bar-row">
          <div style="width:92px; font-weight:700;">Chương ${ch}</div>
          <div class="bar-track"><div class="bar-fill" style="width:${p}%; background:${color};"></div></div>
          <div style="width:85px; text-align:right; font-family:Consolas,monospace; font-weight:700;">${r}/${t} (${p}%)</div>
        </div>
      `;
    }).join('');

    renderReviewList();
  }

  function renderReviewList() {
    const list = el('reviewList');
    const rows = activeExam
      .map((q, i) => ({ q, i, ok: graded[i] && isQuestionCorrect(q, answers[i]) }))
      .filter((x) => reviewFilter === 'all' || !x.ok);

    if (!rows.length) {
      list.innerHTML = '<div style="text-align:center; padding:16px; color:var(--emerald); font-weight:700;">🎉 Không có câu nào sai để xem lại!</div>';
      return;
    }

    list.innerHTML = rows.map(({ q, i, ok }) => {
      const expl = getExplanation(q);
      const correctText = q.options
        .filter((o) => (q.correctKeys || []).includes(o.key))
        .map((o) => o.text)
        .join(' ; ');
      return `
        <div class="explain-box ${ok ? '' : 'is-wrong'}" style="margin-bottom:10px;">
          <div style="font-weight:700; margin-bottom:4px;">${ok ? '✅' : '❌'} Câu ${i + 1} (Ch${q.chapter} • ${q.topic}): ${q.prompt}</div>
          <div style="color:var(--emerald); font-weight:700;">Đáp án chuẩn: ${correctText}</div>
          ${expl.summary ? `<div style="margin-top:4px;">💡 ${expl.summary}</div>` : ''}
          ${expl.tip ? `<div style="margin-top:4px; color:var(--primary); font-size:12px;">🧠 Mẹo: ${expl.tip}</div>` : ''}
        </div>
      `;
    }).join('');
  }

  // ---------- EVENT WIRING ----------
  el('selAllBtn').addEventListener('click', () => {
    selectedChapters = new Set(['1', '2', '3', '4', '5', '6']);
    renderSetup();
  });
  el('selNoneBtn').addEventListener('click', () => {
    selectedChapters = new Set();
    renderSetup();
  });

  document.querySelectorAll('input[name="srcMode"]').forEach((r) => {
    r.addEventListener('change', (e) => {
      srcMode = e.target.value;
      renderSetup();
    });
  });

  el('onlyWrongChk').addEventListener('change', renderSetup);

  document.querySelectorAll('#countPills .pill').forEach((p) => {
    p.addEventListener('click', () => {
      document.querySelectorAll('#countPills .pill').forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      const avail = getFilteredPool().length;
      if (p.dataset.n === 'all') {
        desiredCount = Math.max(1, avail);
      } else {
        desiredCount = parseInt(p.dataset.n, 10);
      }
      el('customCount').value = desiredCount;
    });
  });

  el('customCount').addEventListener('input', () => {
    document.querySelectorAll('#countPills .pill').forEach((x) => x.classList.remove('active'));
    desiredCount = Math.max(1, parseInt(el('customCount').value, 10) || 1);
  });

  document.querySelectorAll('#timerPills .pill').forEach((p) => {
    p.addEventListener('click', () => {
      document.querySelectorAll('#timerPills .pill').forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      timerMinutes = parseInt(p.dataset.min, 10);
    });
  });

  el('startExamBtn').addEventListener('click', () => startExam(null));
  el('clearHistoryBtn').addEventListener('click', () => {
    localStorage.removeItem(HISTORY_STORE_KEY);
    renderHistory();
  });

  el('hintBtn').addEventListener('click', () => {
    hintUsed[curIdx] = true;
    renderQuestion();
  });
  el('multiSubmitBtn').addEventListener('click', () => {
    const arr = [...multiDraft[curIdx]];
    if (!arr.length) return;
    submitAnswer(arr);
  });
  el('prevBtn').addEventListener('click', () => { if (curIdx > 0) { curIdx--; renderQuestion(); } });
  el('nextBtn').addEventListener('click', () => {
    if (curIdx < activeExam.length - 1) { curIdx++; renderQuestion(); }
    else finishExam();
  });
  el('finishNowBtn').addEventListener('click', finishExam);
  el('askBotBtn').addEventListener('click', () => window.MMTChatbot.askAboutCurrent());

  const goHome = () => {
    clearInterval(timerInterval);
    el('quizScreen').classList.add('hidden');
    el('resultScreen').classList.add('hidden');
    el('setupScreen').classList.remove('hidden');
    el('homeBtn').classList.add('hidden');
    renderSetup();
  };
  el('homeBtn').addEventListener('click', goHome);
  el('backSetupBtn').addEventListener('click', goHome);
  el('retrySameBtn').addEventListener('click', () => startExam(null));

  el('revWrongBtn').addEventListener('click', () => {
    reviewFilter = 'wrong';
    el('revWrongBtn').classList.add('active');
    el('revAllBtn').classList.remove('active');
    renderReviewList();
  });
  el('revAllBtn').addEventListener('click', () => {
    reviewFilter = 'all';
    el('revAllBtn').classList.add('active');
    el('revWrongBtn').classList.remove('active');
    renderReviewList();
  });

  // Topbar toggles
  el('toggleChatBtn').addEventListener('click', () => {
    el('workspace').classList.toggle('chat-collapsed');
  });

  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    el('themeBtn').textContent = theme === 'dark' ? '☀️ Giao diện sáng' : '🌙 Giao diện tối';
    localStorage.setItem(THEME_STORE_KEY, theme);
  };
  applyTheme(localStorage.getItem(THEME_STORE_KEY) || 'light');
  el('themeBtn').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  // Keyboard shortcuts while taking quiz (skip when typing in chat!)
  document.addEventListener('keydown', (e) => {
    if (el('quizScreen').classList.contains('hidden')) return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight') { el('nextBtn').click(); }
    else if (e.key === 'ArrowLeft') { el('prevBtn').click(); }
    else if (e.key.toLowerCase() === 'h' && !graded[curIdx]) { el('hintBtn').click(); }
    else if (['1', '2', '3', '4'].includes(e.key) && !graded[curIdx]) {
      const idx = parseInt(e.key, 10) - 1;
      const btns = el('optionsList').querySelectorAll('button');
      if (btns[idx]) btns[idx].click();
    }
  });

  // Init chatbot with live context hook
  window.MMTChatbot.init(() => {
    if (el('quizScreen').classList.contains('hidden') || !activeExam.length) return null;
    const q = activeExam[curIdx];
    return {
      question: q,
      answered: graded[curIdx],
      explanation: getExplanation(q)
    };
  });

  renderSetup();
})();
