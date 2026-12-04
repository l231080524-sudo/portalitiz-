(() => {
  const { careers, days, sessions, roomLabel } = window.ITIZ_SCHEDULE;
  const records = window.ITIZ_ACADEMIC_DATA?.schedules ?? [];
  const $ = (id) => document.getElementById(id);
  const career = $('accountCareer');
  const semester = $('accountSemester');
  const group = $('enrollment-group');
  const courses = $('enrollment-courses');
  const save = $('enrollment-save');
  const result = $('enrollment-result');
  const dayFilter = $('accountDay');
  const status = $('accountStatus');
  const careerKeys = {
    ISC:'sistemas', IGE:'gestion', LGE:'gestion', IIN:'industrial', IM:'mecatronica', IMCT:'mecatronica'
  };
  const requestNames = {
    ingreso:'Ingreso', actividad:'Actividad', recuperacion:'Recuperación', ingles:'Inglés'
  };
  const exampleReports = new Map([
    ['Febrero–junio 2026', [['Cálculo Integral', 5, 88], ['Taller de Ética', 4, 95], ['Álgebra Lineal', 5, 91]]],
    ['Agosto–diciembre 2025', [['Cálculo Diferencial', 5, 90], ['Fundamentos de Investigación', 4, 92]]]
  ]);
  const formatDate = new Intl.DateTimeFormat('es-MX', { dateStyle:'medium', timeZone:'America/Mexico_City' });
  let activeId = null;
  let revision = 0;
  let savedCourses = [];
  let courseFields = [];
  const dayOrder = days.map(([, label]) => label);

  for (const [key, name] of Object.entries(careers)) career.add(new Option(name, key));
  for (let term = 1; term <= 9; term++) semester.add(new Option(`${term}.º semestre`, term));
  for (const [, day] of days) dayFilter.add(new Option(day, day));
  const historyPeriod = $('history-period');
  for (const period of exampleReports.keys()) historyPeriod.add(new Option(period, period));

  function rowWith(values) {
    const row = document.createElement('tr');
    for (const value of values) row.insertCell().textContent = value;
    return row;
  }

  function renderSchedule() {
    const matching = sessions.filter(({ record }) => savedCourses.includes(record))
      .sort((first, second) => dayOrder.indexOf(first.day) - dayOrder.indexOf(second.day));
    const visible = dayFilter.value ? matching.filter(({ day }) => day === dayFilter.value) : matching;
    $('accountScheduleRows').replaceChildren(...visible.map(({ day, time, room, record }) => {
      const row = rowWith([day, time, record.subject, record.group, '', record.teacher]);
      const link = document.createElement('a');
      link.href = `mapa.html?${new URLSearchParams({ salon: room })}`;
      link.textContent = roomLabel(room);
      row.cells[4].append(link);
      return row;
    }));
    dayFilter.disabled = !matching.length;
    $('accountScheduleTable').hidden = !visible.length;
    let message = 'Guarda una inscripción simulada para ver tu horario.';
    if (matching.length && dayFilter.value) {
      message = visible.length
        ? `${visible.length} ${visible.length === 1 ? 'sesión' : 'sesiones'}`
        : 'Sin clases registradas ese día.';
    } else if (matching.length) {
      message = `${matching.length} sesiones por semana`;
    } else if (savedCourses.length) {
      message = 'Las materias guardadas todavía no tienen sesiones registradas.';
    }
    const untimed = savedCourses.filter((course) => !matching.some(({ record }) => record === course));
    $('accountScheduleStatus').textContent = [message, untimed.length && `Sin horario asignado: ${untimed.map(({ subject }) => subject).join(', ')}.`].filter(Boolean).join(' ');
    $('payments-table').hidden = !savedCourses.length;
    $('payments-empty').hidden = Boolean(savedCourses.length);
  }

  function renderHistory() {
    const period = historyPeriod.value;
    const entries = exampleReports.get(period);
    $('history-report-title').textContent = `Boleta de ejemplo · ${period}`;
    $('history-rows').replaceChildren(...entries.map(rowWith));
    const credits = entries.reduce((total, [, credits]) => total + credits, 0);
    const average = entries.reduce((total, [, , grade]) => total + grade, 0) / entries.length;
    $('history-summary').textContent = `Créditos cursados: ${credits} · Promedio: ${average.toFixed(1)}`;
  }

  function validateSelection() {
    const selected = courseFields.map(({ field, options, detail }) => {
      const course = options.get(field.value);
      detail.textContent = course
        ? sessions.filter(({ record }) => record === course).map(({ day, time }) => `${day} ${time}`).join(' · ')
          || 'Sin horario registrado'
        : '';
      return course;
    }).filter(Boolean);
    const blocks = sessions.filter(({ record }) => selected.includes(record));
    const conflicts = blocks.some((first, index) => blocks.slice(index + 1).some((second) => {
      const [start, end] = first.time.split('–');
      const [otherStart, otherEnd] = second.time.split('–');
      if (first.record === second.record || first.day !== second.day || start >= otherEnd || otherStart >= end) return false;
      $('enrollment-check').textContent = `Cruce el ${first.day.toLowerCase()}: ${first.record.subject} (${first.time}) y ${second.record.subject} (${second.time}).`;
      return true;
    }));
    if (!conflicts) $('enrollment-check').textContent = selected.length ? `${selected.length} ${selected.length === 1 ? 'materia seleccionada' : 'materias seleccionadas'}` : '';
    save.disabled = !activeId || !selected.length || conflicts;
    return save.disabled ? null : selected;
  }

  function updateOffer() {
    const available = records.filter((record) => record.career === career.value && record.semester === Number(semester.value));
    const groups = [...new Set(available.map(({ group }) => group))].sort((a, b) => a.localeCompare(b, 'es', { numeric:true }));
    group.replaceChildren(new Option('Elegir materia por materia', ''), ...groups.map((name) => new Option(name, name)));
    group.disabled = !groups.length;
    $('enrollment-offer').textContent = available.length ? '' : career.value && semester.value
      ? 'No hay grupos registrados para esta combinación.' : 'Selecciona tu carrera y semestre para ver la oferta.';
    const subjects = new Map();
    for (const record of available) {
      if (!subjects.has(record.code)) subjects.set(record.code, new Map());
      subjects.get(record.code).set(record.group, record);
    }
    courseFields = [...subjects.values()].map((options) => {
      const { subject } = options.values().next().value;
      const label = document.createElement('label');
      const title = document.createElement('span');
      title.textContent = subject;
      const field = document.createElement('select');
      field.add(new Option('Sin seleccionar', ''));
      for (const [name, { teacher }] of options) field.add(new Option(`${name} · ${teacher}`, name));
      field.value = savedCourses.find((record) => options.get(record.group) === record)?.group ?? '';
      const detail = document.createElement('small');
      label.append(title, field, detail);
      field.addEventListener('change', () => {
        group.value = '';
        result.textContent = '';
        validateSelection();
      });
      return { field, options, detail, label };
    });
    courses.replaceChildren(...courseFields.map(({ label }) => label));
    result.textContent = '';
    validateSelection();
  }

  function storageKey() {
    return `itiz:inscripcion:2026-2:${activeId}`;
  }

  function restoreEnrollment() {
    try {
      const enrollment = JSON.parse(localStorage.getItem(storageKey()));
      if (!Array.isArray(enrollment?.choices)) return;
      savedCourses = records.filter((record) => record.career === enrollment.career && record.semester === enrollment.semester
        && enrollment.choices.some((choice) => choice?.code === record.code && choice.group === record.group));
      if (savedCourses.length) {
        career.value = enrollment.career;
        semester.value = String(enrollment.semester);
      }
    } catch {
      result.textContent = 'No se pudo recuperar la inscripción guardada en este navegador.';
    }
  }

  function requireLogin(message) {
    revision++;
    activeId = null;
    savedCourses = [];
    career.value = '';
    semester.value = '';
    dayFilter.value = '';
    updateOffer();
    renderSchedule();
    $('accountContent').hidden = true;
    $('accountProfile').hidden = true;
    $('accountProfile').textContent = '';
    $('accountRequestsRows').replaceChildren();
    $('accountLogout').hidden = true;
    $('account-admin').hidden = true;
    $('accountLogin').hidden = false;
    status.hidden = false;
    status.textContent = message;
  }

  async function loadProfile(userId, ticket) {
    const { data, error } = await supabaseClient.from('alumnos')
      .select('nombre,semestre_actual,carreras(clave,nombre)').eq('id', userId).maybeSingle();
    if (ticket !== revision) return;
    if (error || !data) throw new Error('Perfil no disponible');
    const key = careerKeys[data.carreras?.clave?.toUpperCase().trim().replace(/-\d{4}$/, '')];
    const term = Number(data.semestre_actual);
    if (!career.value && key) career.value = key;
    if (!semester.value && term >= 1 && term <= 9) semester.value = String(term);
    if (key) $('account-curriculum').href = `carreras.html?carrera=${key}#materias`;
    $('accountProfile').textContent = [
      data.nombre, data.carreras?.nombre, term >= 1 && term <= 9 ? `${term}.º semestre` : ''
    ].filter(Boolean).join(' · ');
    $('accountProfile').hidden = false;
    if (!courseFields.length) updateOffer();
  }

  async function loadRequests(userId, ticket) {
    const { data, error } = await supabaseClient.from('solicitudes')
      .select('id,tipo,periodo,anio,creado_en').eq('alumno_id', userId).order('creado_en', { ascending:false });
    if (ticket !== revision) return;
    if (error) throw error;
    const requests = data ?? [];
    $('accountRequestsRows').replaceChildren(...requests.map((item) => {
      const cycle = item.periodo === 'ago-dic' ? 'Agosto–diciembre' : 'Febrero–junio';
      return rowWith([
        requestNames[item.tipo] ?? 'Solicitud', `${cycle} ${item.anio}`,
        formatDate.format(new Date(item.creado_en)), item.id
      ]);
    }));
    $('accountRequestsTable').hidden = !requests.length;
    $('accountRequestsStatus').textContent = requests.length ? '' : 'Todavía no tienes solicitudes registradas.';
  }

  async function init() {
    if (!supabaseClient) {
      requireLogin('No pudimos conectar con el servicio de cuentas.');
      return;
    }
    supabaseClient.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || (activeId && session?.user?.id !== activeId)) {
        requireLogin('Inicia sesión para consultar tus datos.');
      }
    });
    const ticket = ++revision;
    try {
      const { data, error } = await supabaseClient.auth.getUser();
      if (ticket !== revision) return;
      if (!data?.user || error) {
        requireLogin(!error || error.name === 'AuthSessionMissingError'
          ? 'Inicia sesión para consultar tus datos.'
          : 'No pudimos verificar tu sesión. Vuelve a intentar.');
        return;
      }
      activeId = data.user.id;
      updateOffer();
      restoreEnrollment();
      if (savedCourses.length) updateOffer();
      renderSchedule();
      $('accountContent').hidden = false;
      $('accountLogout').hidden = false;
      status.hidden = true;
      if (window.location.hash === '#inscripcion') $('inscripcion').scrollIntoView();
      await Promise.all([
        supabaseClient.rpc('itiz_es_administrador').then(({ data }) => {
          if (ticket === revision) $('account-admin').hidden = data !== true;
        }).catch(() => {}),
        loadProfile(activeId, ticket).catch(() => {
          if (ticket !== revision) return;
          status.textContent = 'Puedes elegir tu carrera y semestre manualmente.';
          status.hidden = false;
        }),
        loadRequests(activeId, ticket).catch(() => {
          if (ticket === revision) $('accountRequestsStatus').textContent = 'No se pudieron cargar tus solicitudes.';
        })
      ]);
    } catch {
      if (ticket === revision) requireLogin('No pudimos verificar tu sesión. Vuelve a intentar.');
    }
  }

  career.addEventListener('change', updateOffer);
  semester.addEventListener('change', updateOffer);
  group.addEventListener('change', () => {
    if (!group.value) return;
    for (const { field, options } of courseFields) field.value = options.has(group.value) ? group.value : '';
    result.textContent = '';
    validateSelection();
  });
  $('enrollment-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const selected = validateSelection();
    if (!selected) return;
    try {
      localStorage.setItem(storageKey(), JSON.stringify({
        career: career.value,
        semester: Number(semester.value),
        choices: selected.map(({ code, group }) => ({ code, group }))
      }));
      savedCourses = selected;
      dayFilter.value = '';
      renderSchedule();
      result.textContent = 'Inscripción simulada guardada. Ya puedes consultar Mi horario.';
    } catch {
      result.textContent = 'No se pudo guardar la inscripción en este navegador.';
    }
  });
  dayFilter.addEventListener('change', renderSchedule);
  historyPeriod.addEventListener('change', renderHistory);
  $('history-print').addEventListener('click', () => {
    document.body.classList.add('printing-report');
    window.print();
  });
  window.addEventListener('afterprint', () => document.body.classList.remove('printing-report'));
  $('accountLogout').addEventListener('click', async () => {
    $('accountLogout').disabled = true;
    try {
      const { error } = await supabaseClient.auth.signOut();
      if (error) throw error;
      requireLogin('Sesión cerrada.');
    } catch {
      status.textContent = 'No se pudo cerrar la sesión. Vuelve a intentar.';
      status.hidden = false;
    } finally {
      $('accountLogout').disabled = false;
    }
  });
  window.addEventListener('pageshow', (event) => { if (event.persisted) window.location.reload(); });
  renderHistory();
  window.ITIZ_SCHEDULE.ready.then(init);
})();
