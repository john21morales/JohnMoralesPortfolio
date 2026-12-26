const projects = document.querySelector('#projects');
const views = document.querySelector('.views');
const choices = views.querySelectorAll('button');
const back = document.querySelector('.back');

function showProjects(layout) {
  projects.dataset.layout = layout;
  for (const choice of choices) {
    choice.setAttribute('aria-pressed', String(choice.dataset.view === layout));
  }
}

// Keep one set of anchors so both layouts work with native browser navigation.
for (const choice of choices) {
  choice.addEventListener('click', () => {
    showProjects(choice.dataset.view);
    try {
      sessionStorage.setItem('jm-layout', choice.dataset.view);
    } catch {
      // The local file can also be viewed with storage disabled.
    }
  });
}
try {
  if (sessionStorage.getItem('jm-layout') === 'list') showProjects('list');
} catch {
  // The default grid needs no storage.
}
views.hidden = false;

back.addEventListener('click', () => {
  const about = document.querySelector('a[href="#about"]');
  about.focus({ preventScroll: true });
  about.click();
});
back.hidden = false;

const clock = document.querySelector('#clock');
const year = document.querySelector('#year');
const localTime = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Toronto',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23'
});
const localYear = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Toronto',
  year: 'numeric'
});

function updateClock() {
  const now = new Date();
  clock.textContent = localTime.format(now);
  year.textContent = localYear.format(now);
}
updateClock();
setInterval(updateClock, 1000);
