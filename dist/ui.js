const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const motionEase = 'cubic-bezier(.22,1,.36,1)';
function animateIn(element, delay = 0, distance = 16) {
  if (!element || motionPreference.matches) return;
  element.getAnimations().forEach(animation => animation.cancel());
  element.animate([
    { opacity: 0, transform: `translateY(${distance}px)`, filter: 'blur(3px)' },
    { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' }
  ], { duration: 650, delay, easing: motionEase, fill: 'backwards' });
}
motionPreference.addEventListener('change', () => {
  if (motionPreference.matches) document.getAnimations().forEach(animation => animation.cancel());
});
const slides = Array.from(document.querySelectorAll('[data-feature]'));
const titles = document.querySelectorAll('[data-feature-title]');
let featuredIndex = 0;
document.querySelectorAll('[data-slide]').forEach(button => {
  button.addEventListener('click', () => {
    featuredIndex = (featuredIndex + Number(button.dataset.slide) + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      slide.hidden = index !== featuredIndex;
      titles[index].hidden = slide.hidden;
      if (!slide.hidden) { animateIn(slide, 0, 12); animateIn(titles[index], 60, 6); }
    });
  });
});

const search = document.getElementById('work-search');
if (search) {
  const filters = document.querySelectorAll('[data-filter]');
  const projects = Array.from(document.querySelectorAll('#project-grid [data-category]'));
  const more = document.getElementById('more-projects');
  const status = document.getElementById('filter-status');
  const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
  const searchText = projects.map(project => normalize(project.dataset.search));
  let category = 'All work';
  let industry = 'all';
  const industryFilters = document.querySelectorAll('[data-industry-filter]');
  let expanded = false;
  let visibleCount = 0;

  function renderProjects() {
    const terms = normalize(search.value).split(/\s+/).filter(Boolean);
    let matches = 0;
    visibleCount = 0;
    projects.forEach((project, index) => {
      const eligible = (category === 'All work' || project.dataset.category === category) &&
        (industry === 'all' || project.dataset.industry === industry);
      const match = eligible && terms.every(term => searchText[index].includes(term));
      project.hidden = !match || (!expanded && matches >= 12);
      if (match) matches++;
      if (!project.hidden) {
        if (visibleCount < 12) animateIn(project, Math.min(visibleCount, 5) * 35);
        visibleCount++;
      }
    });
    status.textContent = matches ? `${visibleCount} of ${matches} projects` : 'No matching projects. Try another name or industry.';
    more.hidden = visibleCount >= matches;
    more.textContent = `Show all ${matches} projects`;
  }
  filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    expanded = false;
    renderProjects();
  }));
  industryFilters.forEach(button => button.addEventListener('click', () => {
    industry = button.dataset.industryFilter;
    industryFilters.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
    category = 'All work';
    filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter.dataset.filter === category)));
    search.value = '';
    expanded = false;
    renderProjects();
  }));
  search.addEventListener('input', () => {
    expanded = false;
    renderProjects();
  });
  more.addEventListener('click', () => {
    const firstNew = visibleCount;
    expanded = true;
    renderProjects();
    projects.filter(project => !project.hidden)[firstNew]?.querySelector('a')?.focus();
  });
  renderProjects();
}

const dialog = document.querySelector('dialog');
if (dialog) {
  const items = Array.from(document.querySelectorAll('[data-image] img'));
  if (items.length < 2) dialog.querySelector('.controls').hidden = true;
  const largeImage = document.getElementById('large-image');
  let index = 0;
  function showImage(nextIndex) {
    index = (nextIndex + items.length) % items.length;
    largeImage.src = items[index].src;
    largeImage.alt = items[index].alt;
    animateIn(largeImage, 0, 6);
    document.getElementById('image-count').textContent = (index + 1) + ' of ' + items.length;
    document.getElementById('image-caption').textContent = items[index].alt;
  }
  document.querySelectorAll('[data-image]').forEach(button => {
    button.addEventListener('click', () => {
      showImage(Number(button.dataset.image));
      dialog.showModal();
      animateIn(dialog, 0, 10);
    });
  });
  document.querySelectorAll('[data-image-step]').forEach(button => {
    button.addEventListener('click', () => showImage(index + Number(button.dataset.imageStep)));
  });
  document.getElementById('close-view').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      showImage(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}


document.querySelectorAll('.intro > *, .detail > h1, .project-lead').forEach((element, index) => {
  animateIn(element, index * 75, 24);
});
const feature = document.querySelector('.feature');
if (feature && !motionPreference.matches) {
  feature.animate([
    { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
    { opacity: 1, clipPath: 'inset(0 0 0 0)' }
  ], { duration: 1100, delay: 120, easing: motionEase, fill: 'backwards' });
}
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    animateIn(entry.target, 0, 20);
    revealObserver.unobserve(entry.target);
  });
}, { threshold: .12 });
document.querySelectorAll('.work-head, .industry-filters, .profile, .timeline li, .footer-inner > div, .gallery > button, .next-project').forEach(element => revealObserver.observe(element));

const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
document.querySelectorAll('.project > a, .feature').forEach(wrapper => {
  const surface = wrapper.querySelector('.cover, .stages');
  let frame;
  wrapper.addEventListener('pointermove', event => {
    if (!finePointer.matches || motionPreference.matches) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const rect = wrapper.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      surface.style.transform = `perspective(1000px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
  });
  wrapper.addEventListener('pointerleave', () => {
    cancelAnimationFrame(frame);
    surface.style.transform = '';
  });
});
