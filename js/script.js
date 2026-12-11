'use strict';

const DATA_URL = 'data/portfolio.json';

function byId(id) {
  return document.getElementById(id);
}

async function loadPortfolio() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error('HTTP status ' + response.status);
    }
    const data = await response.json();
    if (!data || !data.personalInfo) {
      throw new Error('Invalid JSON structure');
    }
    renderPortfolio(data);
  } catch (error) {
    console.warn('Could not load data/portfolio.json:', error.message);
  }
  updateActiveNav();
}

function renderPortfolio(data) {
  const info = data.personalInfo;
  if (info.name) {
    document.title = info.name + ' | Portfolio';
    const parts = info.name.trim().split(/\s+/);
    const shortName = parts.length > 1 ? parts[0] + ' ' + parts[parts.length - 1] : parts[0];
    byId('brand').textContent = shortName;
  }

  renderHero(data);
  renderAbout(data.about);
  renderSkills(data.skills);
  renderProjects(data.projects);
  renderEducation(data.education);
  renderContact(data);
  renderFooter(info, data.footer);
}

function renderHero(data) {
  const info = data.personalInfo || {};
  byId('hero-greeting').textContent = info.greeting || '';
  byId('hero-name').textContent = info.name || '';
  byId('hero-title').textContent = info.title || '';
  byId('hero-tagline').textContent = info.tagline || '';

  const buttonsBox = byId('hero-buttons');
  buttonsBox.innerHTML = '';

  if (info.primaryButton) {
    const primaryBtn = document.createElement('a');
    primaryBtn.className = 'btn btn-primary';
    primaryBtn.href = info.primaryButton.target;
    primaryBtn.textContent = info.primaryButton.label;
    buttonsBox.appendChild(primaryBtn);
  }

  if (info.secondaryButton) {
    const secondaryBtn = document.createElement('a');
    secondaryBtn.className = 'btn btn-outline';
    secondaryBtn.href = info.secondaryButton.target;
    secondaryBtn.textContent = info.secondaryButton.label;
    buttonsBox.appendChild(secondaryBtn);
  }

  const socialList = byId('hero-social');
  socialList.innerHTML = '';
  (data.socialLinks || []).forEach(function (link) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = link.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = link.name;
    li.appendChild(a);
    socialList.appendChild(li);
  });

  const portraitBox = byId('hero-portrait');
  portraitBox.innerHTML = '';
  if (info.profileImage) {
    const disc = document.createElement('div');
    disc.className = 'portrait-disc';
    const img = document.createElement('img');
    img.src = info.profileImage;
    img.alt = info.profileImageAlt || info.name || 'Profile photo';
    disc.appendChild(img);
    portraitBox.appendChild(disc);
  }

  const statsList = byId('hero-stats');
  statsList.innerHTML = '';
  (data.heroStats || []).forEach(function (stat) {
    const li = document.createElement('li');
    const valueSpan = document.createElement('span');
    valueSpan.className = 'stat-value';
    valueSpan.textContent = getStatValue(stat.metric, data);

    const labelSpan = document.createElement('span');
    labelSpan.className = 'stat-label';
    labelSpan.textContent = stat.label;

    li.appendChild(valueSpan);
    li.appendChild(labelSpan);
    statsList.appendChild(li);
  });
}

function getStatValue(metric, data) {
  if (metric === 'projectsCount') return (data.projects || []).length;
  if (metric === 'skillsCount') {
    return (data.skills || []).reduce(function (sum, group) {
      return sum + (group.items ? group.items.length : 0);
    }, 0);
  }
  if (metric === 'educationCount') return (data.education || []).length;
  if (metric === 'graduationYear') return (data.personalInfo && data.personalInfo.expectedGraduation) || '';
  return '';
}

function renderAbout(about) {
  if (!about) return;

  const bgCard = byId('about-background-card');
  bgCard.innerHTML = '';
  const bgHeading = document.createElement('h3');
  bgHeading.textContent = about.backgroundHeading || 'Background';
  const bgText = document.createElement('p');
  bgText.textContent = about.background || '';
  bgCard.appendChild(bgHeading);
  bgCard.appendChild(bgText);

  const detailsCard = byId('about-details-card');
  detailsCard.innerHTML = '';
  const intHeading = document.createElement('h3');
  intHeading.textContent = about.interestsHeading || 'Interests';
  const chipList = document.createElement('ul');
  chipList.className = 'chip-list';
  (about.interests || []).forEach(function (item) {
    const li = document.createElement('li');
    li.className = 'tag';
    li.textContent = item;
    chipList.appendChild(li);
  });

  const goalsHeading = document.createElement('h3');
  goalsHeading.textContent = about.goalsHeading || 'Goals';
  const goalsText = document.createElement('p');
  goalsText.textContent = about.goals || '';

  detailsCard.appendChild(intHeading);
  detailsCard.appendChild(chipList);
  detailsCard.appendChild(goalsHeading);
  detailsCard.appendChild(goalsText);
}

function renderSkills(skills) {
  const grid = byId('skills-grid');
  grid.innerHTML = '';
  (skills || []).forEach(function (group) {
    const card = document.createElement('article');
    card.className = 'card skill-card';

    const title = document.createElement('h3');
    title.textContent = group.category;

    const list = document.createElement('ul');
    list.className = 'chip-list';
    (group.items || []).forEach(function (skill) {
      const li = document.createElement('li');
      li.className = 'tag';
      li.textContent = skill;
      list.appendChild(li);
    });

    card.appendChild(title);
    card.appendChild(list);
    grid.appendChild(card);
  });
}

function renderProjects(projects) {
  const grid = byId('projects-grid');
  grid.innerHTML = '';

  (projects || []).forEach(function (project, index) {
    const card = document.createElement('article');
    card.className = 'card project-card';
    if (index === 0) {
      card.classList.add('is-featured');
    }

    const media = document.createElement('div');
    media.className = 'project-media';
    const img = document.createElement('img');
    img.src = project.image;
    img.alt = project.imageAlt || project.title;
    img.loading = 'lazy';
    img.addEventListener('error', function () {
      const fallback = document.createElement('div');
      fallback.className = 'image-fallback';
      fallback.textContent = 'Image not available';
      media.innerHTML = '';
      media.appendChild(fallback);
    });
    media.appendChild(img);

    const body = document.createElement('div');
    body.className = 'project-body';

    if (project.type) {
      const type = document.createElement('p');
      type.className = 'project-type';
      type.textContent = project.type;
      body.appendChild(type);
    }

    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = project.title;
    body.appendChild(title);

    if (project.status) {
      const badge = document.createElement('span');
      badge.className = 'status-badge';
      badge.textContent = project.status;
      body.appendChild(badge);
    }

    const desc = document.createElement('p');
    desc.className = 'project-description';
    desc.textContent = project.description;
    body.appendChild(desc);

    const tagsList = document.createElement('ul');
    tagsList.className = 'project-tags';
    (project.technologies || []).forEach(function (tech) {
      const li = document.createElement('li');
      li.className = 'tag';
      li.textContent = tech;
      tagsList.appendChild(li);
    });
    body.appendChild(tagsList);

    if (project.link && project.link.trim() !== '') {
      const actions = document.createElement('div');
      actions.className = 'project-actions';
      const link = document.createElement('a');
      link.className = 'btn btn-outline btn-sm';
      link.href = project.link;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = project.linkLabel || 'View Project';
      actions.appendChild(link);
      body.appendChild(actions);
    }

    card.appendChild(media);
    card.appendChild(body);
    grid.appendChild(card);
  });
}

function renderEducation(education) {
  const list = byId('education-list');
  list.innerHTML = '';

  (education || []).forEach(function (item) {
    const li = document.createElement('li');
    const card = document.createElement('article');
    card.className = 'card timeline-item';

    const years = document.createElement('p');
    years.className = 'timeline-years';
    years.textContent = item.years;

    const details = document.createElement('div');
    const school = document.createElement('h3');
    school.textContent = item.institution;

    const program = document.createElement('p');
    program.className = 'timeline-program';
    program.textContent = item.program;

    const desc = document.createElement('p');
    desc.textContent = item.description;

    details.appendChild(school);
    details.appendChild(program);
    details.appendChild(desc);

    card.appendChild(years);
    card.appendChild(details);
    li.appendChild(card);
    list.appendChild(li);
  });
}

function renderContact(data) {
  const box = byId('contact-box');
  box.innerHTML = '';
  const contact = data.contact || {};

  const left = document.createElement('div');
  const message = document.createElement('p');
  message.className = 'contact-message';
  message.textContent = contact.message || '';
  left.appendChild(message);

  if (contact.email) {
    const emailBox = document.createElement('p');
    emailBox.className = 'contact-email';
    emailBox.textContent = contact.email;

    const actions = document.createElement('div');
    actions.className = 'contact-actions';

    const sendBtn = document.createElement('a');
    sendBtn.className = 'btn btn-primary';
    sendBtn.href = 'mailto:' + contact.email;
    sendBtn.textContent = 'Send Email';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-outline';
    copyBtn.textContent = 'Copy Email';

    const copyStatus = document.createElement('p');
    copyStatus.className = 'copy-status';

    copyBtn.addEventListener('click', function () {
      navigator.clipboard.writeText(contact.email).then(function () {
        copyBtn.textContent = 'Copied!';
        copyStatus.textContent = 'Email address copied to clipboard.';
        setTimeout(function () {
          copyBtn.textContent = 'Copy Email';
          copyStatus.textContent = '';
        }, 2000);
      }).catch(function () {
        copyStatus.textContent = 'Please copy manually: ' + contact.email;
      });
    });

    actions.appendChild(sendBtn);
    actions.appendChild(copyBtn);

    left.appendChild(emailBox);
    left.appendChild(actions);
    left.appendChild(copyStatus);
  }

  const tilesList = document.createElement('ul');
  tilesList.className = 'contact-tiles';

  (data.socialLinks || []).forEach(function (link) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'tile';
    a.href = link.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';

    const textWrap = document.createElement('div');
    const title = document.createElement('span');
    title.className = 'tile-name';
    title.textContent = link.name;

    const urlText = document.createElement('span');
    urlText.className = 'tile-meta';
    urlText.textContent = link.url.replace('https://', '').replace('www.', '');

    textWrap.appendChild(title);
    textWrap.appendChild(urlText);

    const arrow = document.createElement('span');
    arrow.className = 'tile-arrow';
    arrow.textContent = '->';

    a.appendChild(textWrap);
    a.appendChild(arrow);
    li.appendChild(a);
    tilesList.appendChild(li);
  });

  box.appendChild(left);
  box.appendChild(tilesList);
}

function renderFooter(info, footer) {
  const inner = byId('footer-inner');
  inner.innerHTML = '';

  const copy = document.createElement('p');
  copy.textContent = '© ' + new Date().getFullYear() + ' ' + (info && info.name ? info.name : 'Portfolio') + '. All rights reserved.';
  inner.appendChild(copy);

  if (footer && footer.note) {
    const note = document.createElement('p');
    note.textContent = footer.note;
    inner.appendChild(note);
  }
}

function setupThemeToggle() {
  const themeBtn = byId('theme-toggle');
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  applyTheme(savedTheme);

  themeBtn.addEventListener('click', function () {
    const current = document.documentElement.dataset.theme;
    const nextTheme = current === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  });

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeBtn.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
  }
}

function setupScrollFeatures() {
  const backToTopBtn = byId('back-to-top');

  backToTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', function () {
    backToTopBtn.hidden = window.scrollY < 400;
    updateActiveNav();
  });
}

function updateActiveNav() {
  const sections = document.querySelectorAll('main section[id]');
  let currentId = 'home';

  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= 180) {
      currentId = section.id;
    }
  });

  document.querySelectorAll('.nav-list a').forEach(function (link) {
    if (link.getAttribute('href') === '#' + currentId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

setupThemeToggle();
setupScrollFeatures();
loadPortfolio();