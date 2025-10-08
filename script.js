const buttons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    cards.forEach(card => {
      const category = card.getAttribute('data-category');
      card.style.display = (filter === 'todos' || category === filter) ? 'block' : 'none';
    });
  });
});

// Modal e slideshow
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalVideo = document.getElementById('modal-video');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let mediaList = [];
let currentIndex = 0;
let interval;

cards.forEach(card => {
  card.addEventListener('click', () => {
    mediaList = JSON.parse(card.getAttribute('data-media'));
    currentIndex = 0;
    openModal();
  });
});

function openModal() {
  modal.style.display = 'flex';
  showMedia(currentIndex);
  interval = setInterval(() => nextMedia(), 5000);
}

function closeModal() {
  modal.style.display = 'none';
  clearInterval(interval);
}

function showMedia(index) {
  const media = mediaList[index];
  if (media.endsWith('.mp4')) {
    modalImg.style.display = 'none';
    modalVideo.style.display = 'block';
    modalVideo.src = media;
    modalVideo.play();
  } else {
    modalVideo.style.display = 'none';
    modalVideo.pause();
    modalImg.style.display = 'block';
    modalImg.src = media;
  }
}

function nextMedia() {
  currentIndex = (currentIndex + 1) % mediaList.length;
  showMedia(currentIndex);
}

function prevMedia() {
  currentIndex = (currentIndex - 1 + mediaList.length) % mediaList.length;
  showMedia(currentIndex);
}

closeBtn.addEventListener('click', closeModal);
nextBtn.addEventListener('click', () => { nextMedia(); resetInterval(); });
prevBtn.addEventListener('click', () => { prevMedia(); resetInterval(); });

function resetInterval() {
  clearInterval(interval);
  interval = setInterval(() => nextMedia(), 5000);
}

window.addEventListener('click', e => {
  if (e.target === modal) closeModal();
});
