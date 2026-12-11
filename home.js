(() => {
  'use strict';

  // 内联数据（来自 /tmp/site-ref/kit/data/*.json）
  const SPOT_DATA = {
    image: 'body_whaleeye.webp',
    size: [1024, 1024],
    hotspots: [
      {
        id: 'whaleeye',
        x: 0.605,
        y: 0.184,
        r: 0.07,
        ariaLabel: '露眼白',
        name: '露眼白（鲸鱼眼）',
        gist: '头不动、眼睛斜着看，露出一弯眼白：很不舒服，在防备。'
      },
      {
        id: 'earsback',
        x: 0.42,
        y: 0.18,
        r: 0.08,
        ariaLabel: '耳朵往后贴',
        name: '耳朵往后贴',
        gist: '耳朵往后压平，常是害怕或紧张；要和身体其他地方一起看。'
      }
    ]
  };

  const MARK_DATA = {
    video: 'l1_q12.mp4',
    seconds: 5.04,
    cue: 3.583,
    cue_label: '尿完站起来',
    windows: { early_before: -0.12, on_until: 0.35, late_until: 0.8 },
    feedback: {
      early: '早了。它还在尿，先让它尿完。',
      on_time: '正好！它刚尿完，还在原地。',
      a_bit_late: '晚了一点。它已经站好、抬头看你了。',
      too_late: '太晚了。它已经转身要走，奖励就落到了走开上。',
      missed: '没按到。再来一次？'
    }
  };

  const CHAPTERS = [
    { no: 1, id: 'u1', title: '到家第一周', subtitle: '幼犬或领养犬：如厕、啃咬、平稳开局', lessons: 5, questions: 41, free_all: true, cover: 'cover_u1.webp' },
    { no: 2, id: 'u2', title: '训练基础', subtitle: '标记、时机、奖励、从诱导到手势', lessons: 5, questions: 42, free_all: true, cover: 'cover_u2.webp' },
    { no: 3, id: 'u21', title: '主人最常犯的错', subtitle: '口令、无意中的奖励、规矩不统一、误区', lessons: 5, questions: 33, free_all: true, cover: 'cover_u21.webp' },
    { no: 4, id: 'u3', title: '读懂你的狗', subtitle: '身体语言、压力信号、征得同意', lessons: 5, questions: 40, free_all: true, cover: 'cover_u3.webp' },
    { no: 5, id: 'u9', title: '社会化与成长', subtitle: '窗口期、安全见世面、狗狗玩耍、青春期', lessons: 5, questions: 42, free_all: true, cover: 'cover_u9.webp' },
    { no: 6, id: 'u10', title: '合作式护理', subtitle: '开始按钮、梳毛、剪指甲、刷牙看耳朵、洗澡', lessons: 6, questions: 52, free_all: true, cover: 'cover_u10.webp' },
    { no: 7, id: 'u8', title: '健康与安全', subtitle: '高温、中毒、疫苗、急救、日常检查', lessons: 9, questions: 68, free_all: true, cover: 'cover_u8.webp' },
    { no: 8, id: 'u22', title: '在国内养狗：规矩与安全', subtitle: '犬证和狂犬疫苗、牵绳出门、被咬怎么办、能去哪儿', lessons: 5, questions: 38, free_all: true, cover: 'cover_u22.webp' },
    { no: 9, id: 'u4', title: '日常礼仪', subtitle: '坐、趴、等着、别碰、松口、门口等', lessons: 4, questions: 31, free_all: false, cover: 'cover_u4.webp' },
    { no: 10, id: 'u5', title: '问题行为', subtitle: '扑人、咬手、护食、乱叫', lessons: 5, questions: 43, free_all: false, cover: 'cover_u5.webp' },
    { no: 11, id: 'u6', title: '出门在外', subtitle: '召回、牵绳不拽、遇狗、坐车、看兽医', lessons: 5, questions: 37, free_all: false, cover: 'cover_u6.webp' },
    { no: 12, id: 'u7', title: '独处与安定', subtitle: '独处、笼子、休息、怕响声、丰容', lessons: 4, questions: 27, free_all: false, cover: 'cover_u7.webp' },
    { no: 13, id: 'u11', title: '嗅闻与动脑', subtitle: '嗅闻散步、找一找、益智喂食、自制游戏', lessons: 4, questions: 30, free_all: false, cover: 'cover_u11.webp' },
    { no: 14, id: 'u12', title: '技巧动作', subtitle: '塑形、握手、转圈、目标、连招', lessons: 5, questions: 39, free_all: false, cover: 'cover_u12.webp' },
    { no: 15, id: 'u13', title: '城市生活礼仪', subtitle: '电梯、门口、快递外卖、街上', lessons: 3, questions: 23, free_all: false, cover: 'cover_u13.webp' },
    { no: 16, id: 'u14', title: '家庭与多宠', subtitle: '孩子、新宝宝、猫、多犬、老人和访客', lessons: 5, questions: 43, free_all: false, cover: 'cover_u14.webp' },
    { no: 17, id: 'u15', title: '反应过激：一见就炸', subtitle: '原因、安全距离、LAT 和掉头、装备、求助', lessons: 5, questions: 42, free_all: false, cover: 'cover_u15.webp' },
    { no: 18, id: 'u16', title: '领养犬与胆小狗', subtitle: '适应新家、建立信任、胆小狗散步、进步慢时', lessons: 5, questions: 45, free_all: false, cover: 'cover_u16.webp' },
    { no: 19, id: 'u17', title: '老年犬', subtitle: '变老还是生病、脑子、关节和家、学新东西、舒服', lessons: 5, questions: 42, free_all: false, cover: 'cover_u17.webp' },
    { no: 20, id: 'u18', title: '季节与旅行', subtitle: '烟花雷雨、冬天、雨天、旅行、寄养', lessons: 5, questions: 45, free_all: false, cover: 'cover_u18.webp' },
    { no: 21, id: 'u19', title: '犬种与体能', subtitle: '犬种群、短鼻犬、体况、运动量、零食', lessons: 5, questions: 41, free_all: false, cover: 'cover_u19.webp' },
    { no: 22, id: 'u20', title: '毕业考：好公民 10\u00a0项', subtitle: '参照 AKC 好公民测试的 10\u00a0项做模拟考', lessons: 4, questions: 42, free_all: false, cover: 'cover_u20.webp' }
  ];

  const params = new URLSearchParams(window.location.search);
  const isSolvedMode = params.get('state') === 'solved';
  const isMotionOff = params.get('motion') === 'off';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (isMotionOff) {
    document.documentElement.classList.add('motion-off');
  }

  // 1. 蓝图入场动画
  function initBlueprint() {
    const svg = document.querySelector('.blueprint');
    const contour = svg && svg.querySelector('.bp-contour');
    if (!svg || !contour) return;
    if (isMotionOff || prefersReduced) return;

    // vector-effect="non-scaling-stroke" 下，需按实际屏幕变换后的路径长度设置 dasharray
    let len = 0;
    try {
      const localLen = contour.getTotalLength();
      const ctm = contour.getScreenCTM();
      if (ctm) {
        const scale = Math.hypot(ctm.a, ctm.b);
        len = Math.ceil(localLen * scale);
      } else {
        len = Math.ceil(localLen * 0.04);
      }
    } catch (_) {
      len = 1200;
    }
    if (!len || !Number.isFinite(len)) len = 1200;

    contour.style.setProperty('--bp-len', String(len));
    svg.classList.add('bp-animate');

    // 动画完成后清除 dasharray，避免窗口缩放导致描边被截断
    contour.addEventListener('animationend', () => {
      svg.classList.remove('bp-animate');
      contour.style.removeProperty('--bp-len');
    }, { once: true });
  }

  // 2. S2 找信号演示
  function initSpotDemo() {
    const demoCol = document.getElementById('spot-demo-col');
    const stage = document.getElementById('spot-stage');
    const hotspotsEl = document.getElementById('spot-hotspots');
    const calloutsEl = document.getElementById('spot-callouts');
    const counterEl = document.getElementById('spot-counter');
    const missEl = document.getElementById('spot-miss');
    const solvedEl = document.getElementById('spot-solved');
    const resetBtn = document.getElementById('spot-reset');
    if (!stage || !hotspotsEl || !calloutsEl) return;

    const foundIds = new Set();
    let missTimer = null;

    // 渲染热区透明按钮
    SPOT_DATA.hotspots.forEach((hs) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'spot-hotspot';
      btn.dataset.id = hs.id;
      btn.setAttribute('aria-label', hs.ariaLabel);
      btn.style.left = `${hs.x * 100}%`;
      btn.style.top = `${hs.y * 100}%`;
      btn.style.width = `${hs.r * 200}%`;
      btn.style.height = `${hs.r * 200}%`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        markFound(hs.id);
      });
      hotspotsEl.appendChild(btn);
    });

    function clearMiss() {
      if (missTimer) {
        clearTimeout(missTimer);
        missTimer = null;
      }
      missEl.hidden = true;
      missEl.textContent = '';
    }

    function showMiss() {
      if (foundIds.size >= SPOT_DATA.hotspots.length) return;
      clearMiss();
      missEl.textContent = '这里看起来还好，再找找。';
      missEl.hidden = false;
      missTimer = setTimeout(() => {
        missEl.hidden = true;
        missEl.textContent = '';
        missTimer = null;
      }, 1500);
    }

    function updateCounter() {
      counterEl.textContent = `找到 ${foundIds.size} / ${SPOT_DATA.hotspots.length}`;
    }

    function createCalloutElement(hs) {
      const wrap = document.createElement('div');
      wrap.className = 'spot-callout';
      wrap.dataset.id = hs.id;

      const ring = document.createElement('span');
      ring.className = 'spot-ring';

      const leader = document.createElement('span');
      leader.className = 'spot-leader';

      const box = document.createElement('div');
      box.className = 'spot-box';

      const title = document.createElement('div');
      title.className = 'spot-box-title';
      title.textContent = hs.name;

      const gist = document.createElement('div');
      gist.className = 'spot-box-gist';
      gist.textContent = hs.gist;

      box.appendChild(title);
      box.appendChild(gist);
      wrap.appendChild(ring);
      wrap.appendChild(leader);
      wrap.appendChild(box);
      return wrap;
    }

    function layoutCallouts() {
      const callouts = Array.from(calloutsEl.querySelectorAll('.spot-callout'));
      if (!callouts.length) return;

      const stageRect = stage.getBoundingClientRect();
      const colRect = demoCol.getBoundingClientRect();
      if (!stageRect.width || !colRect.width) return;

      const ringR = 12;
      const horizLeader = 24;
      const vertLeader = 16;
      const edgePad = 6;

      // 计算可用水平边界（相对于 stage 左边缘）
      const minX = colRect.left - stageRect.left + edgePad;
      const maxX = colRect.right - stageRect.left - edgePad;

      const items = callouts.map((el) => {
        const hs = SPOT_DATA.hotspots.find((h) => h.id === el.dataset.id);
        const box = el.querySelector('.spot-box');
        const boxW = box.offsetWidth || (window.innerWidth <= 640 ? 160 : 200);
        const cx = hs.x * stageRect.width;
        const cy = hs.y * stageRect.height;
        const side = hs.x < 0.5 ? 'left' : 'right';

        let mode = side;
        if (side === 'left') {
          const leftEdge = cx - ringR - horizLeader - boxW;
          if (leftEdge < minX) mode = 'below';
        } else {
          const rightEdge = cx + ringR + horizLeader + boxW;
          if (rightEdge > maxX) mode = 'below';
        }
        return { el, hs, cx, cy, boxW, mode, boxLeft: 0, leaderLen: vertLeader };
      });

      // 处理所有转为 below 的标签，避免横向溢出或互相遮挡
      const belowItems = items.filter((it) => it.mode === 'below').sort((a, b) => a.cx - b.cx);
      belowItems.forEach((it) => {
        const ideal = it.cx - it.boxW / 2;
        it.boxLeft = Math.max(minX, Math.min(maxX - it.boxW, ideal));
      });

      if (belowItems.length === 2) {
        const [a, b] = belowItems;
        const gap = 8;
        if (a.boxLeft + a.boxW + gap > b.boxLeft) {
          const availW = maxX - minX;
          if (availW >= a.boxW + b.boxW + gap) {
            const center = (minX + maxX) / 2;
            const totalW = a.boxW + b.boxW + gap;
            a.boxLeft = center - totalW / 2;
            b.boxLeft = a.boxLeft + a.boxW + gap;
          } else {
            // 极窄视口回退：第二个盒子纵向避让第一个盒子
            const boxA = a.el.querySelector('.spot-box');
            const boxAH = boxA.offsetHeight || 96;
            const bTopOffset = (a.cy + ringR + vertLeader + boxAH + 8) - (b.cy + ringR);
            b.leaderLen = Math.max(vertLeader, Math.round(bTopOffset));
          }
        }
      }

      // 应用几何样式
      items.forEach((it) => {
        const ring = it.el.querySelector('.spot-ring');
        const leader = it.el.querySelector('.spot-leader');
        const box = it.el.querySelector('.spot-box');

        ring.style.left = `${it.cx}px`;
        ring.style.top = `${it.cy}px`;

        if (it.mode === 'left') {
          leader.style.left = `${it.cx - ringR - horizLeader}px`;
          leader.style.top = `${it.cy}px`;
          leader.style.width = `${horizLeader}px`;
          leader.style.height = '1px';
          leader.style.transform = 'translateY(-0.5px)';

          box.style.left = `${it.cx - ringR - horizLeader - it.boxW}px`;
          box.style.top = `${it.cy}px`;
          box.style.transform = 'translateY(-50%)';
        } else if (it.mode === 'right') {
          leader.style.left = `${it.cx + ringR}px`;
          leader.style.top = `${it.cy}px`;
          leader.style.width = `${horizLeader}px`;
          leader.style.height = '1px';
          leader.style.transform = 'translateY(-0.5px)';

          box.style.left = `${it.cx + ringR + horizLeader}px`;
          box.style.top = `${it.cy}px`;
          box.style.transform = 'translateY(-50%)';
        } else {
          leader.style.left = `${it.cx}px`;
          leader.style.top = `${it.cy + ringR}px`;
          leader.style.width = '1px';
          leader.style.height = `${it.leaderLen}px`;
          leader.style.transform = 'translateX(-0.5px)';

          box.style.left = `${it.boxLeft}px`;
          box.style.top = `${it.cy + ringR + it.leaderLen}px`;
          box.style.transform = 'none';
        }
      });
    }

    function markFound(id) {
      if (foundIds.has(id)) return;
      const hs = SPOT_DATA.hotspots.find((h) => h.id === id);
      if (!hs) return;

      clearMiss();
      foundIds.add(id);
      calloutsEl.appendChild(createCalloutElement(hs));
      updateCounter();
      layoutCallouts();

      if (foundIds.size >= SPOT_DATA.hotspots.length) {
        solvedEl.hidden = false;
      }
    }

    function resetSpot() {
      clearMiss();
      foundIds.clear();
      calloutsEl.innerHTML = '';
      solvedEl.hidden = true;
      updateCounter();
    }

    stage.addEventListener('click', (e) => {
      if (e.target.closest('.spot-hotspot')) return;
      showMiss();
    });

    resetBtn.addEventListener('click', resetSpot);

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => layoutCallouts());
      ro.observe(demoCol);
      ro.observe(stage);
    } else {
      window.addEventListener('resize', layoutCallouts);
    }

    if (isSolvedMode) {
      SPOT_DATA.hotspots.forEach((hs) => markFound(hs.id));
    }
  }

  // 3. S3 响片时机演示
  function initMarkDemo() {
    const section = document.getElementById('mark-demo');
    const video = document.getElementById('mark-video');
    const playedEl = document.getElementById('mark-played');
    const cueEl = document.getElementById('mark-cue');
    const pressEl = document.getElementById('mark-press');
    const startBtn = document.getElementById('mark-start');
    const clickBtn = document.getElementById('mark-click');
    const resultEl = document.getElementById('mark-result');
    const msgEl = document.getElementById('mark-result-msg');
    const detailEl = document.getElementById('mark-result-detail');
    const retryBtn = document.getElementById('mark-retry');
    if (!section || !video || !startBtn || !clickBtn) return;

    const totalSec = MARK_DATA.seconds;
    const cueSec = MARK_DATA.cue;
    cueEl.style.left = `${(cueSec / totalSec) * 100}%`;

    let state = 'idle'; // idle | playing | done
    let rafId = null;
    let audioCtx = null;

    function ensureAudio() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
        return audioCtx;
      } catch (_) {
        return null;
      }
    }

    function playClickerSound() {
      const ctx = ensureAudio();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        // 两个 4ms 方波脉冲，间隔 9ms，频率 2400Hz，增益 0.22
        [0, 0.013].forEach((offset) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(2400, now + offset);
          gain.gain.setValueAtTime(0.22, now + offset);
          gain.gain.setValueAtTime(0, now + offset + 0.004);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + offset);
          osc.stop(now + offset + 0.0045);
        });
      } catch (_) {
        // 忽略音频环境受限错误
      }
    }

    function setProgress(sec) {
      const pct = Math.max(0, Math.min(100, (sec / totalSec) * 100));
      playedEl.style.width = `${pct}%`;
    }

    function showPressMarker(sec) {
      const pct = Math.max(0, Math.min(100, (sec / totalSec) * 100));
      pressEl.style.left = `${pct}%`;
      pressEl.classList.toggle('is-edge-left', pct < 8);
      pressEl.classList.toggle('is-edge-right', pct > 92);
      pressEl.hidden = false;
    }

    function stopRaf() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function tick() {
      if (state !== 'playing') return;
      setProgress(video.currentTime);
      rafId = requestAnimationFrame(tick);
    }

    function evaluateDiff(d) {
      const x = Math.abs(d).toFixed(2);
      const w = MARK_DATA.windows;
      const fb = MARK_DATA.feedback;
      if (d < w.early_before) {
        return { msg: fb.early, detail: `早了 ${x} 秒` };
      }
      if (d <= w.on_until) {
        return { msg: fb.on_time, detail: `正好 · 只差 ${x} 秒` };
      }
      if (d <= w.late_until) {
        return { msg: fb.a_bit_late, detail: `晚了 ${x} 秒` };
      }
      return { msg: fb.too_late, detail: `晚了 ${x} 秒` };
    }

    function showResult(msg, detail) {
      msgEl.textContent = msg;
      if (detail) {
        detailEl.textContent = detail;
        detailEl.hidden = false;
      } else {
        detailEl.textContent = '';
        detailEl.hidden = true;
      }
      resultEl.hidden = false;
    }

    function startRound() {
      ensureAudio();
      stopRaf();
      state = 'playing';
      pressEl.hidden = true;
      resultEl.hidden = true;
      startBtn.hidden = true;
      clickBtn.hidden = false;
      clickBtn.disabled = false;
      setProgress(0);

      try {
        video.currentTime = 0;
      } catch (_) {}
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
      clickBtn.focus({ preventScroll: true });
      rafId = requestAnimationFrame(tick);
    }

    function handleClickMark() {
      if (state !== 'playing') return;
      state = 'done';
      stopRaf();
      playClickerSound();

      // 80ms 按压反馈
      clickBtn.classList.add('is-pressed');
      setTimeout(() => clickBtn.classList.remove('is-pressed'), 80);

      const t = video.currentTime;
      video.pause();
      clickBtn.disabled = true;
      setProgress(t);
      showPressMarker(t);

      const { msg, detail } = evaluateDiff(t - cueSec);
      showResult(msg, detail);
    }

    video.addEventListener('timeupdate', () => {
      if (state === 'playing') setProgress(video.currentTime);
    });

    video.addEventListener('ended', () => {
      if (state !== 'playing') return;
      state = 'done';
      stopRaf();
      setProgress(totalSec);
      clickBtn.disabled = true;
      showResult(MARK_DATA.feedback.missed, '');
    });

    startBtn.addEventListener('click', startRound);
    clickBtn.addEventListener('click', handleClickMark);
    retryBtn.addEventListener('click', startRound);

    // 空格键在播放中等同按「咔」（焦点在 S3 区域内时）
    section.addEventListener('keydown', (e) => {
      if ((e.code === 'Space' || e.key === ' ') && state === 'playing') {
        e.preventDefault();
        handleClickMark();
      }
    });

    // ?state=solved 截图钩子：停在 3.79 秒帧，显示「正好 · 只差 0.21 秒」
    if (isSolvedMode) {
      state = 'done';
      const solvedTime = 3.79;
      const solvedDiff = 0.21;
      startBtn.hidden = true;
      clickBtn.hidden = false;
      clickBtn.disabled = true;
      setProgress(solvedTime);
      showPressMarker(solvedTime);
      const { msg, detail } = evaluateDiff(solvedDiff);
      showResult(msg, detail);

      video.preload = 'auto';
      const seekToSolved = () => {
        try {
          video.pause();
          video.currentTime = solvedTime;
        } catch (_) {}
      };
      if (video.readyState >= 1) {
        seekToSolved();
      } else {
        video.addEventListener('loadedmetadata', seekToSolved, { once: true });
        video.load();
      }
    }
  }

  // 4. S4 22 章目录渲染
  function initCatalog() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;

    const frag = document.createDocumentFragment();
    CHAPTERS.forEach((ch) => {
      const card = document.createElement('article');
      card.className = 'chapter-card';

      const head = document.createElement('div');
      head.className = 'chapter-head';

      const top = document.createElement('div');
      top.className = 'chapter-top';

      const no = document.createElement('span');
      no.className = 'chapter-no';
      no.textContent = String(ch.no).padStart(2, '0');
      top.appendChild(no);

      if (ch.free_all) {
        const free = document.createElement('span');
        free.className = 'chapter-free';
        free.textContent = '免费';
        top.appendChild(free);
      }

      const title = document.createElement('h3');
      title.className = 'chapter-title';
      title.textContent = ch.title;

      const sub = document.createElement('p');
      sub.className = 'chapter-sub';
      sub.textContent = ch.subtitle;

      const stats = document.createElement('p');
      stats.className = 'chapter-stats';
      stats.textContent = `${ch.lessons} 课 · ${ch.questions} 题`;

      head.appendChild(top);
      head.appendChild(title);
      head.appendChild(sub);
      head.appendChild(stats);

      const preview = document.createElement('div');
      preview.className = 'chapter-preview';

      const img = document.createElement('img');
      img.src = `../assets/home/art/${ch.cover}`;
      img.width = 400;
      img.height = 400;
      img.loading = 'lazy';
      img.alt = '';
      preview.appendChild(img);

      card.appendChild(head);
      card.appendChild(preview);
      frag.appendChild(card);
    });

    grid.appendChild(frag);
  }

  initBlueprint();
  initSpotDemo();
  initMarkDemo();
  initCatalog();
})();
