// Vídeo inicial controlado pela rolagem: descer avança, subir volta.
(function () {
  const section = document.getElementById('hero');
  const frame = section.querySelector('.video-frame');
  const video = section.querySelector('video');

  // Quem pediu menos movimento no sistema vê só a foto, sem o efeito.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const portrait = window.matchMedia('(max-aspect-ratio: 1/1)');
  const caps = [...section.querySelectorAll('.cap')].map(el => ({ el, from: +el.dataset.from, to: +el.dataset.to }));
  const FADE = 0.04; // trecho da rolagem usado para o texto entrar e sair
  section.classList.add('scrub');

  // O texto sobe enquanto aparece e continua subindo ao sair, junto com a rolagem.
  function drawCaps(p) {
    for (const { el, from, to } of caps) {
      const enter = from === 0 ? 1 : Math.min(1, Math.max(0, (p - from) / FADE));
      const leave = to === 1 ? 0 : Math.min(1, Math.max(0, (p - to + FADE) / FADE));
      const opacity = enter * (1 - leave);
      el.style.opacity = opacity;
      el.style.transform = `translateY(${(1 - enter) * 40 - leave * 40}px)`;
      el.style.visibility = opacity > 0 ? 'visible' : 'hidden';
    }
  }

  let current = 0;
  let running = false;

  const progress = () => {
    const distance = section.offsetHeight - frame.offsetHeight;
    return Math.min(1, Math.max(0, -section.getBoundingClientRect().top / distance));
  };

  function tick() {
    const target = progress();
    current += (target - current) * 0.15; // suaviza os saltos da roda do mouse
    const settled = Math.abs(target - current) < 0.001;
    if (settled) current = target;

    drawCaps(current);

    // Em tela em pé as laterais são cortadas: o foco vai do atirador (30%) ao alvo (50%).
    video.style.objectPosition = portrait.matches ? `${30 + 20 * Math.min(1, current / 0.35)}% 50%` : '';

    let pending = false;
    if (video.duration) {
      const time = current * (video.duration - 0.05);
      pending = Math.abs(video.currentTime - time) > 1 / 60;
      if (pending && !video.seeking) video.currentTime = time;
    }

    if (settled && !pending) running = false;
    else requestAnimationFrame(tick);
  }

  function start() {
    if (running) return;
    running = true;
    requestAnimationFrame(tick);
  }

  drawCaps(0);
  start(); // caso a página abra já rolada
  video.addEventListener('loadedmetadata', start);
  window.addEventListener('scroll', start, { passive: true });
  window.addEventListener('resize', start);

  // O iPhone só desenha os quadros depois que o vídeo é "acordado" por um toque.
  window.addEventListener('touchstart', () => {
    video.play().then(() => { video.pause(); start(); }).catch(() => {});
  }, { once: true, passive: true });

  // Baixa o arquivo inteiro antes, para voltar e avançar sem travar.
  const src = video.dataset.src;
  fetch(src)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); })
    .then(blob => { video.src = URL.createObjectURL(blob); })
    .catch(() => { video.src = src; }); // ex.: página aberta direto do computador
})();
