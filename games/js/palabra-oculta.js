// PALABRA OCULTA — Juegos Locos
const BANCO = ['PLAZA','TRUCO','FERIA','PIOLA','CHAPA','BARRA','CANJE','PUCHO'];
const PALABRA = elegir(BANCO);
const INTENTOS_MAX = 6;
const LARGO = 5;

let fila = 0;
let col = 0;
let intentos = Array.from({length:INTENTOS_MAX}, ()=> Array(LARGO).fill(''));
let terminado = false;

const filasTeclado = ['QWERTYUIOP','ASDFGHJKLÑ','ZXCVBNM'];

function pintarTablero(){
  const cont = document.getElementById('tablero');
  cont.innerHTML = '';
  for(let r=0;r<INTENTOS_MAX;r++){
    for(let c=0;c<LARGO;c++){
      const div = document.createElement('div');
      div.className = 'celda';
      div.id = `c-${r}-${c}`;
      div.textContent = intentos[r][c];
      cont.appendChild(div);
    }
  }
}

function pintarTeclado(){
  const cont = document.getElementById('teclado');
  cont.innerHTML = '';
  filasTeclado.forEach(f=>{
    const filaDiv = document.createElement('div');
    filaDiv.className = 'fila';
    f.split('').forEach(letra=>{
      const btn = document.createElement('button');
      btn.className = 'tecla';
      btn.id = 'tecla-'+letra;
      btn.textContent = letra;
      btn.addEventListener('click', ()=> ingresarLetra(letra));
      filaDiv.appendChild(btn);
    });
    cont.appendChild(filaDiv);
  });
  const filaExtra = document.createElement('div');
  filaExtra.className = 'fila';
  const btnEnter = document.createElement('button');
  btnEnter.className = 'tecla ancha'; btnEnter.textContent = 'ENTER';
  btnEnter.addEventListener('click', confirmar);
  const btnDel = document.createElement('button');
  btnDel.className = 'tecla ancha'; btnDel.textContent = '\u2190';
  btnDel.addEventListener('click', borrar);
  filaExtra.appendChild(btnEnter); filaExtra.appendChild(btnDel);
  cont.appendChild(filaExtra);
}

function ingresarLetra(letra){
  if(terminado || col>=LARGO) return;
  intentos[fila][col] = letra;
  document.getElementById(`c-${fila}-${col}`).textContent = letra;
  col++;
}
function borrar(){
  if(terminado || col<=0) return;
  col--;
  intentos[fila][col] = '';
  document.getElementById(`c-${fila}-${col}`).textContent = '';
}

function confirmar(){
  if(terminado || col<LARGO) return;
  const intento = intentos[fila].join('');
  const resultado = evaluar(intento, PALABRA);
  resultado.forEach((estado,i)=>{
    const celda = document.getElementById(`c-${fila}-${i}`);
    celda.classList.add(estado==='correcta' ? 'encontrada' : (estado==='presente' ? 'seleccionada' : ''));
    if(estado==='ausente') celda.style.opacity = '.45';
    const tecla = document.getElementById('tecla-'+intento[i]);
    if(tecla){
      if(estado==='correcta') tecla.className = 'tecla correcta';
      else if(estado==='presente' && !tecla.classList.contains('correcta')) tecla.className = 'tecla presente';
      else if(estado==='ausente' && tecla.className==='tecla') tecla.className = 'tecla ausente';
    }
  });
  if(intento === PALABRA){
    terminar(true);
  } else if(fila === INTENTOS_MAX-1){
    terminar(false);
  } else {
    fila++; col=0;
  }
}

function evaluar(intento, target){
  const res = Array(LARGO).fill('ausente');
  const restante = target.split('');
  for(let i=0;i<LARGO;i++){
    if(intento[i]===target[i]){ res[i]='correcta'; restante[i]=null; }
  }
  for(let i=0;i<LARGO;i++){
    if(res[i]==='correcta') continue;
    const idx = restante.indexOf(intento[i]);
    if(idx>-1){ res[i]='presente'; restante[idx]=null; }
  }
  return res;
}

function terminar(gano){
  terminado = true;
  document.getElementById('titulo-final').textContent = gano ? '¡Bien ahí!' : 'Se te escapó';
  document.getElementById('texto-final').textContent = gano
    ? `La palabra era ${PALABRA}. La sacaste en ${fila+1} de ${INTENTOS_MAX}.`
    : `Era "${PALABRA}". A otra que a esta le erramos por poquito.`;
  document.getElementById('mensaje-final').classList.add('mostrar');
  if(gano) festejarAsteriscos();
}

document.addEventListener('keydown', (e)=>{
  if(terminado) return;
  const k = e.key.toUpperCase();
  if(k==='ENTER') confirmar();
  else if(k==='BACKSPACE') borrar();
  else if(/^[A-ZÑ]$/.test(k)) ingresarLetra(k);
});

pintarTablero();
pintarTeclado();
