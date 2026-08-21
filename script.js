/* =========================
   MODO ESCURO
========================= */

const themeBtn = document.getElementById('themeBtn');


// Verifica se o usuário já escolheu um tema
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
  document.body.classList.add('dark');
  themeBtn.textContent = '☀️ Modo claro';
}


// Clique no botão
themeBtn.addEventListener('click', () => {

  document.body.classList.toggle('dark');

  const isDark = document.body.classList.contains('dark');


  if (isDark) {

    themeBtn.textContent = '☀️ Modo claro';

    localStorage.setItem('theme', 'dark');

  } else {

    themeBtn.textContent = '🌙 Modo escuro';

    localStorage.setItem('theme', 'light');

  }

});


/* =========================
   SISTEMA DE CURTIDAS
========================= */

const likeBtn = document.getElementById('likeBtn');
const likeCount = document.getElementById('likeCount');

let count = 12;
let isLiked = false;


likeBtn.addEventListener('click', () => {

  if (!isLiked) {

    count++;

    likeBtn.classList.add('liked');

    likeBtn.textContent = '❤️ Curtido';

    isLiked = true;

  } else {

    count--;

    likeBtn.classList.remove('liked');

    likeBtn.textContent = '❤️ Curtir';

    isLiked = false;

  }

  likeCount.textContent = `${count} curtidas`;

});