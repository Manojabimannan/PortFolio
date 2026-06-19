(function initVoiceover() {
  const btn = document.getElementById('voice-btn');
  const overlay = document.getElementById('voice-overlay');
  const caption = document.getElementById('voice-caption');
  if (!btn || !overlay || !caption) return;

  let speaking = false;
  let script = [];

  fetch('api/portfolio.json')
    .then((r) => r.json())
    .then((data) => {
      const v = data.voiceoverScript;
      script = [v.intro, v.experience, v.projects, v.closing].filter(Boolean);
    })
    .catch(() => {
      script = [
        'Initializing portfolio. I am Manoj A, Java Platform Engineer specializing in microservices and AWS cloud architecture.',
        'I build enterprise CRM, ERP, and healthcare platforms serving five hundred plus users.',
        'Explore MySaleza, ExpertHealth, and NexusERP — each project tells a story of scalable engineering.',
        'Thank you for visiting my cinematic portfolio.'
      ];
    });

  function getVoice() {
    const voices = speechSynthesis.getVoices();
    return voices.find((v) => v.lang.startsWith('en') && v.name.includes('Google'))
      || voices.find((v) => v.lang.startsWith('en'))
      || voices[0];
  }

  function speakSequence(index) {
    if (index >= script.length) {
      speaking = false;
      btn.classList.remove('active');
      overlay.classList.remove('visible');
      return;
    }

    const utterance = new SpeechSynthesisUtterance(script[index]);
    utterance.rate = 0.92;
    utterance.pitch = 0.95;
    utterance.volume = 1;
    utterance.voice = getVoice();

    caption.textContent = script[index];
    overlay.classList.add('visible');

    utterance.onend = () => {
      setTimeout(() => speakSequence(index + 1), 600);
    };

    utterance.onerror = () => {
      speaking = false;
      btn.classList.remove('active');
    };

    speechSynthesis.speak(utterance);
  }

  btn.addEventListener('click', () => {
    if (speaking) {
      speechSynthesis.cancel();
      speaking = false;
      btn.classList.remove('active');
      overlay.classList.remove('visible');
      return;
    }

    speaking = true;
    btn.classList.add('active');
    speakSequence(0);
  });

  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = getVoice;
  }
})();
