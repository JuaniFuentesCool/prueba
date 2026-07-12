// JUEGOS LOCOS — utilidades comunes
document.documentElement.classList.add('js');

// Mezclar array (usado por varios juegos)
function mezclar(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

// Elegir un elemento al azar
function elegir(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

// Lanza confeti simple con asteriscos de la paleta al ganar (discreto, breve)
function festejarAsteriscos(cantidad = 14){
  const colores = ['#CE0000', '#FFE201', '#EB589B', '#000000'];
  for(let i=0;i<cantidad;i++){
    const s = document.createElement('div');
    s.textContent = '*';
    s.style.position = 'fixed';
    s.style.left = Math.random()*100 + 'vw';
    s.style.top = '-2rem';
    s.style.fontSize = (1.2 + Math.random()*1.6) + 'rem';
    s.style.color = colores[Math.floor(Math.random()*colores.length)];
    s.style.fontWeight = '700';
    s.style.pointerEvents = 'none';
    s.style.zIndex = '9999';
    s.style.transition = `transform ${2 + Math.random()}s ease-in, opacity ${2+Math.random()}s ease-in`;
    document.body.appendChild(s);
    requestAnimationFrame(()=>{
      s.style.transform = `translateY(${100 + Math.random()*20}vh) rotate(${(Math.random()*720)-360}deg)`;
      s.style.opacity = '0';
    });
    setTimeout(()=> s.remove(), 3200);
  }
}
