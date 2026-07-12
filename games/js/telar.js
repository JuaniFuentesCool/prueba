// EL TELAR — Juegos Locos (memoria de pares)
const SIMBOLOS = ['*','MATE','ASADO','BONDI','FERIA','TANGO','PLAZA','TRUCO'];
let cartas = mezclar([...SIMBOLOS, ...SIMBOLOS]).map((s,i)=> ({ id:i, valor:s, volteada:false, matched:false }));
let seleccion = [];
let vueltas = 0;
let pares = 0;
let bloqueado = false;

function pintar(){
  const cont = document.getElementById('telar');
  cont.innerHTML = '';
  cartas.forEach(c=>{
    const div = document.createElement('div');
    div.className = 'telar-carta';
    if(c.matched) div.classList.add('match');
    else if(c.volteada) div.classList.add('volteada');
    div.textContent = (c.volteada || c.matched) ? c.valor : '*';
    div.addEventListener('click', ()=> click(c));
    cont.appendChild(div);
  });
  document.getElementById('stat-vueltas').textContent = vueltas;
  document.getElementById('stat-pares').textContent = `${pares}/${SIMBOLOS.length}`;
}

function click(c){
  if(bloqueado || c.volteada || c.matched || seleccion.length>=2) return;
  c.volteada = true;
  seleccion.push(c);
  pintar();
  if(seleccion.length===2){
    vueltas++;
    bloqueado = true;
    if(seleccion[0].valor === seleccion[1].valor){
      seleccion.forEach(s=> s.matched = true);
      pares++;
      seleccion = [];
      bloqueado = false;
      pintar();
      if(pares === SIMBOLOS.length){
        document.getElementById('texto-final').textContent = `Lo lograste en ${vueltas} vueltas.`;
        document.getElementById('mensaje-final').classList.add('mostrar');
        festejarAsteriscos();
      }
    } else {
      setTimeout(()=>{
        seleccion.forEach(s=> s.volteada = false);
        seleccion = [];
        bloqueado = false;
        pintar();
      }, 800);
      pintar();
    }
  }
}

pintar();
