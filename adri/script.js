/* ====== Corazones flotando ====== */
// Genera corazones aleatorios que caen suavemente
(function startHearts(){
  const layer = document.getElementById('hearts-layer');

  function spawnHeart(){
    const h = document.createElement('div');
    h.className = 'heart-shape';
    const size = 12 + Math.random()*18;              // 12px a 30px
    const left = Math.random()*100;                  // 0% a 100% viewport
    const duration = 6 + Math.random()*6;            // 6s a 12s
    const delay = Math.random()*2;                   // pequeño desfase

    h.style.position='fixed';
    h.style.top='-40px';
    h.style.left = left + 'vw';
    h.style.width = size + 'px';
    h.style.height = size + 'px';
    h.style.zIndex = 0;
    h.style.pointerEvents = 'none';
    h.style.animation = `floatDown ${duration}s linear ${delay}s forwards`;

    // Dibujo del corazón con CSS (dos círculos + rombo)
    h.style.transform = 'rotate(45deg)';
    h.style.background = 'linear-gradient(180deg, #ffd9ea, #f9c6dd)';
    h.style.borderRadius = '4px';

    const before = document.createElement('div');
    const after  = document.createElement('div');
    [before, after].forEach(el=>{
      el.style.content = '""';
      el.style.position = 'absolute';
      el.style.width = '100%';
      el.style.height = '100%';
      el.style.background = 'linear-gradient(180deg, #ffd9ea, #f9c6dd)';
      el.style.borderRadius = '50%';
    });
    before.style.left='-50%';
    before.style.top='0';
    after.style.top='-50%';
    after.style.left='0';

    h.appendChild(before);
    h.appendChild(after);
    layer.appendChild(h);

    // Eliminar al terminar
    setTimeout(()=> h.remove(), (duration+delay)*1000 + 200);
  }

  // Ritmo de aparición
  setInterval(spawnHeart, 600);
  // Algunos al inicio
  for(let i=0;i<10;i++) setTimeout(spawnHeart, i*150);
})();

/* ====== Efecto máquina de escribir en la portada ====== */
(function typewriterEffect(){
  const el = document.getElementById('typewriter');
  if(!el) return;
  const texto = el.getAttribute('data-texto') || '';
  el.textContent = '';
  let i = 0;

  function type(){
    if(i <= texto.length){
      el.textContent = texto.slice(0, i);
      i++;
      setTimeout(type, 50); // velocidad
    }
  }
  type();
})();

/* ====== Botón sorpresa: mostrar/ocultar dedicatoria ====== */
(function surprise(){
  const btn = document.getElementById('reveal-btn');
  const panel = document.getElementById('dedicatoria');
  if(!btn || !panel) return;

  btn.addEventListener('click', ()=>{
    const open = panel.hasAttribute('hidden') === false;
    if(open){
      panel.setAttribute('hidden','');
      btn.setAttribute('aria-expanded','false');
      btn.textContent = 'Abrir mi dedicatoria';
    }else{
      panel.removeAttribute('hidden');
      btn.setAttribute('aria-expanded','true');
      btn.textContent = 'Cerrar dedicatoria';
    }
  });
})();
