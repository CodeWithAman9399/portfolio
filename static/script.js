// Mobile nav toggle
const toggle = document.getElementById('tabToggle');
const tabs = document.getElementById('tabs');

if (toggle && tabs) {
  toggle.addEventListener('click', () => {
    tabs.classList.toggle('open');
  });

  tabs.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => tabs.classList.remove('open'));
  });
}
