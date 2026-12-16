(function () {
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

  const emblemFallbackSVGDataURI =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#121216"/>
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

  function escapeHTML(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function init() {
    setLoadingCursor(true, 2000);

    const bgImg = document.getElementById('kira-bg-logo');
    if (bgImg) {
      bgImg.addEventListener('error', function () {
        if (this.src !== emblemFallbackSVGDataURI) {
          this.src = emblemFallbackSVGDataURI;
        }
      });
      if (bgImg.complete && bgImg.naturalWidth === 0) {
        bgImg.src = emblemFallbackSVGDataURI;
      }
    }

    const petitionForm = document.getElementById('kira-petition-form');
    const feedbackBox = document.getElementById('petition-feedback');
    const feedbackText = document.getElementById('petition-feedback-text');

    if (petitionForm) {
      petitionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('petition-target-name');
        const reasonInput = document.getElementById('petition-reason');

        const nameVal = nameInput ? nameInput.value.trim() : '';
        const reasonVal = reasonInput ? reasonInput.value.trim() : '';
        if (!nameVal) return;

        setLoadingCursor(true, 900);

        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

        if (feedbackBox && feedbackText) {
          const reasonNote = reasonVal ? ` Recorded cause: “${escapeHTML(reasonVal)}”.` : '';
          feedbackText.innerHTML = `The name <strong>${escapeHTML(nameVal)}</strong> was inscribed in the parchment at ${timeStr}.${reasonNote} The scales of justice will watch over this cause.`;
          feedbackBox.classList.remove('hidden');
          feedbackBox.style.display = 'block';
        }

        petitionForm.reset();
      });
    }

    const clearBtn = document.getElementById('btn-clear-form');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (petitionForm) petitionForm.reset();
        if (feedbackBox) {
          feedbackBox.classList.add('hidden');
          feedbackBox.style.display = 'none';
        }
      });
    }

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]');
      if (link && !link.getAttribute('href').startsWith('#')) {
        setLoadingCursor(true, 3000);
      }
    });

    window.addEventListener('pageshow', () => {
      setLoadingCursor(true, 1000);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();