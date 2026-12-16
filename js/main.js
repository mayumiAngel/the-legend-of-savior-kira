(function () {
  const cboxChannels = {
    geral: {
      id: 'geral',
      label: "Followers' Board",
      description: "Main channel for Kira's followers to share reflections on ethics, morality, and the New World.",
      src: 'https://www3.cbox.ws/box/?boxid=3562048&boxtag=P7aIDI'
    },
    justica: {
      id: 'justica',
      label: 'Court of Justice',
      description: 'Discussions dedicated to absolute justice, moral judgment, and accountability in the New World.',
      src: 'https://www3.cbox.ws/box/?boxid=3562048&boxtag=P7aIDI&tid=1&tkey=b1d5412fccb4ae5d'
    }
  };

  let loadingTimer = null;
  function setLoadingCursor(isLoading, autoClearMs = 0) {
    if (loadingTimer) {
      clearTimeout(loadingTimer);
      loadingTimer = null;
    }

    if (isLoading) {
      document.documentElement.classList.add('is-loading');
      if (autoClearMs > 0) {
        loadingTimer = setTimeout(() => {
          document.documentElement.classList.remove('is-loading');
        }, autoClearMs);
      }
    } else {
      document.documentElement.classList.remove('is-loading');
    }
  }

  class KiraSingleAudioPlayer {
    constructor() {
      this.audioEl = document.getElementById('kira-theme-audio');
      this.hasPlayedOnce = false;
      this.isAttempting = false;
      this.fileFailed = false;

      if (this.audioEl) {
        this.audioEl.loop = false;
        this.audioEl.addEventListener('error', () => {
          this.fileFailed = true;
        }, true);
        this.audioEl.addEventListener('ended', () => {
          this.hasPlayedOnce = true;
        });
      }
    }

    playSingleBellFallback() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        if (ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }

        const now = ctx.currentTime;
        const fundamentalFreq = 73.42;
        const decayDuration = 5.5;
        const partials = [
          { ratio: 1.0,   gain: 0.42, decay: decayDuration,        type: 'sine' },
          { ratio: 1.498, gain: 0.20, decay: decayDuration * 0.85, type: 'sine' },
          { ratio: 2.0,   gain: 0.30, decay: decayDuration * 0.90, type: 'sine' },
          { ratio: 2.378, gain: 0.22, decay: decayDuration * 0.78, type: 'triangle' },
          { ratio: 3.17,  gain: 0.14, decay: decayDuration * 0.55, type: 'sine' },
          { ratio: 4.21,  gain: 0.09, decay: decayDuration * 0.38, type: 'sine' }
        ];

        partials.forEach((p) => {
          const osc = ctx.createOscillator();
          const gainNode = ctx.createGain();
          osc.type = p.type;
          osc.frequency.setValueAtTime(fundamentalFreq * p.ratio, now);

          gainNode.gain.setValueAtTime(0.0001, now);
          gainNode.gain.linearRampToValueAtTime(p.gain, now + 0.015);
          gainNode.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

          osc.connect(gainNode);
          gainNode.connect(ctx.destination);

          osc.start(now);
          osc.stop(now + p.decay + 0.08);
        });
      } catch (err) {}
    }

    triggerOnce() {
      if (this.hasPlayedOnce || this.isAttempting) return;
      this.isAttempting = true;

      if (!this.audioEl || this.fileFailed) {
        this.hasPlayedOnce = true;
        this.isAttempting = false;
        this.playSingleBellFallback();
        return;
      }

      try {
        this.audioEl.loop = false;
        const playPromise = this.audioEl.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              this.hasPlayedOnce = true;
              this.isAttempting = false;
            })
            .catch(() => {
              this.isAttempting = false;
              if (this.audioEl.error || this.audioEl.networkState === 3) {
                this.hasPlayedOnce = true;
                this.playSingleBellFallback();
              }
            });
        } else {
          this.hasPlayedOnce = true;
          this.isAttempting = false;
        }
      } catch (err) {
        this.hasPlayedOnce = true;
        this.isAttempting = false;
        this.playSingleBellFallback();
      }
    }
  }

  const singleAudioPlayer = new KiraSingleAudioPlayer();
  window.kiraAudioPlayer = singleAudioPlayer;

  const emblemFallbackSVGDataURI =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="transparent"/>
        <defs>
          <radialGradient id="pearlGrad" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="65%" stop-color="#F0ECE1"/>
            <stop offset="100%" stop-color="#b8b2a4"/>
          </radialGradient>
        </defs>
        <g fill="url(#pearlGrad)" stroke="#2c2a34" stroke-width="2">
          <path d="M245,280 C145,220 90,145 72,75 C135,102 185,152 228,212 C180,185 128,162 92,145 C142,185 190,225 232,258 C178,248 132,238 102,234 C146,262 190,278 232,292 C188,302 150,308 124,316 C170,332 212,326 248,314 Z"/>
          <path d="M555,280 C655,220 710,145 728,75 C665,102 615,152 572,212 C620,185 672,162 708,145 C658,185 610,225 568,258 C622,248 668,238 698,234 C654,262 610,278 568,292 C612,302 650,308 676,316 C630,332 588,326 552,314 Z"/>
        </g>
        <g fill="none" stroke="#DCDCE0" stroke-width="4" opacity="0.85">
          <path d="M400,115 C375,85 335,95 345,130 C305,110 265,135 280,175 C240,175 230,220 265,245 C235,275 255,320 295,330 C285,365 320,400 355,395 L400,445 L445,395 C480,400 515,365 505,330 C545,320 565,275 535,245 C570,220 560,175 520,175 C535,135 495,110 455,130 C465,95 425,85 400,115 Z"/>
        </g>
        <path d="M400,420 C400,420 272,325 272,228 C272,172 318,142 362,158 C384,166 396,182 400,195 C404,182 416,166 438,158 C482,142 528,172 528,228 C528,325 400,420 400,420 Z" fill="url(#pearlGrad)" stroke="#1a1a22" stroke-width="12"/>
      </svg>`
    );

  function selectCboxChannel(channelKey, forceReloadIframe) {
    const channel = cboxChannels[channelKey] || cboxChannels.geral;

    document.querySelectorAll('.left-nav-link[data-channel]').forEach((el) => {
      if (el.getAttribute('data-channel') === channel.id) {
        el.classList.add('active-chamber');
      } else {
        el.classList.remove('active-chamber');
      }
    });

    const headingEl = document.getElementById('center-chamber-heading');
    const descEl = document.getElementById('center-chamber-desc');
    const iframeEl = document.getElementById('kira-cbox-iframe');

    if (headingEl) headingEl.textContent = channel.label;
    if (descEl) descEl.textContent = channel.description;

    if (iframeEl) {
      iframeEl.setAttribute('data-src', channel.src);
      const screen3 = document.getElementById('screen-3');
      const isScreen3Visible = screen3 && !screen3.classList.contains('hidden');
      if (isScreen3Visible || forceReloadIframe) {
        if (iframeEl.getAttribute('src') !== channel.src) {
          setLoadingCursor(true, 3000);
          iframeEl.onload = () => setLoadingCursor(false);
          iframeEl.setAttribute('src', channel.src);
        }
      }
    }
  }

  function switchScreenDirect(fromEl, toEl, displayMode) {
    if (!fromEl || !toEl) return;
    fromEl.classList.add('hidden');
    fromEl.classList.remove('flex');
    toEl.classList.remove('hidden');
    toEl.classList.add(displayMode);
  }

  window.goToIndexScreen = function () {
    singleAudioPlayer.triggerOnce();
    setLoadingCursor(true, 700);
    const s1 = document.getElementById('screen-1');
    const s2 = document.getElementById('screen-2');
    if (s1 && s2 && !s1.classList.contains('hidden')) {
      switchScreenDirect(s1, s2, 'flex');
    }
  };

  window.openForumChannel = function (channelKey) {
    singleAudioPlayer.triggerOnce();
    selectCboxChannel(channelKey || 'geral', true);
    const s2 = document.getElementById('screen-2');
    const s3 = document.getElementById('screen-3');
    if (s2 && s3 && !s2.classList.contains('hidden')) {
      switchScreenDirect(s2, s3, 'flex');
    }
  };

  window.returnToIndexScreen = function () {
    const s3 = document.getElementById('screen-3');
    const s2 = document.getElementById('screen-2');
    if (s3 && s2 && !s3.classList.contains('hidden')) {
      switchScreenDirect(s3, s2, 'flex');
    }
  };

  function initApp() {
    setLoadingCursor(true, 2500);

    const emblemImages = [
      document.getElementById('kira-emblem-img-1'),
      document.getElementById('kira-emblem-img-2')
    ];

    emblemImages.forEach((img) => {
      if (!img) return;
      img.addEventListener('error', function () {
        if (this.src !== emblemFallbackSVGDataURI) {
          this.src = emblemFallbackSVGDataURI;
        }
      });
      if (img.complete && img.naturalWidth === 0) {
        img.src = emblemFallbackSVGDataURI;
      }
    });

    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!target) return;

      if (target.closest('#btn-enter-portal')) {
        e.preventDefault();
        window.goToIndexScreen();
        return;
      }

      const indexChannelBtn = target.closest('.index-channel-link');
      if (indexChannelBtn) {
        e.preventDefault();
        const ch = indexChannelBtn.getAttribute('data-channel') || 'geral';
        window.openForumChannel(ch);
        return;
      }

      if (target.closest('#btn-go-screen-2')) {
        e.preventDefault();
        window.returnToIndexScreen();
        return;
      }

      const leftNavBtn = target.closest('.left-nav-link[data-channel]');
      if (leftNavBtn) {
        e.preventDefault();
        const ch = leftNavBtn.getAttribute('data-channel') || 'geral';
        selectCboxChannel(ch, true);
        return;
      }

      const link = target.closest('a[href]');
      if (link && !link.getAttribute('href').startsWith('#')) {
        setLoadingCursor(true, 3000);
      }
    });

    window.addEventListener('pageshow', () => {
      setLoadingCursor(true, 1000);
    });

    const params = new URLSearchParams(window.location.search);
    const s1 = document.getElementById('screen-1');
    const s2 = document.getElementById('screen-2');
    const s3 = document.getElementById('screen-3');

    if (params.get('menu') === '1') {
      if (s1 && s2) {
        s1.classList.add('hidden');
        s2.classList.remove('hidden');
        s2.classList.add('flex');
      }
      selectCboxChannel('geral', false);
    } else if (params.get('agora') === '1') {
      if (s1 && s3) {
        s1.classList.add('hidden');
        s3.classList.remove('hidden');
        s3.classList.add('flex');
      }
      selectCboxChannel('geral', true);
    } else {
      selectCboxChannel('geral', false);
    }

    singleAudioPlayer.triggerOnce();

    const playOnFirstGesture = () => {
      singleAudioPlayer.triggerOnce();
      if (singleAudioPlayer.hasPlayedOnce) {
        window.removeEventListener('pointerdown', playOnFirstGesture);
        window.removeEventListener('touchstart', playOnFirstGesture);
        window.removeEventListener('keydown', playOnFirstGesture);
      }
    };
    window.addEventListener('pointerdown', playOnFirstGesture);
    window.addEventListener('touchstart', playOnFirstGesture);
    window.addEventListener('keydown', playOnFirstGesture);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();