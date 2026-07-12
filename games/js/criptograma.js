// CRIPTOGRAMA — Juegos Locos
const FRASES = [
  { texto:'EN CASA DE HERRERO CUCHILLO DE PALO', pista:'Refrán clásico sobre oficios y sus propias casas.' },
  { texto:'A CABALLO REGALADO NO SE LE MIRAN LOS DIENTES', pista:'Sobre no cuestionar los regalos.' },
  { texto:'MAS VALE PAJARO EN MANO QUE CIEN VOLANDO', pista:'Sobre valorar lo seguro por sobre lo incierto.' },
  { texto:'CAMARON QUE SE DUERME SE LO LLEVA LA CORRIENTE', pista:'Sobre estar atento y no distraerse.' },
  { texto:'NO HAY MAL QUE POR BIEN NO VENGA', pista:'Sobre encontrarle el lado bueno a lo malo.' },
];

const elegida = elegir(FRASES);
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const permutada = mezclar(ABC);
const mapaCifrado = {}; // letra real -> letra cifrada
ABC.forEach((l,i)=> mapaCifrado[l] = permutada[i]);

let mapaUsuario = {}; // letra cifrada -> letra que puso el usuario
let letrasUnicas = new Set();

function render(){
  document.getElementById('pista').textContent = elegida.pista;
  const cont = document.getElementById('cripto');
  cont.innerHTML = '';
  elegida.texto.split('').forEach((ch, i)=>{
    if(ch === ' '){
      const sp = document.createElement('div');
      sp.className = 'cripto-espacio';
      cont.appendChild(sp);
      return;
    }
    const cifrada = mapaCifrado[ch];
    letrasUnicas.add(cifrada);
    const par = document.createElement('div');
    par.className = 'cripto-par';
    const arriba = document.createElement('div');
    arriba.className = 'cripto-cifrada';
    arriba.textContent = cifrada;
    const input = document.createElement('input');
    input.className = 'cripto-input';
    input.maxLength = 1;
    input.dataset.cifrada = cifrada;
    input.dataset.real = ch;
    input.addEventListener('input', (e)=> onInput(e, cifrada));
    par.appendChild(arriba);
    par.appendChild(input);
    cont.appendChild(par);
  });
}

function onInput(e, cifrada){
  const val = e.target.value.toUpperCase().replace(/[^A-Z]/g,'');
  e.target.value = val;
  mapaUsuario[cifrada] = val;
  document.querySelectorAll(`.cripto-input[data-cifrada="${cifrada}"]`).forEach(inp=> inp.value = val);
  revisar();
}

function revisar(){
  const inputs = document.querySelectorAll('.cripto-input');
  let todoBien = true;
  inputs.forEach(inp=>{
    const bien = inp.value === inp.dataset.real && inp.value !== '';
    inp.classList.toggle('ok', bien);
    if(!bien) todoBien = false;
  });
  if(todoBien && inputs.length>0){
    document.getElementById('texto-final').textContent = `"${elegida.texto}"`;
    document.getElementById('mensaje-final').classList.add('mostrar');
    festejarAsteriscos();
  }
}

document.getElementById('btn-revelar').addEventListener('click', ()=>{
  const sinCompletar = Array.from(document.querySelectorAll('.cripto-input')).filter(i=> i.value !== i.dataset.real);
  if(sinCompletar.length===0) return;
  const celda = elegir(sinCompletar);
  const cifrada = celda.dataset.cifrada;
  document.querySelectorAll(`.cripto-input[data-cifrada="${cifrada}"]`).forEach(inp=>{
    inp.value = inp.dataset.real;
    inp.classList.add('ok');
  });
  revisar();
});

render();
