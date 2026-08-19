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