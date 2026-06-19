(function initPortfolio() {
  const projectsGrid = document.getElementById('projects-grid');
  const skillsGrid = document.getElementById('skills-grid');
  const timeline = document.getElementById('timeline');

  if (!projectsGrid) return;

  Promise.all([
    fetch('api/portfolio.json').then((r) => r.json()),
    fetch('api/projects.json').then((r) => r.json())
  ]).then(([portfolio, projectsData]) => {
    renderProjects(projectsData.projects);
    renderSkills(portfolio.skills);
    renderTimeline(portfolio.experience);
  }).catch(console.error);

  function renderProjects(projects) {
    projectsGrid.innerHTML = projects.map((p) => `
      <a href="${p.url}" class="project-card" data-slug="${p.slug}">
        <span class="project-status status-${p.status.replace('_', '-')}">${p.status.replace('-', ' ')}</span>
        <h3 class="project-name">${p.name}</h3>
        <p class="project-subtitle">${p.subtitle} · ${p.period}</p>
        <p class="project-desc">${p.description}</p>
        <div class="tech-tags">
          ${p.techStack.slice(0, 5).map((t) => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        <span class="project-link">Enter Module →</span>
      </a>
    `).join('');
  }

  function renderSkills(skills) {
    if (!skillsGrid || !skills) return;
    const labels = {
      programming: 'Programming',
      frontend: 'Frontend',
      backend: 'Backend',
      microservices: 'Microservices',
      databases: 'Databases',
      security: 'Security',
      messaging: 'Messaging',
      cloudDevOps: 'Cloud & DevOps',
      tools: 'Tools'
    };

    skillsGrid.innerHTML = Object.entries(skills).map(([key, items]) => `
      <div class="skill-panel">
        <h3>${labels[key] || key}</h3>
        <ul class="skill-list">
          ${items.map((s) => `<li>${s}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  }

  function renderTimeline(experience) {
    if (!timeline || !experience) return;
    timeline.innerHTML = experience.map((exp) => `
      <div class="timeline-item">
        <h3 class="timeline-role">${exp.role}</h3>
        <p class="timeline-company">${exp.company}</p>
        <p class="timeline-period">${exp.period}</p>
        <ul class="timeline-highlights">
          ${exp.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  }
})();
