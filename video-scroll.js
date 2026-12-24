// Vídeo inicial controlado pela rolagem: descer avança, subir volta.
(function () {
  const section = document.getElementById('hero');
  const frame = section.querySelector('.video-frame');
  const video = section.querySelector('video');

  // Quem pediu menos movimento no sistema vê só a foto, sem o efeito.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const portrait = window.matchMedia('(max-aspect-ratio: 1/1)');
  const fill = section.querySelector('.hole-fill');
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

  // Divisão da rolagem: vídeo, pausa no alvo, entrada no furo e, por fim, a próxima seção.
  const VIDEO_END = 0.6;
  const ZOOM_START = 0.7;
  const ZOOM_END = 0.855;
  // Furo no último quadro do vídeo (posição e raio em relação ao tamanho do vídeo).
  // Se trocar o vídeo, ajuste estes três números.
  const HOLE = { x: 0.499, y: 0.49, r: 0.045 };

  function drawZoom(p) {
    const z = Math.min(1, Math.max(0, (p - ZOOM_START) / (ZOOM_END - ZOOM_START)));
    const content = section.querySelector('.hero-content');
    content.style.opacity = Math.max(0, 1 - z * 4);
    content.style.visibility = z >= 0.25 ? 'hidden' : '';
    if (z === 0) {
      video.style.transform = '';
      fill.style.opacity = 0;
      return;
    }

    // Onde o furo está na tela, considerando o corte do object-fit: cover.
    const w = frame.clientWidth, h = frame.clientHeight;
    const scale = Math.max(w / 1280, h / 720);
    const x = (w - 1280 * scale) * 0.5 + HOLE.x * 1280 * scale;
    const y = (h - 720 * scale) * 0.5 + HOLE.y * 720 * scale;
    const start = HOLE.r * 1280 * scale;
    const end = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    const radius = start * Math.pow(end / start, z); // acelera como uma câmera avançando

    video.style.transformOrigin = `${x}px ${y}px`;
    video.style.transform = `scale(${radius / start})`;
    const color = 'var(--color-bg-dark)';
    fill.style.background = z === 1 ? color
      : `radial-gradient(circle at ${x}px ${y}px, ${color} ${radius * 0.8}px, transparent ${radius}px)`;
    fill.style.opacity = Math.min(1, z * 4);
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

    const played = Math.min(1, current / VIDEO_END); // 0 a 1 do vídeo
    drawCaps(played);
    drawZoom(current);

    // Em tela em pé as laterais são cortadas: o foco vai do atirador (30%) ao alvo (50%).
    video.style.objectPosition = portrait.matches ? `${30 + 20 * Math.min(1, played / 0.35)}% 50%` : '';

    let pending = false;
    if (video.duration) {
      const time = played * (video.duration - 0.05);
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
  window.addEventListener('resize', () => { drawZoom(current); start(); });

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
