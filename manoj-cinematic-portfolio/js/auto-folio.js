(function initAutoFolio() {
  const SLIDE_BUFFER_MS = 600;
  const SPEECH_RATE = 1.12;
  const SPEECH_PITCH = 1;

  const VOICE_SCRIPTS = [
    'Welcome to my portfolio. I am Manoj A, a Java Platform Engineer specializing in microservices and AWS cloud architecture.',
    'I am a Full Stack Developer with two plus years of experience. I build enterprise CRM, ERP, and healthcare platforms using Spring Boot and Angular, serving five hundred plus users with ninety-nine point nine percent uptime.',
    'My tech stack includes Java, Spring Boot, Angular, Docker, Kafka, and AWS. Key projects are MySaleza CRM, ExpertHealth healthcare system, and NexusERP telecom platform.',
    'Thank you for watching. Connect with me via email, WhatsApp, or LinkedIn. Let us build scalable cloud solutions together.'
  ];

  const slides = document.querySelectorAll('.folio-slide');
  const dotsContainer = document.getElementById('folio-dots');
  const progressBar = document.getElementById('folio-progress');
  const counter = document.getElementById('folio-counter');
  const playBtn = document.getElementById('folio-play');
  const prevBtn = document.getElementById('folio-prev');
  const nextBtn = document.getElementById('folio-next');
  const voiceBtn = document.getElementById('folio-voice');
  const captionText = document.getElementById('voice-caption-text');
  const voiceWave = document.getElementById('voice-wave');

  if (!slides.length) return;

  let current = 0;
  let playing = true;
  let voiceEnabled = true;
  let advanceTimer = null;
  let progressTimer = null;
  let progressStart = 0;
  let slideDurationMs = 8000;
  let utterance = null;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'folio-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i, true));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.folio-dot');

  function getVoice() {
    const voices = speechSynthesis.getVoices();
    return voices.find((v) => v.lang.startsWith('en') && /Google|Microsoft|Natural/i.test(v.name))
      || voices.find((v) => v.lang.startsWith('en'))
      || voices[0];
  }

  function estimateDuration(text) {
    const words = text.trim().split(/\s+/).length;
    const wpm = 165 * SPEECH_RATE;
    return Math.max(5000, (words / wpm) * 60 * 1000 + SLIDE_BUFFER_MS);
  }

  function stopSpeech() {
    speechSynthesis.cancel();
    utterance = null;
    voiceWave.classList.remove('speaking');
  }

  function updateCounter() {
    counter.textContent = `${current + 1} / ${slides.length}`;
  }

  function resetProgress(duration) {
    slideDurationMs = duration;
    progressBar.style.width = '0%';
    progressStart = Date.now();
  }

  function animateProgress() {
    clearInterval(progressTimer);
    progressTimer = setInterval(() => {
      if (!playing) return;
      const elapsed = Date.now() - progressStart;
      const pct = Math.min((elapsed / slideDurationMs) * 100, 100);
      progressBar.style.width = pct + '%';
    }, 40);
  }

  function scheduleAdvanceAfter(ms) {
    clearTimeout(advanceTimer);
    advanceTimer = setTimeout(() => {
      if (playing && current < slides.length - 1) {
        goTo(current + 1);
      } else if (playing && current === slides.length - 1) {
        progressBar.style.width = '100%';
      }
    }, ms);
  }

  function speakForSlide(index) {
    stopSpeech();

    const text = VOICE_SCRIPTS[index];
    captionText.textContent = text;

    if (!voiceEnabled || !window.speechSynthesis) {
      const dur = estimateDuration(text);
      resetProgress(dur);
      animateProgress();
      scheduleAdvanceAfter(dur);
      return;
    }

    utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = SPEECH_RATE;
    utterance.pitch = SPEECH_PITCH;
    utterance.volume = 1;
    utterance.voice = getVoice();

    const estimated = estimateDuration(text);
    resetProgress(estimated);
    animateProgress();
    voiceWave.classList.add('speaking');

    utterance.onstart = () => {
      voiceWave.classList.add('speaking');
    };

    utterance.onend = () => {
      voiceWave.classList.remove('speaking');
      progressBar.style.width = '100%';
      scheduleAdvanceAfter(SLIDE_BUFFER_MS);
    };

    utterance.onerror = () => {
      voiceWave.classList.remove('speaking');
      scheduleAdvanceAfter(estimated);
    };

    speechSynthesis.speak(utterance);
  }

  function goTo(index, manual) {
    if (index === current && manual) return;
    if (index < 0) index = 0;
    if (index >= slides.length) index = slides.length - 1;

    clearTimeout(advanceTimer);
    stopSpeech();

    slides[current].classList.remove('active');
    slides[current].classList.add('leaving');
    dots[current].classList.remove('active');
    setTimeout(() => slides[current].classList.remove('leaving'), 800);

    current = index;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    updateCounter();

    if (playing) {
      speakForSlide(current);
    } else {
      captionText.textContent = VOICE_SCRIPTS[current];
      resetProgress(estimateDuration(VOICE_SCRIPTS[current]));
    }
  }

  function next() {
    if (current < slides.length - 1) goTo(current + 1, true);
  }

  function prev() {
    if (current > 0) goTo(current - 1, true);
  }

  function togglePlay() {
    playing = !playing;
    playBtn.textContent = playing ? '⏸' : '▶';
    playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');

    if (playing) {
      speakForSlide(current);
    } else {
      clearTimeout(advanceTimer);
      clearInterval(progressTimer);
      if (speechSynthesis.speaking) speechSynthesis.pause();
      voiceWave.classList.remove('speaking');
    }
  }

  function toggleVoice() {
    voiceEnabled = !voiceEnabled;
    voiceBtn.textContent = voiceEnabled ? '🔊' : '🔇';
    if (playing) {
      clearTimeout(advanceTimer);
      speakForSlide(current);
    }
  }

  playBtn.addEventListener('click', () => {
    if (!playing && speechSynthesis.paused && speechSynthesis.speaking) {
      playing = true;
      playBtn.textContent = '⏸';
      speechSynthesis.resume();
      animateProgress();
      return;
    }
    togglePlay();
  });

  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  voiceBtn.addEventListener('click', toggleVoice);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === ' ') { e.preventDefault(); togglePlay(); }
    if (e.key === 'm' || e.key === 'M') toggleVoice();
  });

  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = getVoice;
  }

  slides[0].classList.add('active');
  updateCounter();

  setTimeout(() => {
    if (playing) speakForSlide(0);
  }, 800);
})();
