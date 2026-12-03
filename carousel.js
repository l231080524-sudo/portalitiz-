const track = document.getElementById('carouselTrack');
const previous = document.getElementById('carouselPrev');
const next = document.getElementById('carouselNext');
const indicators = document.getElementById('carouselDots');
const cards = [...track.children];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let positions = [];
let activeIndex = 0;
let targetIndex = null;

function updateIndicators() {
  activeIndex = positions.reduce((nearest, position, index) =>
    Math.abs(position - track.scrollLeft) < Math.abs(positions[nearest] - track.scrollLeft) ? index : nearest, 0);

  [...indicators.children].forEach((button, index) => {
    if (index === activeIndex) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
}

function showPosition(index) {
  targetIndex = index;
  track.scrollTo({ left: positions[index], behavior: reducedMotion.matches ? 'instant' : 'smooth' });
}

function updatePositions() {
  const visibleCards = Number(getComputedStyle(track).getPropertyValue('--cards-visible'));
  const count = Math.max(1, cards.length - visibleCards + 1);
  const maxScroll = track.scrollWidth - track.clientWidth;
  positions = cards.slice(0, count).map(card => Math.min(maxScroll, card.offsetLeft - cards[0].offsetLeft));
  targetIndex = null;

  if (indicators.children.length !== count) {
    indicators.replaceChildren(...positions.map((_position, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `Mostrar tarjetas desde la posición ${index + 1} de ${count}`);
      button.setAttribute('aria-controls', track.id);
      button.addEventListener('click', () => showPosition(index));
      return button;
    }));
  }

  previous.hidden = next.hidden = indicators.hidden = count < 2;
  updateIndicators();
}

function move(direction) {
  const index = targetIndex ?? activeIndex;
  showPosition((index + direction + positions.length) % positions.length);
}

previous.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
track.addEventListener('scroll', () => {
  updateIndicators();
  if (Math.abs(track.scrollLeft - positions[targetIndex]) <= 1) targetIndex = null;
}, { passive: true });
track.addEventListener('scrollend', () => { targetIndex = null; });
new ResizeObserver(updatePositions).observe(track);
