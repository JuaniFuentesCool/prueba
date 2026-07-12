// SOPA DE LETRAS — Juegos Locos
const PALABRAS = ['MATE','ASADO','POTRERO','VEREDA','ALFAJOR','BONDI','CHAMUYO','ZAPALLO'];
const TAM = 12;
const DIRECCIONES = [
  {dr:0, dc:1}, {dr:1, dc:0}, {dr:1, dc:1}, {dr:1, dc:-1},
  {dr:0, dc:-1}, {dr:-1, dc:0}, {dr:-1, dc:-1}, {dr:-1, dc:1}
];

let grilla = [];
let ubicaciones = {}; // palabra -> [{r,c}, ...]
let encontradas = new Set();
let seleccion = [];

function celdaVacia(r,c){ return r>=0 && r<TAM && c>=0 && c<TAM; }

function intentarColocar(palabra){
  const intentosMax = 200;
  for(let intento=0; intento<intentosMax; intento++){
    const dir = elegir(DIRECCIONES);
    const r0 = Math.floor(Math.random()*TAM);
    const c0 = Math.floor(Math.random()*TAM);
    const celdas = [];
    let ok = true;
    for(let i=0;i<palabra.length;i++){
      const r = r0 + dir.dr*i;
      const c = c0 + dir.dc*i;
      if(!celdaVacia(r,c)){ ok=false; break; }
      const actual = grilla[r][c];
      if(actual !== null && actual !== palabra[i]){ ok=false; break; }
      celdas.push({r,c});
    }
    if(ok){
      celdas.forEach((cel,i)=> grilla[cel.r][cel.c] = palabra[i]);
      return celdas;
    }
  }
  return null;
}

function generar(){
  grilla = Array.from({length:TAM}, ()=> Array(TAM).fill(null));
  const orden = mezclar(PALABRAS).sort((a,b)=> b.length - a.length);
  orden.forEach(p=>{
    const celdas = intentarColocar(p);
    ubicaciones[p] = celdas;
  });
  const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for(let r=0;r<TAM;r++) for(let c=0;c<TAM;c++){
    if(grilla[r][c]===null) grilla[r][c] = letras[Math.floor(Math.random()*letras.length)];
  }
}

function pintarGrilla(){
  const cont = document.getElementById('grid');
  cont.innerHTML = '';
  for(let r=0;r<TAM;r++) for(let c=0;c<TAM;c++){
    const div = document.createElement('div');
    div.className = 'celda';
    div.textContent = grilla[r][c];
    div.dataset.r = r; div.dataset.c = c;
    div.addEventListener('click', ()=> clickCelda(r,c,div));
    cont.appendChild(div);
  }
}

function pintarLista(){
  const ul = document.getElementById('lista-palabras');
  ul.innerHTML = '';
  PALABRAS.forEach(p=>{
    const li = document.createElement('li');
    li.dataset.p = p;
    li.innerHTML = `<span class="num">*</span> ${p}`;
    ul.appendChild(li);
  });
}

function clickCelda(r,c,div){
  if(div.classList.contains('encontrada')) return;
  const idx = seleccion.findIndex(s=> s.r===r && s.c===c);
  if(idx>-1){
    seleccion.splice(idx,1);
    div.classList.remove('seleccionada');
    return;
  }
  seleccion.push({r,c});
  div.classList.add('seleccionada');
  if(seleccion.length===2){
    validarSeleccion();
  }
}

function limpiarSeleccionVisual(){
  document.querySelectorAll('.celda.seleccionada').forEach(el=> el.classList.remove('seleccionada'));
  seleccion = [];
}

function lineaEntre(a,b){
  const dr = Math.sign(b.r-a.r), dc = Math.sign(b.c-a.c);
  const largo = Math.max(Math.abs(b.r-a.r), Math.abs(b.c-a.c)) + 1;
  const celdas = [];
  for(let i=0;i<largo;i++) celdas.push({r:a.r+dr*i, c:a.c+dc*i});
  return celdas;
}

function validarSeleccion(){
  const [a,b] = seleccion;
  const dr = b.r-a.r, dc = b.c-a.c;
  const recta = (dr===0) || (dc===0) || (Math.abs(dr)===Math.abs(dc));
  if(recta){
    const celdas = lineaEntre(a,b);
    const texto = celdas.map(cel=> grilla[cel.r][cel.c]).join('');
    const textoInv = texto.split('').reverse().join('');
    const encontrada = PALABRAS.find(p=> !encontradas.has(p) && (p===texto || p===textoInv));
    if(encontrada){
      celdas.forEach(cel=>{
        const el = document.querySelector(`.celda[data-r="${cel.r}"][data-c="${cel.c}"]`);
        el.classList.remove('seleccionada');
        el.classList.add('encontrada');
      });
      encontradas.add(encontrada);
      const li = document.querySelector(`li[data-p="${encontrada}"]`);
      li.classList.add('resuelto');
      seleccion = [];
      if(encontradas.size === PALABRAS.length){
        document.getElementById('mensaje-final').classList.add('mostrar');
        festejarAsteriscos();
      }
      return;
    }
  }
  setTimeout(limpiarSeleccionVisual, 250);
}

generar();
pintarGrilla();
pintarLista();
