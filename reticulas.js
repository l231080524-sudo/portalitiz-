(() => {
  const filters = document.getElementById('curriculumFilters');
  const career = document.getElementById('curriculumCareer');
  const semester = document.getElementById('curriculumSemester');
  const area = document.getElementById('curriculumArea');
  const query = document.getElementById('curriculumQuery');
  const planLabel = document.getElementById('curriculumPlan');
  const source = document.getElementById('curriculumSource');
  const results = document.getElementById('curriculumResults');
  const courses = document.getElementById('curriculumCourses');
  const viewer = document.getElementById('curriculumViewer');
  const viewerPlan = document.getElementById('viewerPlan');

  function normalize(text) {
    return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/-/g, '');
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function factsList(entries) {
    const fragment = document.createDocumentFragment();
    for (const [label, value] of entries) {
      const fact = document.createElement('div');
      fact.append(element('dt', label), element('dd', value));
      fragment.append(fact);
    }
    return fragment;
  }

  function showFullPlan() {
    const plan = officialCurricula[career.value];
    document.getElementById('viewerTitle').textContent = `Retícula · ${plan.name}`;
    document.getElementById('viewerExternal').href = plan.pdf;
    const sections = document.createDocumentFragment();
    for (const [term, termCourses] of Map.groupBy(plan.courses, (course) => course.semester)) {
      const section = element('section', '', 'academic-plan-term');
      const list = document.createElement('ul');
      for (const course of termCourses) {
        const item = document.createElement('li');
        const button = element('button', course.name, 'academic-text-button');
        button.type = 'button';
        button.addEventListener('click', () => {
          viewer.close();
          openCourse(course);
        });
        item.append(button, element('small', [course.code, `${course.credits} cr.`].filter(Boolean).join(' · ')));
        list.append(item);
      }
      section.append(element('h4', `Semestre ${term}`), list);
      sections.append(section);
    }
    viewerPlan.replaceChildren(sections);
    viewer.showModal();
  }

  function openCourse(course) {
    query.value = '';
    area.value = '';
    semester.value = String(course.semester);
    render();
    const details = document.getElementById(`ficha-${course.node}`);
    details.open = true;
    details.querySelector('summary').focus({ preventScroll: true });
    details.scrollIntoView({ block: 'center' });
  }

  function courseCard(course, coursesByNode) {
    const item = element('li', '', 'academic-course');
    const meta = [course.code, `${course.credits} créditos`, course.specialty && 'Especialidad'];
    item.append(element('strong', course.name), element('span', meta.filter(Boolean).join(' · ')));
    if (course.area) item.append(element('span', course.area, 'academic-area'));

    const details = element('details', '', 'academic-details');
    details.id = `ficha-${course.node}`;
    details.append(element('summary', 'Ver ficha de la materia'));
    const facts = element('dl', '', 'academic-facts');
    const entries = course.level ? [['Nivel', course.level], ...course.facts] : course.facts;
    facts.append(factsList(entries));
    details.append(facts);

    const related = course.related.map((node) => coursesByNode.get(node)).filter(Boolean);
    if (related.length) {
      details.append(element('p', 'Materias relacionadas', 'academic-related-label'));
      for (const relation of related) {
        const button = element('button', `${relation.name} · Semestre ${relation.semester}`, 'academic-text-button');
        button.type = 'button';
        button.addEventListener('click', () => openCourse(relation));
        details.append(button);
      }
    }
    item.append(details);

    if (course.syllabus?.endsWith('.pdf')) {
      const link = element('a', 'Consultar temario PDF ↗', 'portal-action');
      link.href = course.syllabus;
      link.target = '_blank';
      link.rel = 'noopener';
      item.append(link);
    } else if (course.syllabus) {
      const link = element('a', 'Orientación sobre residencias ↗', 'portal-action');
      link.href = course.syllabus;
      item.append(link);
    } else {
      item.append(element('span', 'Temario pendiente de publicación'));
    }
    return item;
  }

  function updatePlan() {
    const plan = officialCurricula[career.value];
    const areas = [...new Set(plan.courses.map((course) => course.area).filter(Boolean))];
    areas.sort((a, b) => a.localeCompare(b, 'es'));
    area.replaceChildren(new Option('Todas las áreas', ''), ...areas.map((value) => new Option(value, value)));
    planLabel.textContent = `${plan.specialty} · ${plan.plan} · ${plan.key}`;
    source.href = plan.url;
    const credits = plan.creditBreakdown.at(-1)[1];
    document.getElementById('curriculumStats').textContent =
      `9 semestres · ${plan.courses.length - 1} asignaturas y residencia · ${credits} créditos del plan`;
    document.getElementById('curriculumCredits').replaceChildren(factsList(plan.creditBreakdown));
    const activities = career.value === 'industrial'
      ? 'Cinco actividades complementarias de un crédito cada una.'
      : 'Cinco actividades complementarias de 20 horas cada una.';
    document.getElementById('curriculumFormation').textContent =
      `${activities} El plan incluye cinco bloques de inglés de 96 horas y 500 horas de servicio social.`;
    render();
  }

  function render() {
    const plan = officialCurricula[career.value];
    const words = normalize(query.value).trim().split(/\s+/).filter(Boolean);
    const matching = plan.courses.filter((course) => {
      const matchesTerm = semester.value === 'all' || course.semester === Number(semester.value);
      const matchesArea = !area.value || course.area === area.value;
      const text = normalize(`${course.name} ${course.code}`);
      return matchesTerm && matchesArea && words.every((word) => text.includes(word));
    });

    results.textContent = matching.length
      ? `${matching.length} resultado${matching.length === 1 ? '' : 's'}`
      : 'Sin resultados. Prueba otra clave, semestre o área.';
    const sections = document.createDocumentFragment();
    const coursesByNode = new Map(plan.courses.map((course) => [course.node, course]));
    for (const [term, matchingCourses] of Map.groupBy(matching, (course) => course.semester)) {
      sections.append(element('h3', `Semestre ${term}`, 'academic-term'));
      const list = element('ul', '', 'academic-courses');
      for (const course of matchingCourses) list.append(courseCard(course, coursesByNode));
      sections.append(list);
    }
    courses.replaceChildren(sections);
  }

  const selection = new URLSearchParams(location.search).get('carrera');
  if (Object.hasOwn(officialCurricula, selection)) career.value = selection;
  filters.addEventListener('submit', (event) => event.preventDefault());
  career.addEventListener('change', updatePlan);
  semester.addEventListener('change', render);
  area.addEventListener('change', render);
  query.addEventListener('input', render);
  document.getElementById('curriculumFullPlan').addEventListener('click', showFullPlan);
  updatePlan();
})();
