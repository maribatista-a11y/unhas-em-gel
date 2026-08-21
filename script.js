// BOTÃO DE CURTIDA

const likeBtn = document.getElementById('likeBtn');
const likeCount = document.getElementById('likeCount');

let count = 12;
let isLiked = false;

likeBtn.addEventListener('click', () => {

  if (!isLiked) {

    count++;

    likeBtn.classList.add('liked');
    likeBtn.innerHTML = '❤️ Curtido';

    isLiked = true;

  } else {

    count--;

    likeBtn.classList.remove('liked');
    likeBtn.innerHTML = '❤️ Curtir';

    isLiked = false;
  }

  likeCount.textContent = `${count} curtidas`;
});


// MODO ESCURO

const themeBtn = document.getElementById('themeBtn');

themeBtn.addEventListener('click', () => {

  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {

    themeBtn.innerHTML = '☀️ Modo claro';

  } else {

    themeBtn.innerHTML = '🌙 Modo escuro';

  }

});