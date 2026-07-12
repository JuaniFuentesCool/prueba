// CRUCIGRAMA — Juegos Locos
// Coordenadas 0-indexadas. dir: 'H' horizontal, 'V' vertical.
const PALABRAS = [
  { id:'asado',  answer:'ASADO',  row:1, col:0, dir:'H', clue:'Domingo a las doce, el fuego ya está listo.' },
  { id:'mate',   answer:'MATE',   row:0, col:2, dir:'V', clue:'Se ceba, se comparte, nunca se dice que no.' },
  { id:'bondi',  answer:'BONDI',  row:0, col:4, dir:'V', clue:'Así le decíamos al colectivo en la vereda de siempre.' },
  { id:'kiosco', answer:'KIOSCO', row:4, col:3, dir:'H', clue:'En la esquina, caramelos y figuritas al paso.' },
];
const FILAS = 5, COLS = 9;

let celdas = {}; // "r,c" -> {letra, palabras:[ids]}
let numeros = {}; // "r,c" -> numero

function key(r,c){ return r+','+c; }

function construirCeldas(){
  PALABRAS.forEach(p=>{
    for(let i=0;i<p.answer.length;i++){
      const r = p.dir==='V' ? p.row+i : p.row;
      const c = p.dir==='H' ? p.col+i : p.col;
      const k = key(r,c);
      if(!celdas[k]) celdas[k] = { letra:p.answer[i], palabras:[] };
      celdas[k].palabras.push({ id:p.id, indice:i });
    }
  });
  // numerar en orden de lectura
  let n = 1;
  for(let r=0;r<FILAS;r++){
    for(let c=0;c<COLS;c++){
      const k = key(r,c);
      if(!celdas[k]) continue;
      const esInicioH = PALABRAS.some(p=> p.dir==='H' && p.row===r && p.col===c);
      const esInicioV = PALABRAS.some(p=> p.dir==='V' && p.row===r && p.col===c);
      if(esInicioH || esInicioV){ numeros[k] = n++; }
    }
  }
}

function pintarGrid(){
  const cont = document.getElementById('grid');
  cont.innerHTML = '';
  for(let r=0;r<FILAS;r++){
    for(let c=0;c<COLS;c++){
      const k = key(r,c);
      const div = document.createElement('div');
      div.className = 'celda';
      if(!celdas[k]){
        div.classList.add('negra');
      } else {
        div.style.position = 'relative';
        if(numeros[k]){
          const num = document.createElement('span');
          num.textContent = numeros[k];
          num.style.cssText = 'position:absolute;top:1px;left:2px;font-size:0.55rem;font-family:var(--f-display);';
          div.appendChild(num);
        }
        const input = document.createElement('input');
        input.maxLength = 1;
        input.dataset.r = r; input.dataset.c = c;
        input.style.cssText = 'width:100%;height:100%;border:none;background:transparent;text-align:center;text-transform:uppercase;font-family:var(--f-display);font-weight:700;font-size:1.1rem;outline:none;';
        input.addEventListener('input', (e)=>{
          e.target.value = e.target.value.toUpperCase().replace(/[^A-ZÑ]/g,'');
          moverSiguiente(r,c);
        });
        input.addEventListener('keydown', (e)=> manejarFlechas(e,r,c));
        div.appendChild(input);
      }
      cont.appendChild(div);
    }
  }
}

function inputEn(r,c){ return document.querySelector(`input[data-r="${r}"][data-c="${c}"]`); }

function moverSiguiente(r,c){
  // intenta mover a la derecha, si no existe, hacia abajo
  if(inputEn(r,c+1)) inputEn(r,c+1).focus();
  else if(inputEn(r+1,c)) inputEn(r+1,c).focus();
}

function manejarFlechas(e,r,c){
  const mapa = { ArrowRight:[0,1], ArrowLeft:[0,-1], ArrowUp:[-1,0], ArrowDown:[1,0] };
  if(mapa[e.key]){
    e.preventDefault();
    const [dr,dc] = mapa[e.key];
    const destino = inputEn(r+dr,c+dc);
    if(destino) destino.focus();
  } else if(e.key === 'Backspace' && !e.target.value){
    if(inputEn(r,c-1)) inputEn(r,c-1).focus();
  }
}

function pintarClues(){
  const ulH = document.getElementById('clues-horizontal');
  const ulV = document.getElementById('clues-vertical');
  PALABRAS.forEach(p=>{
    const n = numeros[key(p.row,p.col)];
    const li = document.createElement('li');
    li.id = 'clue-'+p.id;
    li.innerHTML = `<span class="num">${n}.</span> ${p.clue}`;
    (p.dir==='H' ? ulH : ulV).appendChild(li);
  });
}

function revisar(){
  let todoBien = true;
  PALABRAS.forEach(p=>{
    let bien = true;
    for(let i=0;i<p.answer.length;i++){
      const r = p.dir==='V' ? p.row+i : p.row;
      const c = p.dir==='H' ? p.col+i : p.col;
      const input = inputEn(r,c);
      if(!input || input.value !== p.answer[i]) bien = false;
    }
    document.getElementById('clue-'+p.id).classList.toggle('resuelto', bien);
    if(!bien) todoBien = false;
  });
  if(todoBien){
    document.getElementById('mensaje-final').classList.add('mostrar');
    festejarAsteriscos();
  }
}

construirCeldas();
pintarGrid();
pintarClues();
document.getElementById('btn-check').addEventListener('click', revisar);
