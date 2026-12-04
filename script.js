(function () {
      'use strict';

      const TRANSLATIONS = {
        uz: {
          pageTitle: 'Nodirbek va Nulifarxon — Töyga Taklifnoma · 12-dekabr, 2026',
          envelopeBtn: 'Konvert',
          envTitle: 'TÖYGA TAKLIFNOMA',
          coupleNames: 'Nodirbek va Nulifarxon',
          noteShortText: 'Nikoh töyimiz quvonçini biz bilan baham körişga çin qalbdan taklif etamiz',
          envHint: 'Oçiş uçun muhrni bosing',
          heroEyebrow: 'QUVONÇ BILAN XABAR BERAMIZ',
          heroDate: 'Şanba, 12-dekabr, 2026',
          heroSub: 'BOŞLANIŞI 18:00 DA · IMPERIAL HALL · NAVOIY',
          scrollCue: 'Pastga aylantiring',
          letterGreeting: 'AZIZ QARINDOŞLAR VA YAQINLAR',
          letterHeading: 'Sizni nikoh töyimiz tantanasiga taklif etişdan xursandmiz',
          letterBody: 'Ikki taqdir birlaşadigan uşbu yoruğ kunda eng aziz insonlarimizni yonimizda körişni çin dildan istaymiz. Taşrifingiz bilan bizni şaraflab, uşbu oqşom quvonçini biz bilan baham körsangiz, çeksiz minnatdor bölamiz.',
          countdownTitle: 'TANTANAGAÇA QOLDI',
          countdownHeading: 'Orqaga sanaş',
          unitDays: 'Kun',
          unitHours: 'Soat',
          unitMins: 'Daqiqa',
          unitSecs: 'Soniya',
          countdownCaption: 'Siz bilan uçraşişni intizorlik bilan kutamiz',
          countdownArrived: 'Uşbu yoruğ kun yetib keldi!',
          calTitle: 'TANTANA SANASI',
          calMonth: 'Dekabr 2026',
          dows: ['Du', 'Se', 'Ço', 'Pa', 'Ju', 'Şa', 'Ya'],
          addCalendar: 'Taqvimga qöşiş',
          googleCal: 'Google Taqvim',
          programEyebrow: 'OQŞOM DASTURI',
          programHeading: 'Tantana tartibi',
          timeline: [
            { time: '18:00', title: 'Mehmonlarni kutib oliş', desc: 'Xuş kelibsiz furşet va jonli musiqa', icon: 'glass' },
            { time: '18:30', title: 'Kelin-kuyovning tantanali çiqişi', desc: 'Mehmonlarning yoş oila bilan ilk uçraşuvi', icon: 'rings' },
            { time: '19:00', title: 'Bayram dasturxoni', desc: 'Dasturxon, tilaklar va samimiy tabriklar', icon: 'utensils' },
            { time: '20:30', title: 'Birinçi raqs', desc: 'Kelin-kuyovning raqsi', icon: 'music' },
            { time: '21:30', title: 'Töy torti', desc: 'Oqşomning şirin lahzasi', icon: 'cake' },
            { time: '22:00', title: 'Raqs dasturi', desc: 'Musiqa va xursandçilik oqşom oxirigaça', icon: 'sparkles' }
          ],
          venueEyebrow: 'TÖY MANZILI',
          venueSubtitle: 'TÖYXONA · NAVOIY',
          copyAddress: 'Manzilni nusxalaş',
          footerClosing: 'Mehr va hurmat bilan,',
          shareBtn: 'Taklifnomani ulaşiş',
          toastCalendar: 'Taqvim fayli (.ics) yuklab olindi',
          toastCopiedAddr: 'Manzil nusxalandi: Imperial Hall, Navoiy',
          toastCopiedShare: 'Taklifnoma matni nusxalandi',
          shareText: 'Nodirbek va Nulifarxon — Töyga Taklifnoma · Şanba, 12-dekabr, 2026, 18:00 · Imperial Hall, Navoiy'
        },
        en: {
          pageTitle: 'Nodirbek & Nulifarxon — Wedding Invitation · December 12, 2026',
          envelopeBtn: 'Envelope',
          envTitle: 'WEDDING INVITATION',
          coupleNames: 'Nodirbek & Nulifarxon',
          noteShortText: 'We warmly invite you to share the joy of our wedding celebration',
          envHint: 'Tap the wax seal to open',
          heroEyebrow: 'WITH GREAT JOY WE ANNOUNCE',
          heroDate: 'Saturday, December 12, 2026',
          heroSub: 'STARTING AT 18:00 · IMPERIAL HALL · NAVOIY',
          scrollCue: 'Scroll to explore',
          letterGreeting: 'DEAR FAMILY AND FRIENDS',
          letterHeading: 'We have the honor of inviting you to celebrate our wedding',
          letterBody: 'On this bright day when two destinies unite into one, we wholeheartedly wish to have our dearest loved ones by our side. We would be truly honored if you grace us with your presence and share the joy of this evening.',
          countdownTitle: 'COUNTING DOWN TO THE DAY',
          countdownHeading: 'Time Remaining',
          unitDays: 'Days',
          unitHours: 'Hours',
          unitMins: 'Minutes',
          unitSecs: 'Seconds',
          countdownCaption: 'We cannot wait to celebrate with you',
          countdownArrived: 'Our joyful day has arrived!',
          calTitle: 'SAVE THE DATE',
          calMonth: 'December 2026',
          dows: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
          addCalendar: 'Add to Calendar',
          googleCal: 'Google Calendar',
          programEyebrow: 'EVENING SCHEDULE',
          programHeading: 'Order of Events',
          timeline: [
            { time: '18:00', title: 'Guest Arrival', desc: 'Welcome reception and live music', icon: 'glass' },
            { time: '18:30', title: 'Grand Entrance', desc: 'First greeting with the newlyweds', icon: 'rings' },
            { time: '19:00', title: 'Festive Dinner', desc: 'Banquet, toasts, and warm wishes', icon: 'utensils' },
            { time: '20:30', title: 'First Dance', desc: 'The newlyweds’ first dance', icon: 'music' },
            { time: '21:30', title: 'Wedding Cake', desc: 'The sweetest moment of the evening', icon: 'cake' },
            { time: '22:00', title: 'Evening Dancing', desc: 'Music and celebration late into the night', icon: 'sparkles' }
          ],
          venueEyebrow: 'VENUE',
          venueSubtitle: 'BANQUET HALL · NAVOIY',
          copyAddress: 'Copy venue',
          footerClosing: 'With love and gratitude,',
          shareBtn: 'Share Invitation',
          toastCalendar: 'Calendar file (.ics) downloaded',
          toastCopiedAddr: 'Copied: Imperial Hall, Navoiy',
          toastCopiedShare: 'Invitation text copied to clipboard',
          shareText: 'Nodirbek & Nulifarxon — Wedding Invitation · Saturday, December 12, 2026, 18:00 · Imperial Hall, Navoiy'
        },
        ru: {
          pageTitle: 'Нодирбек и Нулифархон — Приглашение на свадьбу · 12 декабря 2026',
          envelopeBtn: 'Конверт',
          envTitle: 'ПРИГЛАШЕНИЕ НА СВАДЬБУ',
          coupleNames: 'Нодирбек и Нулифархон',
          noteShortText: 'Приглашаем вас разделить с нами радость нашего бракосочетания',
          envHint: 'Нажмите на печать, чтобы открыть',
          heroEyebrow: 'С РАДОСТЬЮ СООБЩАЕМ',
          heroDate: 'Суббота, 12 декабря 2026',
          heroSub: 'НАЧАЛО В 18:00 · IMPERIAL HALL · НАВОИ',
          scrollCue: 'Листайте вниз',
          letterGreeting: 'ДОРОГИЕ РОДНЫЕ И БЛИЗКИЕ',
          letterHeading: 'Имеем честь пригласить вас на торжество, посвящённое нашему бракосочетанию',
          letterBody: 'В этот светлый день, когда две судьбы соединяются в одну, мы сердечно желаем видеть рядом самых дорогих нам людей. Будем искренне признательны, если вы почтите нас своим присутствием и разделите с нами радость этого вечера.',
          countdownTitle: 'ДО ТОРЖЕСТВА ОСТАЁТСЯ',
          countdownHeading: 'Обратный отсчёт',
          unitDays: 'Дней',
          unitHours: 'Часов',
          unitMins: 'Минут',
          unitSecs: 'Секунд',
          countdownCaption: 'С нетерпением ждём встречи с вами',
          countdownArrived: 'Этот светлый день настал!',
          calTitle: 'ДАТА ТОРЖЕСТВА',
          calMonth: 'Декабрь 2026',
          dows: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
          addCalendar: 'Добавить в календарь',
          googleCal: 'Google Календарь',
          programEyebrow: 'ПРОГРАММА ВЕЧЕРА',
          programHeading: 'Порядок торжества',
          timeline: [
            { time: '18:00', title: 'Встреча гостей', desc: 'Приветственный фуршет и живая музыка', icon: 'glass' },
            { time: '18:30', title: 'Торжественный выход молодых', desc: 'Первая встреча гостей с молодожёнами', icon: 'rings' },
            { time: '19:00', title: 'Праздничный ужин', desc: 'Застолье, тосты и тёплые поздравления', icon: 'utensils' },
            { time: '20:30', title: 'Первый танец', desc: 'Танец молодожёнов', icon: 'music' },
            { time: '21:30', title: 'Свадебный торт', desc: 'Сладкий момент вечера', icon: 'cake' },
            { time: '22:00', title: 'Танцевальная программа', desc: 'Музыка и веселье до конца вечера', icon: 'sparkles' }
          ],
          venueEyebrow: 'МЕСТО ПРОВЕДЕНИЯ',
          venueSubtitle: 'БАНКЕТНЫЙ ЗАЛ · НАВОИ',
          copyAddress: 'Скопировать адрес',
          footerClosing: 'С любовью и уважением,',
          shareBtn: 'Поделиться приглашением',
          toastCalendar: 'Файл события (.ics) сохранён',
          toastCopiedAddr: 'Адрес скопирован: Imperial Hall, Навои',
          toastCopiedShare: 'Текст приглашения скопирован',
          shareText: 'Нодирбек и Нулифархон — Приглашение на свадьбу · Суббота, 12 декабря 2026, 18:00 · Imperial Hall, Навои'
        }
      };

      let currentLang = 'uz';
      try {
        const saved = localStorage.getItem('nn_taklifnoma_lang');
        if (saved && TRANSLATIONS[saved]) currentLang = saved;
      } catch (e) {}

      const TIMELINE_ICONS = {
        glass: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h8"/><path d="M12 11v11"/><path d="m19 3-7 8-7-8Z"/></svg>',
        rings: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="13" r="5"/><circle cx="15" cy="11" r="5"/></svg>',
        utensils: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
        music: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
        cake: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M12 8v3"/><path d="M12 4c.8 1 1 2 0 3-1-1-.8-2 0-3Z"/></svg>',
        sparkles: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>'
      };

      const PETAL_COLORS = ['#ecd49a', '#d8e6de', '#f7f0df', '#8ab8a3'];
      const SPARK_COLORS = ['#c9a24b', '#f7e4b2', '#e3bd64'];

      let isEnvelopeOpen = false;
      let toastTimer = null;

      function showToast(msg) {
        const el = document.getElementById('toastBox');
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
      }

      /* ============================================================
         BACKGROUND MUSIC PLAYER (Sting — Shape Of My Heart MP3)
         ============================================================ */
      const bgMusic = document.getElementById('bgMusic');
      let musicPlaying = false;
      let fadeTimer = null;

      function updateMusicUI() {
        const fab = document.getElementById('musicFab');
        document.getElementById('musicNoteIcon').style.display = musicPlaying ? 'none' : 'block';
        document.getElementById('musicEqIcon').style.display = musicPlaying ? 'flex' : 'none';
        fab.classList.toggle('playing', musicPlaying);
      }

      let synth = null;
      function startSynth() {
        if (synth) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const a = new AC(), m = a.createGain(), d = a.createDelay(), fb = a.createGain();
        a.resume();
        m.gain.value = 0; m.gain.linearRampToValueAtTime(0.55, a.currentTime + 3);
        d.delayTime.value = 0.42; fb.gain.value = 0.4;
        d.connect(fb); fb.connect(d); m.connect(a.destination); m.connect(d); d.connect(a.destination);
        const note = (f, t, dur, v, type) => {
          const o = a.createOscillator(), g = a.createGain();
          o.type = type; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(v, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          o.connect(g); g.connect(m); o.start(t); o.stop(t + dur + 0.05);
        };
        const ch = [[65.41,261.63,329.63,392],[55,220,261.63,329.63],[43.65,174.61,220,261.63],[49,196,246.94,293.66]];
        const mel = [[659.25,0,587.33,523.25],[523.25,0,659.25,0],[698.46,659.25,0,523.25],[587.33,0,493.88,587.33]];
        const seq = [0,1,2,1,0,1,2,1];
        let n = 0, t = a.currentTime + 0.15;
        const sched = () => {
          while (t < a.currentTime + 2) {
            const c = ch[n % 4], me = mel[n % 4];
            note(c[0] * 2, t, 2.3, 0.24, 'sine');
            c.slice(1).forEach(f => note(f, t, 2.6, 0.05, 'sine'));
            seq.forEach((k, i) => note(c[1 + k] * 2, t + i * 0.3, 0.9, 0.08, 'triangle'));
            me.forEach((f, i) => { if (f) note(f, t + i * 0.6, 1.3, 0.12, 'triangle'); });
            t += 2.4; n++;
          }
        };
        sched();
        synth = { a, m, iv: setInterval(sched, 800) };
        musicPlaying = true; updateMusicUI();
      }
      function stopSynth() {
        if (!synth) return;
        const s = synth; synth = null;
        clearInterval(s.iv);
        s.m.gain.cancelScheduledValues(s.a.currentTime);
        s.m.gain.setTargetAtTime(0, s.a.currentTime, 0.25);
        setTimeout(() => s.a.close(), 1200);
      }
      function startMusic(isManualClick) {
        if (!bgMusic) return;
        clearInterval(fadeTimer);
        bgMusic.volume = 0.15;
        const playPromise = bgMusic.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise.then(() => {
            musicPlaying = true;
            updateMusicUI();
            fadeTimer = setInterval(() => {
              if (!musicPlaying || bgMusic.volume >= 0.85) {
                clearInterval(fadeTimer);
                return;
              }
              bgMusic.volume = Math.min(0.85, bgMusic.volume + 0.08);
            }, 90);
          }).catch(() => { startSynth(); });
        } else {
          musicPlaying = true;
          bgMusic.volume = 0.85;
          updateMusicUI();
        }
      }

      function stopMusic() {
        clearInterval(fadeTimer);
        if (bgMusic && !bgMusic.paused) bgMusic.pause();
        stopSynth();
        musicPlaying = false;
        updateMusicUI();
      }

      if (bgMusic) {
        bgMusic.addEventListener('play', () => {
          musicPlaying = true;
          updateMusicUI();
        });
        bgMusic.addEventListener('pause', () => {
          musicPlaying = false;
          updateMusicUI();
        });
      }

      if (bgMusic) {
        const srcs = bgMusic.querySelectorAll('source');
        if (srcs.length) srcs[srcs.length - 1].addEventListener('error', () => startSynth());
      }

      document.getElementById('musicFab').addEventListener('click', () => {
        if (musicPlaying) stopMusic();
        else startMusic(true);
      });

      /* ============================================================
         AMBIENT CANVAS ENGINE (PETALS & GOLDEN STARDUST)
         ============================================================ */
      const canvas = document.getElementById('ambientCanvas');
      const ctx = canvas.getContext('2d');
      let W = 0, H = 0;
      let particles = [];
      let rafId = null;

      const W0 = window.innerWidth;
      function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, W0 < 640 ? 1 : 1.5);
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function createParticle(randomY) {
        const isSpark = Math.random() < 0.38;
        const pool = isSpark ? SPARK_COLORS : PETAL_COLORS;
        return {
          type: isSpark ? 'spark' : 'petal',
          x: Math.random() * W,
          y: randomY ? Math.random() * H : -24 - Math.random() * 60,
          size: isSpark ? (1.8 + Math.random() * 3.4) : (6 + Math.random() * 8.5),
          speedY: isSpark ? (0.18 + Math.random() * 0.44) : (0.52 + Math.random() * 1.0),
          speedX: (Math.random() - 0.5) * 0.6,
          swayAmp: 0.4 + Math.random() * 1.05,
          swayFreq: 0.008 + Math.random() * 0.014,
          phase: Math.random() * Math.PI * 2,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.03,
          flip: Math.random() * Math.PI * 2,
          flipSpeed: 0.02 + Math.random() * 0.03,
          alpha: isSpark ? (0.3 + Math.random() * 0.5) : (0.4 + Math.random() * 0.42),
          color: pool[Math.floor(Math.random() * pool.length)]
        };
      }

      function initParticles() {
        particles = [];
        const count = W < 640 ? 16 : 28;
        for (let i = 0; i < count; i++) particles.push(createParticle(true));
      }

      function renderParticles() {
        ctx.clearRect(0, 0, W, H);
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.y += p.speedY;
          p.phase += p.swayFreq;
          p.x += p.speedX + Math.sin(p.phase) * p.swayAmp;
          p.rot += p.rotSpeed;
          p.flip += p.flipSpeed;

          if (p.y > H + 30) {
            particles[i] = createParticle(false);
            continue;
          }
          if (p.x < -30) p.x = W + 24;
          if (p.x > W + 30) p.x = -24;

          ctx.save();
          ctx.translate(p.x, p.y);
          if (p.type === 'spark') {
            const twinkle = 0.55 + 0.45 * Math.sin(p.phase * 3.4);
            ctx.globalAlpha = p.alpha * twinkle;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha *= 0.28;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 2.3, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.rotate(p.rot);
            const scaleY = 0.35 + 0.65 * Math.abs(Math.cos(p.flip));
            ctx.scale(1, scaleY);
            ctx.globalAlpha = p.alpha * (isEnvelopeOpen ? 1 : 0.45);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.moveTo(0, -p.size);
            ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.7, p.size * 0.95, p.size * 0.6, 0, p.size);
            ctx.bezierCurveTo(-p.size * 0.95, p.size * 0.6, -p.size * 0.9, -p.size * 0.7, 0, -p.size);
            ctx.fill();
          }
          ctx.restore();
        }
        rafId = document.hidden ? null : requestAnimationFrame(renderParticles);
      }
      document.addEventListener('visibilitychange', () => { if (!document.hidden && !rafId) rafId = requestAnimationFrame(renderParticles); });

      /* ============================================================
         CALENDAR & TIMELINE RENDER
         ============================================================ */
      function renderCalendar() {
        const grid = document.getElementById('calendarGrid');
        grid.innerHTML = '';
        TRANSLATIONS[currentLang].dows.forEach(d => {
          const el = document.createElement('div');
          el.className = 'cal-dow';
          el.textContent = d;
          grid.appendChild(el);
        });

        // Dec 1, 2026 is Tuesday -> 1 blank cell before
        const emptyBefore = 1;
        for (let i = 0; i < emptyBefore; i++) grid.appendChild(document.createElement('div'));

        for (let day = 1; day <= 31; day++) {
          const cell = document.createElement('div');
          const dowIndex = (emptyBefore + day - 1) % 7;
          cell.className = 'cal-day' + (dowIndex >= 5 ? ' weekend' : '');
          if (day === 12) {
            cell.classList.add('wedding-day');
            cell.innerHTML = `
              <span>12</span>
              <svg class="wedding-ring-svg" viewBox="0 0 46 46" fill="none">
                <path d="M23 4 C 35 3, 43 12, 42 23 C 41 35, 32 43, 21 42 C 9 41, 3 31, 4 21 C 5 11, 14 5, 25 6"
                      stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round"/>
              </svg>
              <svg class="wedding-heart-badge" width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            `;
          } else {
            cell.textContent = String(day);
          }
          grid.appendChild(cell);
        }
      }

      function renderTimeline() {
        document.getElementById('timelineList').innerHTML = TRANSLATIONS[currentLang].timeline.map(item => `
          <div class="timeline-item">
            <div class="timeline-dot" aria-hidden="true">${TIMELINE_ICONS[item.icon] || ''}</div>
            <div class="timeline-time">${item.time}</div>
            <div class="timeline-title">${item.title}</div>
            <div class="timeline-desc">${item.desc}</div>
          </div>
        `).join('');
      }

      /* ============================================================
         LIVE COUNTDOWN (12 Dec 2026, 18:00 UZT = UTC+5)
         ============================================================ */
      const WEDDING_TARGET = new Date('2026-12-12T18:00:00+05:00').getTime();
      const RING_CIRC = 2 * Math.PI * 36;

      function setRing(id, fraction) {
        const el = document.getElementById(id);
        if (!el) return;
        el.style.strokeDashoffset = (RING_CIRC * (1 - Math.max(0, Math.min(1, fraction)))).toFixed(2);
      }

      function updateCountdown() {
        const diff = WEDDING_TARGET - Date.now();
        if (diff <= 0) {
          ['cdDays', 'cdHours', 'cdMins', 'cdSecs'].forEach(id => {
            document.getElementById(id).textContent = '00';
          });
          document.getElementById('countdownCaption').textContent = TRANSLATIONS[currentLang].countdownArrived;
          ['ringDays', 'ringHours', 'ringMins', 'ringSecs'].forEach(id => setRing(id, 1));
          return;
        }
        const days = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        const secs = Math.floor((diff % 60000) / 1000);

        document.getElementById('cdDays').textContent = String(days).padStart(2, '0');
        document.getElementById('cdHours').textContent = String(hours).padStart(2, '0');
        document.getElementById('cdMins').textContent = String(mins).padStart(2, '0');
        document.getElementById('cdSecs').textContent = String(secs).padStart(2, '0');

        setRing('ringDays', Math.min(1, days / 30));
        setRing('ringHours', hours / 24);
        setRing('ringMins', mins / 60);
        setRing('ringSecs', secs / 60);
      }

      /* ============================================================
         CINEMATIC ENVELOPE OPENING CHOREOGRAPHY
         ============================================================ */
      const envelopeStage = document.getElementById('envelopeStage');
      const envelopeScene = document.getElementById('envelopeScene');
      const envelopeBody = document.getElementById('envelopeBody');
      const envelopeShadow = document.getElementById('envelopeShadow');
      const goldenVeil = document.getElementById('goldenVeil');
      const invitationMain = document.getElementById('invitationMain');
      const replayWrap = document.getElementById('replayWrap');

      let tiltRaf = 0, lastEv = null;
      envelopeScene.addEventListener('pointermove', (e) => {
        if (isEnvelopeOpen) return;
        lastEv = e;
        if (tiltRaf) return;
        tiltRaf = requestAnimationFrame(() => { tiltRaf = 0; if (lastEv && !isEnvelopeOpen) applyTilt(lastEv); });
      });
      function applyTilt(e) {
        const rect = envelopeScene.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        envelopeBody.style.transform = `rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 12).toFixed(2)}deg)`;
        if (envelopeShadow) {
          envelopeShadow.style.transform = `translateX(${(-x * 18).toFixed(1)}px) scaleX(${(1 - Math.abs(x) * 0.08).toFixed(3)})`;
        }
      }

      envelopeScene.addEventListener('pointerleave', () => {
        envelopeBody.style.transform = 'rotateY(0deg) rotateX(0deg)';
        if (envelopeShadow) envelopeShadow.style.transform = 'translateX(0px) scaleX(1)';
      });

      function fireGoldenConfetti() {
        if (typeof confetti !== 'function') return;
        confetti({
          particleCount: 34,
          spread: 74,
          startVelocity: 30,
          origin: { y: 0.52 },
          colors: ['#c9a24b', '#ecd49a', '#0e523c', '#fffdf8']
        });
        setTimeout(() => {
          confetti({
            particleCount: 20,
            spread: 100,
            startVelocity: 24,
            origin: { y: 0.44 },
            colors: ['#ecd49a', '#c9a24b', '#f8f5ee']
          });
        }, 420);
      }

      let openTimers = [];
      const later = (fn, ms) => openTimers.push(setTimeout(fn, ms));

      function sfxOpen() {
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          const a = new AC();
          const len = a.sampleRate * 0.5, buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
          for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
          const n = a.createBufferSource(), bp = a.createBiquadFilter(), ng = a.createGain();
          n.buffer = buf; bp.type = 'bandpass'; bp.frequency.value = 2800; ng.gain.value = 0.22;
          n.connect(bp); bp.connect(ng); ng.connect(a.destination); n.start(a.currentTime + 0.3);
          [1174.66, 1567.98, 2093].forEach((f, i) => {
            const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + 1.2 + i * 0.16;
            o.type = 'sine'; o.frequency.value = f;
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
            o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + 1.9);
          });
          setTimeout(() => a.close(), 4000);
        } catch (e) {}
      }

      function openEnvelope() {
        if (isEnvelopeOpen) return;
        isEnvelopeOpen = true;
        envelopeBody.style.transform = 'rotateY(0deg) rotateX(0deg)';
        envelopeStage.classList.add('stage-opening');
        envelopeScene.classList.add('cracking');
        sfxOpen();
        startMusic();
        later(() => { envelopeScene.classList.add('opening'); fireGoldenConfetti(); }, 450);
        later(() => {
          envelopeScene.classList.add('presenting');
          if (typeof confetti === 'function') confetti({ particleCount: 26, spread: 360, startVelocity: 16, gravity: 0.35, ticks: 220, scalar: 1.15, shapes: ['star'], colors: ['#c9a24b', '#ecd49a', '#fff4cf'], origin: { x: 0.5, y: 0.45 } });
        }, 2000);
        later(() => goldenVeil.classList.add('active'), 4300);
        later(() => {
          envelopeStage.classList.add('hidden-stage');
          invitationMain.classList.add('visible');
          replayWrap.classList.add('visible');
          window.scrollTo({ top: 0, behavior: 'instant' });
          requestAnimationFrame(() => {
            invitationMain.classList.add('revealed');
            goldenVeil.classList.remove('active');
            observeReveals();
          });
        }, 4850);
      }

      function closeEnvelope() {
        openTimers.forEach(clearTimeout); openTimers = [];
        isEnvelopeOpen = false;
        invitationMain.classList.remove('revealed');
        replayWrap.classList.remove('visible');
        envelopeStage.classList.remove('stage-opening');
        envelopeScene.classList.remove('opening', 'cracking', 'presenting');
        envelopeStage.classList.remove('hidden-stage');
        setTimeout(() => {
          if (!isEnvelopeOpen) invitationMain.classList.remove('visible');
        }, 450);
      }

      document.getElementById('waxSealBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        openEnvelope();
      });
      envelopeScene.addEventListener('click', openEnvelope);
      envelopeScene.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openEnvelope();
        }
      });
      document.getElementById('replayEnvelopeBtn').addEventListener('click', closeEnvelope);

      /* ============================================================
         SCROLL REVEALS
         ============================================================ */
      let revealObserver = null;
      function observeReveals() {
        const blocks = document.querySelectorAll('.reveal-block');
        if (!('IntersectionObserver' in window)) {
          blocks.forEach(b => b.classList.add('in-view'));
          return;
        }
        if (revealObserver) revealObserver.disconnect();
        revealObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              revealObserver.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        blocks.forEach(b => revealObserver.observe(b));
      }

      /* ============================================================
         CALENDAR .ICS, CLIPBOARD & SWATCHES
         ============================================================ */
      function copyText(text, toastMsg) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast(toastMsg)).catch(() => fallbackCopy(text, toastMsg));
        } else {
          fallbackCopy(text, toastMsg);
        }
      }

      function fallbackCopy(text, toastMsg) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        showToast(toastMsg);
      }

      document.getElementById('downloadIcsBtn').addEventListener('click', () => {
        const ics = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Nodirbek va Nulifarxon Nikoh Toyi//UZ',
          'BEGIN:VEVENT',
          'DTSTART:20261212T130000Z',
          'DTEND:20261212T183000Z',
          'SUMMARY:Nodirbek va Nulifarxon — Nikoh töyi',
          'DESCRIPTION:Nodirbek va Nulifarxonning nikoh töyi tantanasi. Boşlanişi 18:00 da.',
          'LOCATION:Imperial Hall, Navoiy, Özbekiston',
          'END:VEVENT',
          'END:VCALENDAR'
        ].join('\r\n');

        const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Nodirbek_Nulifarxon_Nikoh_Toyi_2026.ics';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(TRANSLATIONS[currentLang].toastCalendar);
      });

      document.getElementById('copyVenueBtn').addEventListener('click', () => {
        copyText('Imperial Hall, Navoiy', TRANSLATIONS[currentLang].toastCopiedAddr);
      });

      document.getElementById('shareCardBtn').addEventListener('click', () => {
        copyText(TRANSLATIONS[currentLang].shareText, TRANSLATIONS[currentLang].toastCopiedShare);
      });



      window.addEventListener('resize', resizeCanvas);

      function applyLanguage(lang) {
        if (!TRANSLATIONS[lang]) return;
        currentLang = lang;
        const t = TRANSLATIONS[lang];
        document.documentElement.lang = lang;
        document.title = t.pageTitle;
        document.querySelectorAll('.lang-btn').forEach(btn => {
          btn.classList.toggle('active', btn.dataset.lang === lang);
        });
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.dataset.i18n;
          if (typeof t[key] === 'string') el.textContent = t[key];
        });
        renderCalendar();
        renderTimeline();
        updateCountdown();
        try { localStorage.setItem('nn_taklifnoma_lang', lang); } catch (e) {}
      }

      document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
      });

      // Init
      resizeCanvas();
      applyLanguage(currentLang);
      initParticles();
      if (rafId) cancelAnimationFrame(rafId);
      renderParticles();
      updateCountdown();
      setInterval(updateCountdown, 1000);
    })();