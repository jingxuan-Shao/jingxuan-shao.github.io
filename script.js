// Highlight the navigation item corresponding to the visible section.
const navLinks = [...document.querySelectorAll('.nav a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-20% 0px -70% 0px' });
sections.forEach(section => observer.observe(section));


// Toggle the Chinese biography without changing the URL hash.
const chineseBioButton = document.getElementById('chinese-profile-toggle');
const chineseBioContent = document.getElementById('chinese-profile-content');
if (chineseBioButton && chineseBioContent) {
  chineseBioButton.addEventListener('click', () => {
    const isExpanded = chineseBioButton.getAttribute('aria-expanded') === 'true';
    chineseBioButton.setAttribute('aria-expanded', String(!isExpanded));
    chineseBioContent.hidden = isExpanded;
    chineseBioButton.textContent = isExpanded ? '中文简介' : '收起中文简介';
  });
}
