/* ============================================
   CASE STUDY — Project Detail Panel
   ============================================ */

const projectData = {
  'textile-ai': {
    title: 'Textile AI',
    status: 'built',
    problem: 'Quality inspection in textile manufacturing relies on manual observation, leading to inconsistencies and missed defects.',
    approach: 'Built a computer vision system to automate textile quality inspection using image classification.',
    technologies: ['Python', 'OpenCV', 'TensorFlow'],
    workflow: ['Image', 'Vision', 'Model', 'Quality'],
    result: '',
    github: 'https://github.com/gokulanathank/Textile-ML-Project',
    linkedin: 'https://www.linkedin.com/in/gokulanathan-k-44a524328/'
  },
  'herbarium-ai': {
    title: 'HerbariumAI',
    status: 'built',
    problem: 'Accessing relevant information from botanical documents is slow and manual.',
    approach: 'Built a RAG-based system that retrieves relevant document context and generates accurate answers.',
    technologies: ['RAG', 'ChromaDB', 'Gemini API', 'Python'],
    workflow: ['Document', 'Retrieval', 'Context', 'Answer'],
    result: '',
    github: '',
    linkedin: 'https://www.linkedin.com/in/gokulanathan-k-44a524328/'
  },
  'fruitsense-ai': {
    title: 'FruitSenseAI',
    status: 'built',
    problem: 'Manual fruit classification is time-consuming and inconsistent.',
    approach: 'Developed a vision-based classification system using deep learning.',
    technologies: ['Python', 'TensorFlow', 'OpenCV'],
    workflow: ['Fruit Image', 'Vision', 'Model', 'Classification'],
    result: '',
    github: '',
    linkedin: 'https://www.linkedin.com/in/gokulanathan-k-44a524328/'
  },
  'post-suggester': {
    title: 'Post Suggester',
    status: 'built',
    problem: 'Creating relevant content ideas manually is repetitive.',
    approach: 'Built an AI-powered system that suggests content ideas based on context.',
    technologies: ['Python', 'Gemini API'],
    workflow: ['Input', 'AI', 'Suggestion', 'Output'],
    result: '',
    github: '',
    linkedin: 'https://www.linkedin.com/in/gokulanathan-k-44a524328/'
  },
};

export function initCaseStudy() {
  const overlay = document.getElementById('case-study-overlay');
  const panel = document.getElementById('case-study');
  const content = document.getElementById('case-study-content');
  const closeBtn = document.getElementById('case-study-close');
  const items = document.querySelectorAll('.project-item[data-project]');

  if (!panel || !content) return;

  items.forEach(item => {
    item.addEventListener('click', () => {
      const data = projectData[item.dataset.project];
      if (!data) return;
      render(data, content);
      panel.classList.add('is-active');
      overlay.classList.add('is-active');
      panel.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  const close = () => {
    panel.classList.remove('is-active');
    overlay.classList.remove('is-active');
    panel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', close);
  overlay?.addEventListener('click', close);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && panel.classList.contains('is-active')) close();
  });
}

function render(data, el) {
  const workflow = data.workflow
    .map((s, i) => {
      const arrow = i < data.workflow.length - 1 ? '<span class="case-study__workflow-arrow">→</span>' : '';
      return `<span class="case-study__workflow-step">${s}</span>${arrow}`;
    }).join('');

  const techs = data.technologies.map(t => `<span class="tag">${t}</span>`).join('');

  const githubLink = data.github
    ? `<a href="${data.github}" target="_blank" rel="noopener noreferrer" class="case-study__link" style="display:inline-flex; align-items:center; gap:6px;">GitHub <span aria-hidden="true" style="font-size:0.9em; opacity:0.6;">↗</span></a>`
    : '';

  const linkedinLink = data.linkedin
    ? `<a href="${data.linkedin}" target="_blank" rel="noopener noreferrer" class="case-study__link" style="display:inline-flex; align-items:center; gap:6px; margin-right:1rem;">LinkedIn <span aria-hidden="true" style="font-size:0.9em; opacity:0.6;">↗</span></a>`
    : '';

  const sourcesContent = (githubLink || linkedinLink)
    ? `<div class="case-study__links" style="display:flex; align-items:center;">${linkedinLink}${githubLink}</div>`
    : '';

  el.innerHTML = `
    <div class="case-study__block">
      <span class="status status--${data.status}">${data.status === 'built' ? 'Built' : 'In Dev'}</span>
      <h2 class="case-study__title">${data.title}</h2>
    </div>
    <div class="case-study__block">
      <span class="case-study__block-num">01</span>
      <h3 class="case-study__block-title">Problem</h3>
      <p class="case-study__block-text">${data.problem}</p>
    </div>
    <div class="case-study__block">
      <span class="case-study__block-num">02</span>
      <h3 class="case-study__block-title">Approach</h3>
      <p class="case-study__block-text">${data.approach}</p>
    </div>
    <div class="case-study__block">
      <span class="case-study__block-num">03</span>
      <h3 class="case-study__block-title">Technologies</h3>
      <div class="case-study__tags">${techs}</div>
    </div>
    <div class="case-study__block">
      <span class="case-study__block-num">04</span>
      <h3 class="case-study__block-title">Workflow</h3>
      <div class="case-study__workflow">${workflow}</div>
    </div>
    ${data.result ? `
    <div class="case-study__block">
      <span class="case-study__block-num">05</span>
      <h3 class="case-study__block-title">Result</h3>
      <p class="case-study__block-text">${data.result}</p>
    </div>` : ''}
    ${sourcesContent ? `
    <div class="case-study__block">
      <span class="case-study__block-num">${data.result ? '06' : '05'}</span>
      <h3 class="case-study__block-title">Sources</h3>
      ${sourcesContent}
    </div>` : ''}
  `;
}
