const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('open');
  });
});

const lessons = [...document.querySelectorAll('.curriculum-item')];
let currentLesson = 0;
const lessonVisuals = [
  { src: 'https://images.unsplash.com/photo-1649688066810-59a394fc0fef?auto=format&fit=crop&w=1200&q=85', alt: 'Artist sketching a design on paper', credit: 'Ryan Ancill', url: 'https://unsplash.com/photos/a-person-is-drawing-on-a-piece-of-paper--mLE8mVgUKM' },
  { src: 'https://images.unsplash.com/photo-1761276297688-bc67f27c2577?auto=format&fit=crop&w=1200&q=85', alt: 'Tattoo machine being prepared with gloved hands', credit: 'R. D. Smith', url: 'https://unsplash.com/photos/tattoo-artist-preparing-machine-with-gloved-hands-ABUotaPHdTE' },
  { src: 'https://images.unsplash.com/photo-1753260724749-25110c0ce91c?auto=format&fit=crop&w=1200&q=85', alt: 'Close-up of linework being tattooed', credit: 'Certified Tattoo Academy', url: 'https://unsplash.com/photos/a-person-is-getting-tattooed-ptFoxxlk3Vs' },
  { src: 'https://images.unsplash.com/photo-1564426622559-5af68da63b96?auto=format&fit=crop&w=1200&q=85', alt: 'Black and grey tattoo being worked on', credit: 'Collins Lesulie', url: 'https://unsplash.com/photos/person-doing-tattoo-PWK6CeCJtJw' },
  { src: 'https://images.unsplash.com/photo-1609566193636-b2d4a65b01ef?auto=format&fit=crop&w=1200&q=85', alt: 'Colorful purple and red floral tattoo on an arm', credit: 'Beth Macdonald', url: 'https://unsplash.com/photos/person-with-purple-and-red-floral-arm-tattoo-ZMSfUpO-4UQ' },
  { src: 'https://images.unsplash.com/photo-1794276401762-58b45268be43?auto=format&fit=crop&w=1200&q=85', alt: 'Portrait of a woman with a shoulder tattoo', credit: 'andrea r', url: 'https://unsplash.com/photos/woman-with-shoulder-tattoo-in-portrait-AkZzBiBSOPg' },
  { src: 'https://images.unsplash.com/photo-1597852075234-fd721ac361d3?auto=format&fit=crop&w=1200&q=85', alt: 'Tattoo cover-up in progress', credit: 'Benjamin Lehman', url: 'https://unsplash.com/photos/person-with-tattoo-on-right-arm-5t4qCgtaLGU' },
  { src: 'https://images.unsplash.com/photo-1761277461562-a05cb891bf17?auto=format&fit=crop&w=1200&q=85', alt: 'Tattoo artist working on a client’s arm', credit: 'R. D. Smith', url: 'https://unsplash.com/photos/tattoo-artist-working-on-clients-arm-with-tattoo-machine-CI1PyE1kxyo' },
  { src: 'https://images.unsplash.com/photo-1761276297688-bc67f27c2577?auto=format&fit=crop&w=1200&q=85', alt: 'Gloved hands preparing tattoo equipment', credit: 'R. D. Smith', url: 'https://unsplash.com/photos/tattoo-artist-preparing-machine-with-gloved-hands-ABUotaPHdTE' },
  { src: 'https://images.unsplash.com/photo-1753260814170-9f77d48c016e?auto=format&fit=crop&w=1200&q=85', alt: 'Tattoo artist preparing a stencil design', credit: 'Certified Tattoo Academy', url: 'https://unsplash.com/photos/someone-is-cutting-out-a-small-tattoo-stencil-idwVAx2ohf8' },
  { src: 'https://images.unsplash.com/photo-1564426622559-5af68da63b96?auto=format&fit=crop&w=1200&q=85', alt: 'Tattoo practice in progress', credit: 'Collins Lesulie', url: 'https://unsplash.com/photos/person-doing-tattoo-PWK6CeCJtJw' },
  { src: 'https://images.unsplash.com/photo-1761276297688-bc67f27c2577?auto=format&fit=crop&w=1200&q=85', alt: 'Professional tattoo machine ready for use', credit: 'R. D. Smith', url: 'https://unsplash.com/photos/tattoo-artist-preparing-machine-with-gloved-hands-ABUotaPHdTE' },
];

lessons.forEach((lesson, index) => {
  const visual = lessonVisuals[index];
  const photo = document.createElement('div');
  photo.className = 'lesson-photo';
  photo.innerHTML = `<img src="${visual.src}" alt="${visual.alt}" loading="${index === 0 ? 'eager' : 'lazy'}"><a href="${visual.url}" target="_blank" rel="noreferrer">PHOTO: ${visual.credit.toUpperCase()} · UNSPLASH ↗</a>`;
  lesson.prepend(photo);

  const controls = document.createElement('div');
  controls.className = 'lesson-controls';
  controls.setAttribute('aria-label', `Learning path controls for concept ${index + 1}`);
  controls.innerHTML = `<button class="lesson-arrow" type="button" data-step="previous" aria-label="Previous concept">← <span>PREVIOUS</span></button><div class="lesson-progress"><span class="lesson-count"></span><span class="lesson-track"><span class="lesson-fill"></span></span></div><button class="lesson-arrow lesson-next" type="button" data-step="next" aria-label="Next concept"><span>${index === lessons.length - 1 ? 'COURSE COMPLETE' : 'NEXT CONCEPT'}</span> ${index === lessons.length - 1 ? '✓' : '→'}</button>`;
  lesson.append(controls);
});

function showLesson(index) {
  currentLesson = Math.max(0, Math.min(index, lessons.length - 1));
  lessons.forEach((lesson, lessonIndex) => {
    const isCurrent = lessonIndex === currentLesson;
    lesson.classList.toggle('is-hidden', !isCurrent);
    lesson.classList.toggle('is-current', isCurrent);
    lesson.setAttribute('aria-hidden', String(!isCurrent));
  });
  lessons.forEach((lesson) => {
    lesson.querySelector('.lesson-count').innerHTML = `${String(currentLesson + 1).padStart(2, '0')} <i>/ ${lessons.length}</i>`;
    lesson.querySelector('.lesson-fill').style.width = `${((currentLesson + 1) / lessons.length) * 100}%`;
    lesson.querySelectorAll('.lesson-arrow').forEach((button) => {
      button.disabled = (button.dataset.step === 'previous' && currentLesson === 0)
        || (button.dataset.step === 'next' && currentLesson === lessons.length - 1);
    });
  });
}

document.querySelector('.curriculum-grid').addEventListener('click', (event) => {
  const button = event.target.closest('.lesson-arrow');
  if (!button) return;
  showLesson(currentLesson + (button.dataset.step === 'next' ? 1 : -1));
});

document.querySelector('.curriculum-grid').addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') showLesson(currentLesson + 1);
  if (event.key === 'ArrowLeft') showLesson(currentLesson - 1);
});

showLesson(0);
