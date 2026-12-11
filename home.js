(() => {
  'use strict';

  // 共享几何与计时参数（中英文共用）
  const SPOT_GEOMETRY = [
    { id: 'whaleeye', x: 0.605, y: 0.184, r: 0.07 },
    { id: 'earsback', x: 0.42, y: 0.18, r: 0.08 }
  ];

  const MARK_CONFIG = {
    seconds: 5.04,
    cue: 3.583,
    windows: { early_before: -0.12, on_until: 0.35, late_until: 0.8 }
  };

  // 按语言分组的文案与数据（来自 /tmp/site-ref/kit/data/*.json 与正式版规格）
  const LOCALES = {
    'zh-Hans': {
      assetBase: '../assets/home',
      phoneTabs: [
        {
          points: [
            { no: 1, y: 0.43, side: 'L', text: '一课 · 3–5 分钟' },
            { no: 2, y: 0.525, side: 'R', text: '带狗实练 · 2 分钟' },
            { no: 3, y: 0.615, side: 'L', text: '快速复习 · 2 分钟' },
            { no: 4, y: 0.705, side: 'R', text: '连胜很宽松：做一样就算' }
          ]
        },
        {
          points: [
            { no: 1, y: 0.52, side: 'L', text: '看视频，点出每个信号' },
            { no: 2, y: 0.745, side: 'R', text: '看到一个就点一下' }
          ]
        },
        {
          points: [
            { no: 1, y: 0.26, side: 'R', text: '每个技能 4 级' },
            { no: 2, y: 0.31, side: 'L', text: '分步卡片，照着做' },
            { no: 3, y: 0.92, side: 'R', text: '内置响片：声音加震动' }
          ]
        },
        {
          points: [
            { no: 1, y: 0.38, side: 'R', text: '第 8 章 · 入门免费' },
            { no: 2, y: 0.56, side: 'L', text: '依据《动物防疫法》和各地养犬条例' },
            { no: 3, y: 0.66, side: 'R', text: '牵绳、被咬、出行、走失' }
          ]
        }
      ],
      spot: {
        miss: '这里看起来还好，再找找。',
        formatCounter: (found, total) => `找到 ${found} / ${total}`,
        signals: {
          whaleeye: {
            ariaLabel: '露眼白',
            name: '露眼白（鲸鱼眼）',
            gist: '头不动、眼睛斜着看，露出一弯眼白：很不舒服，在防备。'
          },
          earsback: {
            ariaLabel: '耳朵往后贴',
            name: '耳朵往后贴',
            gist: '耳朵往后压平，常是害怕或紧张；要和身体其他地方一起看。'
          }
        }
      },
      mark: {
        feedback: {
          early: '早了。它还在尿，先让它尿完。',
          on_time: '正好！它刚尿完，还在原地。',
          a_bit_late: '晚了一点。它已经站好、抬头看你了。',
          too_late: '太晚了。它已经转身要走，奖励就落到了走开上。',
          missed: '没按到。再来一次？'
        },
        detail: {
          early: (x) => `早了 ${x} 秒`,
          on_time: (x) => `正好 · 只差 ${x} 秒`,
          a_bit_late: (x) => `晚了 ${x} 秒`,
          too_late: (x) => `晚了 ${x} 秒`
        }
      },
      catalog: {
        freeLabel: '免费',
        formatStats: (lessons, questions) => `${lessons} 课 · ${questions} 题`,
        chapters: [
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
        ]
      }
    },
    en: {
      assetBase: 'assets/home',
      phoneTabs: [
        {
          points: [
            { no: 1, y: 0.43, side: 'L', text: 'A lesson · 3–5 min', nowrap: ['3–5 min'] },
            { no: 2, y: 0.525, side: 'R', text: 'Practice with your dog · 2 min', nowrap: ['2 min'] },
            { no: 3, y: 0.615, side: 'L', text: 'Quick review · 2 min', nowrap: ['2 min'] },
            { no: 4, y: 0.705, side: 'R', text: 'Easy streaks: any one counts' }
          ]
        },
        {
          points: [
            { no: 1, y: 0.52, side: 'L', text: 'Watch, tap every signal' },
            { no: 2, y: 0.76, side: 'R', text: 'Tap each time you see one' }
          ]
        },
        {
          points: [
            { no: 1, y: 0.30, side: 'R', text: 'Every skill has 4 levels', nowrap: ['4 levels'] },
            { no: 2, y: 0.37, side: 'L', text: 'Step\u2011by\u2011step cards' },
            { no: 3, y: 0.92, side: 'R', text: 'Built-in clicker: sound + haptics' }
          ]
        },
        {
          points: [
            { no: 1, y: 0.205, side: 'R', text: 'The 7 basics units are free' },
            { no: 2, y: 0.32, side: 'R', text: 'Picks up where you left off' },
            { no: 3, y: 0.46, side: 'L', text: 'Lessons and questions per unit' }
          ]
        }
      ],
      spot: {
        miss: 'That part looks fine. Keep looking.',
        formatCounter: (found, total) => `Found ${found} / ${total}`,
        signals: {
          whaleeye: {
            ariaLabel: 'Whale eye',
            name: 'Whale eye',
            gist: 'Head still, eyes turned so a crescent of white shows: very uncomfortable, on guard.'
          },
          earsback: {
            ariaLabel: 'Ears pinned back',
            name: 'Ears pinned back',
            gist: 'Ears pressed back flat often mean fear or worry; read them with the rest of the body.'
          }
        }
      },
      mark: {
        feedback: {
          early: 'Early. It was still going. Let it finish first.',
          on_time: 'Right on time! It had just finished, still on the spot.',
          a_bit_late: 'A bit late. It was already standing, looking up at you.',
          too_late: 'Too late. It was turning to walk off, so the treat would go to leaving.',
          missed: 'Missed it. Try again?'
        },
        detail: {
          early: (x) => `${x} s early`,
          on_time: (x) => `On time · just ${x} s off`,
          a_bit_late: (x) => `${x} s late`,
          too_late: (x) => `${x} s late`
        }
      },
      catalog: {
        freeLabel: 'Free',
        formatStats: (lessons, questions) => `${lessons} lessons · ${questions} questions`,
        chapters: [
          { no: 1, id: 'u1', title: 'First Week Home', subtitle: 'Puppy or rescue: potty, chewing, a calm start', lessons: 5, questions: 41, free_all: true, cover: 'cover_u1.webp' },
          { no: 2, id: 'u2', title: 'Training 101', subtitle: 'Markers, timing, rewards, lures to signals', lessons: 5, questions: 42, free_all: true, cover: 'cover_u2.webp' },
          { no: 3, id: 'u21', title: 'Common Owner Mistakes', subtitle: 'Cues, accidental rewards, mixed rules, myths', lessons: 5, questions: 33, free_all: true, cover: 'cover_u21.webp' },
          { no: 4, id: 'u3', title: 'Read Your Dog', subtitle: 'Body language, stress signals, consent', lessons: 5, questions: 40, free_all: true, cover: 'cover_u3.webp' },
          { no: 5, id: 'u9', title: 'Socialization & Growing Up', subtitle: 'The window, safe outings, dog play, the teen phase', lessons: 5, questions: 42, free_all: true, cover: 'cover_u9.webp' },
          { no: 6, id: 'u10', title: 'Cooperative Care', subtitle: 'Start button, brushing, nails, teeth, ears, baths', lessons: 6, questions: 52, free_all: true, cover: 'cover_u10.webp' },
          { no: 7, id: 'u8', title: 'Health & Safety', subtitle: 'Heat, poisons, vaccines, first aid, daily checks', lessons: 9, questions: 68, free_all: true, cover: 'cover_u8.webp' },
          { no: 8, id: 'u4', title: 'Everyday Manners', subtitle: 'Sit, down, stay, leave it, drop it, wait', lessons: 4, questions: 31, free_all: false, cover: 'cover_u4.webp' },
          { no: 9, id: 'u5', title: 'Problem Behaviors', subtitle: 'Jumping, mouthing, guarding, barking', lessons: 5, questions: 43, free_all: false, cover: 'cover_u5.webp' },
          { no: 10, id: 'u6', title: 'Out & About', subtitle: 'Recall, loose leash, other dogs, car, vet', lessons: 5, questions: 37, free_all: false, cover: 'cover_u6.webp' },
          { no: 11, id: 'u7', title: 'Alone & Calm', subtitle: 'Alone time, crate, rest, scary sounds, enrichment', lessons: 4, questions: 27, free_all: false, cover: 'cover_u7.webp' },
          { no: 12, id: 'u11', title: 'Sniff & Think', subtitle: 'Sniff walks, find it, food puzzles, DIY games', lessons: 4, questions: 30, free_all: false, cover: 'cover_u11.webp' },
          { no: 13, id: 'u12', title: 'Tricks', subtitle: 'Shaping, shake, spin, targets, chains', lessons: 5, questions: 39, free_all: false, cover: 'cover_u12.webp' },
          { no: 14, id: 'u13', title: 'City Manners', subtitle: 'Elevators, the front door, transit, cafés, sidewalks', lessons: 5, questions: 41, free_all: false, cover: 'cover_u13.webp' },
          { no: 15, id: 'u14', title: 'Family & Other Pets', subtitle: 'Kids, a new baby, cats, more dogs, older relatives', lessons: 5, questions: 43, free_all: false, cover: 'cover_u14.webp' },
          { no: 16, id: 'u15', title: 'Reactive Dogs', subtitle: 'Why it happens, safe distance, LAT and U-turns, gear, getting help', lessons: 5, questions: 42, free_all: false, cover: 'cover_u15.webp' },
          { no: 17, id: 'u16', title: 'Rescue & Shy Dogs', subtitle: 'Settling in, trust, shy walks, slow progress', lessons: 5, questions: 45, free_all: false, cover: 'cover_u16.webp' },
          { no: 18, id: 'u17', title: 'Senior Dogs', subtitle: 'Aging or illness, the brain, joints and home, learning, comfort', lessons: 5, questions: 42, free_all: false, cover: 'cover_u17.webp' },
          { no: 19, id: 'u18', title: 'Seasons & Travel', subtitle: 'Fireworks, winter, rainy days, trips, boarding', lessons: 5, questions: 45, free_all: false, cover: 'cover_u18.webp' },
          { no: 20, id: 'u19', title: 'Breeds & Fitness', subtitle: 'Breed groups, flat faces, body condition, exercise, treats', lessons: 5, questions: 41, free_all: false, cover: 'cover_u19.webp' },
          { no: 21, id: 'u20', title: 'Graduation: Good Citizen', subtitle: 'A practice run at the AKC Good Citizen skills', lessons: 4, questions: 42, free_all: false, cover: 'cover_u20.webp' }
        ]
      }
    }
  };

  const docLang = (document.documentElement.lang || '').toLowerCase();
  const locale = LOCALES[docLang.startsWith('zh') ? 'zh-Hans' : 'en'];

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const params = new URLSearchParams(window.location.search);
  const isSolvedMode = params.get('state') === 'solved';
  const isMotionOff = params.get('motion') === 'off';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (isMotionOff) {
    document.documentElement.classList.add('motion-off');
  }

  // 1. S1 首屏：手机设计图（编号点、桌面标注与引线、标签切换、手机编号列表）
  function initPhoneStage() {
    const panelWrap = document.getElementById('phone-blueprint');
    const stage = document.getElementById('phone-stage');
    const phoneFrame = document.getElementById('phone-panel');
    const phoneScreen = document.getElementById('phone-screen');
    const leadersSvg = document.getElementById('phone-leaders');
    const dotsRoot = document.getElementById('phone-dots');
    const calloutsRoot = document.getElementById('phone-callouts');
    const mobileListsRoot = document.getElementById('phone-mobile-lists');
    const tablist = document.querySelector('.phone-tabs');
    if (!panelWrap || !stage || !phoneFrame || !phoneScreen || !leadersSvg || !dotsRoot || !calloutsRoot || !mobileListsRoot || !tablist) {
      return;
    }

    const phoneTabs = locale.phoneTabs;
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const screens = Array.from(phoneScreen.querySelectorAll('[data-screen]'));
    const captions = Array.from(document.querySelectorAll('#phone-caption [data-slide]'));

    const dotGroups = [];
    const leaderGroups = [];
    const calloutGroups = [];
    const mobileLists = [];

    function appendCalloutText(parent, text, nowrapPhrases) {
      if (!nowrapPhrases || !nowrapPhrases.length) {
        parent.appendChild(document.createTextNode(text));
        return;
      }
      let cursor = 0;
      while (cursor < text.length) {
        let bestIdx = -1;
        let bestPhrase = '';
        for (const phrase of nowrapPhrases) {
          const idx = text.indexOf(phrase, cursor);
          if (idx !== -1 && (bestIdx === -1 || idx < bestIdx)) {
            bestIdx = idx;
            bestPhrase = phrase;
          }
        }
        if (bestIdx === -1) {
          parent.appendChild(document.createTextNode(text.slice(cursor)));
          break;
        }
        if (bestIdx > cursor) {
          parent.appendChild(document.createTextNode(text.slice(cursor, bestIdx)));
        }
        const nw = document.createElement('span');
        nw.className = 'nw';
        nw.textContent = bestPhrase;
        parent.appendChild(nw);
        cursor = bestIdx + bestPhrase.length;
      }
    }

    // 生成四个标签页对应的编号点、引线、桌面标注和手机编号列表
    phoneTabs.forEach((tab, tabIdx) => {
      const dotGroup = document.createElement('div');
      dotGroup.className = 'phone-dot-group';
      dotGroup.dataset.slide = String(tabIdx);

      const leaderGroup = document.createElementNS(SVG_NS, 'g');
      leaderGroup.setAttribute('class', 'phone-leader-group');
      leaderGroup.dataset.slide = String(tabIdx);

      const calloutGroup = document.createElement('div');
      calloutGroup.className = 'phone-callout-group';
      calloutGroup.dataset.slide = String(tabIdx);

      const mobileList = document.createElement('ol');
      mobileList.className = 'num-list phone-mobile-list';
      mobileList.dataset.slide = String(tabIdx);

      tab.points.forEach((pt, ptIdx) => {
        // 屏幕编号点
        const dot = document.createElement('span');
        dot.className = 'num-dot phone-dot';
        dot.dataset.ptIdx = String(ptIdx);
        dot.textContent = String(pt.no);
        dotGroup.appendChild(dot);

        // SVG 引线
        const path = document.createElementNS(SVG_NS, 'path');
        path.setAttribute('class', 'phone-leader-path');
        path.dataset.ptIdx = String(ptIdx);
        leaderGroup.appendChild(path);

        // 桌面侧边标注
        const callout = document.createElement('div');
        callout.className = `phone-callout phone-callout--${pt.side}`;
        callout.dataset.ptIdx = String(ptIdx);

        const numSpan = document.createElement('span');
        numSpan.className = 'phone-callout-num';
        numSpan.textContent = String(pt.no);
        callout.appendChild(numSpan);
        appendCalloutText(callout, ` ${pt.text}`, pt.nowrap);
        calloutGroup.appendChild(callout);

        // 手机编号列表项
        const li = document.createElement('li');
        li.className = 'num-list-item';

        const liDot = document.createElement('span');
        liDot.className = 'num-dot';
        liDot.setAttribute('aria-hidden', 'true');
        liDot.textContent = String(pt.no);

        const liText = document.createElement('span');
        liText.className = 'num-list-text';
        liText.textContent = pt.text;

        li.appendChild(liDot);
        li.appendChild(liText);
        mobileList.appendChild(li);
      });

      dotsRoot.appendChild(dotGroup);
      leadersSvg.appendChild(leaderGroup);
      calloutsRoot.appendChild(calloutGroup);
      mobileListsRoot.appendChild(mobileList);

      dotGroups.push(dotGroup);
      leaderGroups.push(leaderGroup);
      calloutGroups.push(calloutGroup);
      mobileLists.push(mobileList);
    });

    function layoutPhoneAnnotations() {
      const stageRect = stage.getBoundingClientRect();
      const frameRect = phoneFrame.getBoundingClientRect();
      const screenRect = phoneScreen.getBoundingClientRect();
      if (!stageRect.width || !stageRect.height || !screenRect.width || !screenRect.height) return;

      const stageW = stageRect.width;
      const stageH = stageRect.height;
      const phoneLeft = frameRect.left - stageRect.left;
      const phoneRight = frameRect.right - stageRect.left;
      const screenLeft = screenRect.left - stageRect.left;
      const screenTop = screenRect.top - stageRect.top;
      const screenW = screenRect.width;
      const screenH = screenRect.height;

      leadersSvg.setAttribute('viewBox', `0 0 ${stageW} ${stageH}`);
      leadersSvg.setAttribute('width', String(stageW));
      leadersSvg.setAttribute('height', String(stageH));

      const minVertGap = 44;
      const labelEdgeGap = 16;
      const leaderTextGap = 4;
      // 编号点直径 18px + 2px 白环，外侧边缘距圆心 11px；引线接到外侧边缘（不进入屏幕）
      const dotOuterRadius = 11;

      phoneTabs.forEach((tab, tabIdx) => {
        const dotEls = dotGroups[tabIdx].querySelectorAll('.phone-dot');
        const pathEls = leaderGroups[tabIdx].querySelectorAll('.phone-leader-path');
        const calloutEls = calloutGroups[tabIdx].querySelectorAll('.phone-callout');

        const items = tab.points.map((pt, ptIdx) => ({
          pt,
          ptIdx,
          dotX: pt.side === 'L' ? screenLeft : screenLeft + screenW,
          dotY: screenTop + pt.y * screenH,
          labelY: 0
        }));

        // 同一侧垂直中心相距不足 44px 时，后一条下移到相距 44px
        ['L', 'R'].forEach((side) => {
          const sideItems = items
            .filter((it) => it.pt.side === side)
            .sort((a, b) => a.dotY - b.dotY || a.ptIdx - b.ptIdx);

          let prevY = -Infinity;
          sideItems.forEach((it) => {
            it.labelY = prevY === -Infinity ? it.dotY : Math.max(it.dotY, prevY + minVertGap);
            prevY = it.labelY;
          });
        });

        items.forEach((it) => {
          const dot = dotEls[it.ptIdx];
          const path = pathEls[it.ptIdx];
          const callout = calloutEls[it.ptIdx];

          dot.style.left = `${it.dotX}px`;
          dot.style.top = `${it.dotY}px`;

          callout.style.top = `${it.labelY}px`;
          if (it.pt.side === 'L') {
            callout.style.right = `${stageW - (phoneLeft - labelEdgeGap)}px`;
            callout.style.left = '';
          } else {
            callout.style.left = `${phoneRight + labelEdgeGap}px`;
            callout.style.right = '';
          }

          const isLeft = it.pt.side === 'L';
          const startX = isLeft
            ? phoneLeft - labelEdgeGap + leaderTextGap
            : phoneRight + labelEdgeGap - leaderTextGap;
          const endX = isLeft
            ? it.dotX - dotOuterRadius
            : it.dotX + dotOuterRadius;

          let d = '';
          if (Math.abs(it.labelY - it.dotY) < 0.5) {
            const ySnap = Math.round(it.dotY) + 0.5;
            d = `M ${startX.toFixed(1)} ${ySnap} H ${endX.toFixed(1)}`;
          } else {
            // 避让下移时：先水平到标注与外框中点，再垂直折到编号点高度并连至编号点外侧边缘
            const bendX = isLeft
              ? Math.round(phoneLeft - labelEdgeGap / 2) + 0.5
              : Math.round(phoneRight + labelEdgeGap / 2) + 0.5;
            const lySnap = Math.round(it.labelY) + 0.5;
            const dySnap = Math.round(it.dotY) + 0.5;
            d = `M ${startX.toFixed(1)} ${lySnap} H ${bendX} V ${dySnap} H ${endX.toFixed(1)}`;
          }
          path.setAttribute('d', d);
        });
      });
    }

    function ensureTabVisible(tabBtn) {
      if (!tabBtn || tablist.scrollWidth <= tablist.clientWidth) return;
      const listLeft = tablist.scrollLeft;
      const listRight = listLeft + tablist.clientWidth;
      const btnLeft = tabBtn.offsetLeft;
      const btnRight = btnLeft + tabBtn.offsetWidth;
      if (btnLeft < listLeft + 3) {
        tablist.scrollLeft = Math.max(0, btnLeft - 3);
      } else if (btnRight > listRight - 3) {
        tablist.scrollLeft = btnRight - tablist.clientWidth + 3;
      }
    }

    let activeIndex = 0;

    function selectTab(index, moveFocus, instant) {
      const next = ((index % tabs.length) + tabs.length) % tabs.length;
      activeIndex = next;

      if (instant) {
        panelWrap.classList.add('no-transition');
      }

      tabs.forEach((btn, i) => {
        const selected = i === next;
        btn.setAttribute('aria-selected', selected ? 'true' : 'false');
        btn.setAttribute('tabindex', selected ? '0' : '-1');
      });

      if (tabs[next]) {
        phoneFrame.setAttribute('aria-labelledby', tabs[next].id);
        ensureTabVisible(tabs[next]);
      }

      screens.forEach((img, i) => {
        img.classList.toggle('is-active', i === next);
      });

      [dotGroups, leaderGroups, calloutGroups, captions].forEach((group) => {
        group.forEach((el, i) => {
          const active = i === next;
          el.classList.toggle('is-active', active);
          if (group === calloutGroups || group === captions) {
            if (active) {
              el.removeAttribute('aria-hidden');
            } else {
              el.setAttribute('aria-hidden', 'true');
            }
          }
        });
      });

      mobileLists.forEach((list, i) => {
        const active = i === next;
        list.hidden = !active;
        list.classList.remove('is-entering');
        if (active && !instant && !isMotionOff && !prefersReduced) {
          void list.offsetWidth;
          list.classList.add('is-entering');
        }
      });

      if (instant) {
        void panelWrap.offsetWidth;
        panelWrap.classList.remove('no-transition');
      }

      if (moveFocus && tabs[next]) {
        tabs[next].focus();
      }
    }

    tabs.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        selectTab(idx, false, false);
      });
    });

    tablist.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        selectTab(activeIndex + 1, true, false);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectTab(activeIndex - 1, true, false);
      } else if (e.key === 'Home') {
        e.preventDefault();
        selectTab(0, true, false);
      } else if (e.key === 'End') {
        e.preventDefault();
        selectTab(tabs.length - 1, true, false);
      }
    });

    const tabParam = params.get('tab');
    const initialTab = tabParam !== null && /^[0-3]$/.test(tabParam) ? parseInt(tabParam, 10) : 0;
    selectTab(initialTab, false, true);
    layoutPhoneAnnotations();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => layoutPhoneAnnotations());
      ro.observe(stage);
      ro.observe(phoneFrame);
    } else {
      window.addEventListener('resize', layoutPhoneAnnotations);
    }
  }

  // 2. S1.5 蓝图入场动画（滚进视口时触发，IntersectionObserver 阈值 0.3）
  function initBlueprint() {
    const section = document.getElementById('method');
    const svg = section && section.querySelector('.blueprint');
    const contour = svg && svg.querySelector('.bp-contour');
    const annotations = svg && svg.querySelector('.bp-annotations');
    if (!section || !svg || !contour) return;
    if (isMotionOff || prefersReduced) return;

    function computeStrokeLength() {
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
      return len;
    }

    let played = false;
    function playBlueprint() {
      if (played) return;
      played = true;

      const len = computeStrokeLength();
      contour.style.setProperty('--bp-len', String(len));
      svg.classList.remove('bp-pending');
      svg.classList.add('bp-animate');

      const finishTarget = annotations || contour;
      finishTarget.addEventListener('animationend', () => {
        svg.classList.remove('bp-animate');
        contour.style.removeProperty('--bp-len');
      }, { once: true });
    }

    contour.style.setProperty('--bp-len', String(computeStrokeLength()));
    svg.classList.add('bp-pending');

    if (typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            io.unobserve(section);
            playBlueprint();
            break;
          }
        }
      }, { threshold: 0.3 });
      io.observe(section);
    } else {
      playBlueprint();
    }
  }

  // 3. S2 找信号演示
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

    const spotLocale = locale.spot;
    const hotspots = SPOT_GEOMETRY.map((geo) => ({
      ...geo,
      ...spotLocale.signals[geo.id]
    }));

    const foundIds = new Set();
    let missTimer = null;

    // 渲染热区透明按钮
    hotspots.forEach((hs) => {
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
      if (foundIds.size >= hotspots.length) return;
      clearMiss();
      missEl.textContent = spotLocale.miss;
      missEl.hidden = false;
      missTimer = setTimeout(() => {
        missEl.hidden = true;
        missEl.textContent = '';
        missTimer = null;
      }, 1500);
    }

    function updateCounter() {
      counterEl.textContent = spotLocale.formatCounter(foundIds.size, hotspots.length);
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
        const hs = hotspots.find((h) => h.id === el.dataset.id);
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
      const hs = hotspots.find((h) => h.id === id);
      if (!hs) return;

      clearMiss();
      foundIds.add(id);
      calloutsEl.appendChild(createCalloutElement(hs));
      updateCounter();
      layoutCallouts();

      if (foundIds.size >= hotspots.length) {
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
      hotspots.forEach((hs) => markFound(hs.id));
    }
  }

  // 4. S3 响片时机演示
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

    const markLocale = locale.mark;
    const totalSec = MARK_CONFIG.seconds;
    const cueSec = MARK_CONFIG.cue;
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
      const w = MARK_CONFIG.windows;
      const fb = markLocale.feedback;
      const dt = markLocale.detail;
      if (d < w.early_before) {
        return { msg: fb.early, detail: dt.early(x) };
      }
      if (d <= w.on_until) {
        return { msg: fb.on_time, detail: dt.on_time(x) };
      }
      if (d <= w.late_until) {
        return { msg: fb.a_bit_late, detail: dt.a_bit_late(x) };
      }
      return { msg: fb.too_late, detail: dt.too_late(x) };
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
      showResult(markLocale.feedback.missed, '');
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

    // ?state=solved 截图钩子：停在 3.79 秒帧，显示「正好」结果（d = +0.21）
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

  // 5. S4 课程目录渲染
  function initCatalog() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;

    const { freeLabel, formatStats, chapters } = locale.catalog;
    const frag = document.createDocumentFragment();
    chapters.forEach((ch) => {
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
        free.textContent = freeLabel;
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
      stats.textContent = formatStats(ch.lessons, ch.questions);

      head.appendChild(top);
      head.appendChild(title);
      head.appendChild(sub);
      head.appendChild(stats);

      const preview = document.createElement('div');
      preview.className = 'chapter-preview';

      const img = document.createElement('img');
      img.src = `${locale.assetBase}/art/${ch.cover}`;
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

  initPhoneStage();
  initBlueprint();
  initSpotDemo();
  initMarkDemo();
  initCatalog();
})();
