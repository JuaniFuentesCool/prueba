// LA RAYUELA — Juegos Locos
const PREGUNTAS = [
  { texto:'¿Cómo se le decía comúnmente al colectivo en muchos barrios?', opciones:['Bondi','Tranvía','Subte'], correcta:0 },
  { texto:'La payana se juega tradicionalmente con...', opciones:['Cartas','Huesitos o piedritas','Monedas'], correcta:1 },
  { texto:'¿Qué se ceba con bombilla?', opciones:['El café','El mate','El té'], correcta:1 },
  { texto:'En el truco, "quiero" se responde cuando...', opciones:['Te cantan envido o truco','Repartís las cartas','Ganás la mano'], correcta:0 },
  { texto:'La carrera de la sortija se corre tradicionalmente...', opciones:['A pie','A caballo','En bicicleta'], correcta:1 },
  { texto:'¿Con qué se hace bailar al trompo?', opciones:['Un piolín','Un resorte','Las manos'], correcta:0 },
  { texto:'La rayuela se juega tirando...', opciones:['Una piedra o "guijo"','Una moneda','Una figurita'], correcta:0 },
  { texto:'¿Qué se guarda tradicionalmente en el álbum del mundial?', opciones:['Estampillas','Figuritas','Recortes de diario'], correcta:1 },
  { texto:'El asado de domingo se prende típicamente...', opciones:['A la mañana temprano','Al mediodía','A la medianoche'], correcta:1 },
  { texto:'¿Qué hay que decir para no perder en el juego del sapo?', opciones:['Nada, solo embocarla','"Sapo"','"Truco"'], correcta:0 },
];

let casillero = 1; // 1..10
let respondido = false;

const filasDef = [[1],[2],[3],[4,5],[6],[7,8],[9],[10]];

function pintarTablero(){
  const cont = document.getElementById('tablero-rayuela');
  cont.innerHTML = '';
  cont.style.display = 'flex';
  cont.style.flexDirection = 'column-reverse';
  cont.style.gap = '6px';
  filasDef.forEach(fila=>{
    const filaDiv = document.createElement('div');
    filaDiv.style.display = 'flex';
    filaDiv.style.gap = '6px';
    filaDiv.style.justifyContent = 'center';
    fila.forEach(n=>{
      const div = document.createElement('div');
      div.className = 'rayuela-casilla';
      div.id = 'cas-'+n;
      div.style.width = '84px';
      div.textContent = n === 10 ? 'CIELO' : n;
      if(n === 10) div.style.fontSize = '.85rem';
      if(n < casillero) div.classList.add('superada');
      if(n === casillero) div.classList.add('actual');
      filaDiv.appendChild(div);
    });
    cont.appendChild(filaDiv);
  });
}

function pintarPregunta(){
  if(casillero > 10){
    document.getElementById('pregunta-cont').style.display = 'none';
    document.getElementById('mensaje-final').classList.add('mostrar');
    festejarAsteriscos();
    return;
  }
  respondido = false;
  const p = PREGUNTAS[casillero-1];
  document.getElementById('stat-casillero').textContent = casillero;
  document.getElementById('pregunta-texto').textContent = p.texto;
  const cont = document.getElementById('opciones');
  cont.innerHTML = '';
  p.opciones.forEach((op,i)=>{
    const btn = document.createElement('button');
    btn.className = 'btn btn--outline';
    btn.textContent = op;
    btn.addEventListener('click', ()=> responder(i, p.correcta, btn));
    cont.appendChild(btn);
  });
}

function responder(i, correcta, btn){
  if(respondido) return;
  respondido = true;
  const botones = document.querySelectorAll('#opciones .btn');
  botones.forEach(b=> b.disabled = true);
  if(i === correcta){
    btn.style.background = 'var(--yellow)';
    setTimeout(()=>{ casillero++; pintarTablero(); pintarPregunta(); }, 700);
  } else {
    btn.style.background = 'var(--red)'; btn.style.color = 'var(--cream)';
    setTimeout(()=>{ pintarTablero(); pintarPregunta(); }, 900);
  }
}

pintarTablero();
pintarPregunta();
