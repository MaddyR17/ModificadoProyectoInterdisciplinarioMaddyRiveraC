
function comprimir(id) {
  const sec = document.getElementById(id);
  if (sec.style.display === 'block') {
    sec.style.display = 'none';
  } else {
    sec.style.display = 'block';
  }
}

window.onscroll = function() {
    const btnArriba = document.getElementById('btnInicio');
  if (document.documentElement.scrollTop > 200) {
    btnArriba.style.display = 'block';
  } else {
    btnArriba.style.display = 'none';
  }
};

function IrArriba() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}