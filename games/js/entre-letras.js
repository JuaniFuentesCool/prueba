// ENTRE LETRAS — Juegos Locos
const FRASES = [
  { texto:'FIN DE SEMANA LARGO', pista:'Tres días sin despertador.' },
  { texto:'VUELTA AL COLE', pista:'Guardapolvo planchado y mochila nueva.' },
  { texto:'PARTIDO DE POTRERO', pista:'Arcos hechos con las zapatillas.' },
  { texto:'SOBREMESA ETERNA', pista:'Cuando el café ya se enfrió hace rato.' },
  { texto:'CORTE DE LUZ', pista:'Todos con el celular buscando velas.' },
];
const FALLOS_MAX = 6;
const elegida = elegir(FRASES);
let adivinadas = new Set();
let fallos = 0;
let terminado = false;

function renderMate(){
  const pct = fallos / FALLOS_MAX;
  const alturaYerba = 60 * pct;
  document.getElementById('mate-svg').innerHTML = `
  <svg viewBox="0 0 120 140">
    <clipPath id="clip-mate"><path d="M30 60 Q30 130 60 130 Q90 130 90 60 Z"/></clipPath>
    <path d="M30 60 Q30 130 60 130 Q90 130 90 60 Z" fill="none" stroke="#000" stroke-width="4"/>
    <rect x="20" y="${130-alturaYerba}" width="80" height="${alturaYerba}" fill="#CE0000" clip-path="url(#clip-mate)"/>
    <line x1="60" y1="60" x2="90" y2="15" stroke="#000" stroke-width="6" stroke-linecap="round"/>
    <circle cx="90" cy="12" r="6" fill="#000"/>
  </svg>`;
}

function renderFrase(){
  const html = elegida.texto.split('').map(ch=>{
    if(ch === ' ') return '<span style="display:inline-block;width:1em;"></span>';
    const mostrar = adivinadas.has(ch) ? ch : '_';
    return `<span class="hueco" style="min-width:.9em;display:inline-block;text-align:center;">${mostrar}</span>`;
  }).join(' ');
  document.getElementById('frase').innerHTML = html;
}

function pintarTeclado(){
  const filas = ['QWERTYUIOP','ASDFGHJKLÑ','ZXCVBNM'];
  const cont = document.getElementById('teclado');
  cont.innerHTML = '';
  filas.forEach(f=>{
    const filaDiv = document.createElement('div');
    filaDiv.className = 'fila';
    f.split('').forEach(l=>{
      const btn = document.createElement('button');
      btn.className = 'tecla'; btn.textContent = l; btn.id = 'tecla-'+l;
      btn.addEventListener('click', ()=> jugarLetra(l));
      filaDiv.appendChild(btn);
    });
    cont.appendChild(filaDiv);
  });
}

function jugarLetra(letra){
  if(terminado) return;
  const btn = document.getElementById('tecla-'+letra);
  if(btn) btn.disabled = true;
  if(elegida.texto.includes(letra)){
    adivinadas.add(letra);
    if(btn) btn.classList.add('correcta');
    renderFrase();
    const completo = elegida.texto.split('').every(ch=> ch===' ' || adivinadas.has(ch));
    if(completo) terminar(true);
  } else {
    fallos++;
    if(btn) btn.classList.add('ausente');
    document.getElementById('stat-fallos').textContent = `${fallos}/${FALLOS_MAX}`;
    renderMate();
    if(fallos >= FALLOS_MAX) terminar(false);
  }
}

function terminar(gano){
  terminado = true;
  document.getElementById('titulo-final').textContent = gano ? '¡Se completó!' : 'Se llenó el mate';
  document.getElementById('texto-final').textContent = gano
    ? `Era "${elegida.texto}". Justo a tiempo.`
    : `Era "${elegida.texto}". Para la próxima, cebamos más despacio.`;
  document.getElementById('mensaje-final').classList.add('mostrar');
  if(gano) festejarAsteriscos();
}

document.addEventListener('keydown', (e)=>{
  const k = e.key.toUpperCase();
  if(/^[A-ZÑ]$/.test(k)) jugarLetra(k);
});

document.getElementById('pista').textContent = elegida.pista;
renderMate();
renderFrase();
pintarTeclado();
