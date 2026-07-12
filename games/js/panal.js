// PANAL DE LETRAS — Juegos Locos
const LETRAS = ['M','A','T','E','R','O','S'];
const CENTRAL = 'T';
const VALIDAS = ['MATE','MOTE','ARTE','ROTA','TOMAR','MATES'];

let encontradas = new Set();

function pintarPanal(){
  const cont = document.getElementById('panal-hex');
  cont.innerHTML = '';
  const otras = LETRAS.filter(l=> l!==CENTRAL);
  const central = document.createElement('div');
  central.className = 'hex central hex-center';
  central.textContent = CENTRAL;
  cont.appendChild(central);
  otras.forEach((l,i)=>{
    const div = document.createElement('div');
    div.className = `hex hex-${i}`;
    div.textContent = l;
    div.addEventListener('click', ()=> agregarLetra(l));
    cont.appendChild(div);
  });
  central.addEventListener('click', ()=> agregarLetra(CENTRAL));
}

function agregarLetra(l){
  const input = document.getElementById('input-palabra');
  input.value += l;
  input.focus();
}

function validar(){
  const input = document.getElementById('input-palabra');
  const palabra = input.value.toUpperCase().trim();
  input.value = '';
  if(palabra.length < 4) return mensaje('Mínimo 4 letras.');
  if(!palabra.includes(CENTRAL)) return mensaje(`Tiene que llevar la "${CENTRAL}".`);
  if(encontradas.has(palabra)) return mensaje('Esa ya la encontraste.');
  if(!VALIDAS.includes(palabra)) return mensaje('Esa no está en el panal.');
  encontradas.add(palabra);
  actualizarLista();
  mensaje('¡Sumada!');
  if(encontradas.size === VALIDAS.length){
    document.getElementById('mensaje-final').classList.add('mostrar');
    festejarAsteriscos();
  }
}

function mensaje(txt){
  const input = document.getElementById('input-palabra');
  input.placeholder = txt;
  setTimeout(()=> input.placeholder = 'ESCRIBÍ ACÁ', 1400);
}

function actualizarLista(){
  document.getElementById('stat-encontradas').textContent = encontradas.size;
  const cont = document.getElementById('lista-encontradas');
  cont.innerHTML = '';
  Array.from(encontradas).sort().forEach(p=>{
    const span = document.createElement('span');
    span.textContent = p;
    cont.appendChild(span);
  });
}

document.getElementById('stat-total').textContent = VALIDAS.length;
document.getElementById('btn-enviar').addEventListener('click', validar);
document.getElementById('btn-borrar').addEventListener('click', ()=> document.getElementById('input-palabra').value='');
document.getElementById('input-palabra').addEventListener('keydown', (e)=>{ if(e.key==='Enter') validar(); });

pintarPanal();
