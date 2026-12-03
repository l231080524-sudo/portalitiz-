(() => {
  const filters = document.getElementById('curriculumFilters');
  const career = document.getElementById('curriculumCareer');
  const semester = document.getElementById('curriculumSemester');
  const query = document.getElementById('curriculumQuery');
  const planLabel = document.getElementById('curriculumPlan');
  const source = document.getElementById('curriculumSource');
  const results = document.getElementById('curriculumResults');
  const courses = document.getElementById('curriculumCourses');

  function normalize(text) {
    return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/-/g, '');
  }

  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function render() {
    const plan = officialCurricula[career.value];
    const words = normalize(query.value).trim().split(/\s+/).filter(Boolean);
    const matching = plan.courses.filter((course) => {
      const matchesTerm = semester.value === 'all' || course.semester === Number(semester.value);
      const text = normalize(`${course.name} ${course.code}`);
      return matchesTerm && words.every((word) => text.includes(word));
    });

    planLabel.textContent = `${plan.specialty} · ${plan.plan} · ${plan.key}`;
    source.href = plan.url;
    results.textContent = matching.length
      ? `${matching.length} resultado${matching.length === 1 ? '' : 's'}`
      : 'Sin resultados. Prueba otra clave o elige otro semestre.';
    const sections = document.createDocumentFragment();
    for (const [term, matchingCourses] of Map.groupBy(matching, (course) => course.semester)) {
      sections.append(element('h3', `Semestre ${term}`, 'academic-term'));
      const list = element('ul', '', 'academic-courses');
      for (const course of matchingCourses) {
        const item = element('li', '', 'academic-course');
        const meta = [course.code, `${course.credits} créditos`, course.specialty && 'Especialidad'];
        item.append(element('strong', course.name), element('span', meta.filter(Boolean).join(' · ')));
        if (course.syllabus) {
          const link = element('a', term === 9 ? 'Ver documento oficial ↗' : 'Ver temario PDF ↗', 'portal-action');
          link.href = course.syllabus;
          item.append(link);
        }
        list.append(item);
      }
      sections.append(list);
    }
    courses.replaceChildren(sections);
  }

  const selection = new URLSearchParams(location.search).get('carrera');
  if (Object.hasOwn(officialCurricula, selection)) career.value = selection;
  filters.addEventListener('submit', (event) => event.preventDefault());
  career.addEventListener('change', render);
  semester.addEventListener('change', render);
  query.addEventListener('input', render);
  render();
})();
