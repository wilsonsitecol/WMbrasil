// =====================
// CHUVA DE JOIAS
// =====================
const container = document.querySelector('.chuva-joias');

if (container) {
  function crearJoya() {
    const joia = document.createElement('div');
    joia.classList.add('joia');

    joia.innerHTML = '💎';

    joia.style.left = Math.random() * 100 + 'vw';
    joia.style.animationDuration = (Math.random() * 3 + 2) + 's';
    joia.style.fontSize = (Math.random() * 20 + 10) + 'px';

    container.appendChild(joia);

    setTimeout(() => {
      joia.remove();
    }, 5000);
  }

  setInterval(crearJoya, 200);
}

// =====================
// FORMULÁRIOS
// =====================
const form = document.querySelector('form');

if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Mensaje enviado!');
  });
}