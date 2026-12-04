(() => {
  const $ = (id) => document.getElementById(id);
  const schedule = window.ITIZ_SCHEDULE;
  const demo = window.ITIZ_ADMIN_DEMO;
  const records = window.ITIZ_ACADEMIC_DATA.schedules;
  const accountStatus = $('admin-account-status');
  const scheduleStatus = $('admin-schedule-status');
  const accountForm = $('admin-account');
  const slots = $('admin-slots');
  const course = $('admin-course');
  const scheduleCareer = $('admin-schedule-career');
  const scheduleSemester = $('admin-schedule-semester');
  let selectedAccount;
  let scheduleAvailable = false;

  function showStatus(element, message) { element.textContent = message; }

  async function searchAccount(event) {
    event.preventDefault();
    accountForm.hidden = true;
    selectedAccount = null;
    const button = event.submitter;
    button.disabled = true;
    showStatus(accountStatus, 'Buscando…');
    try {
      const email = $('admin-email').value;
      const { data, error } = demo ? { data: [demo.findAccount(email)] }
        : await supabaseClient.rpc('itiz_buscar_cuenta', { p_correo: email });
      if (error) throw error;
      const account = data?.[0];
      if (!account) {
        showStatus(accountStatus, demo ? 'Busca la cuenta de ejemplo alumno@ejemplo.invalid.' : 'No se encontró una cuenta confirmada con ese correo.');
        return;
      }
      selectedAccount = account;
      $('admin-found').textContent = account.correo;
      $('admin-student').hidden = !account.perfil_alumno;
      $('admin-student').disabled = !account.perfil_alumno;
      $('admin-name').value = account.nombre ?? '';
      $('admin-career').value = account.carrera_id ?? '';
      $('admin-semester').value = account.semestre ?? '';
      $('admin-role').checked = account.administrador;
      accountForm.hidden = false;
      showStatus(accountStatus, '');
    } catch {
      showStatus(accountStatus, 'No se pudo consultar la cuenta. Comprueba tu acceso e inténtalo nuevamente.');
    } finally {
      button.disabled = false;
    }
  }

  async function saveAccount(event) {
    event.preventDefault();
    if (!selectedAccount) return;
    const account = selectedAccount;
    const button = event.submitter;
    button.disabled = true;
    try {
      const changes = {
        p_correo: account.correo,
        p_nombre: $('admin-name').value.trim() || null,
        p_carrera: Number($('admin-career').value) || null,
        p_semestre: Number($('admin-semester').value) || null,
        p_admin: $('admin-role').checked
      };
      let error;
      if (demo) {
        if (!changes.p_nombre || changes.p_nombre.length < 2) {
          showStatus(accountStatus, 'Escribe un nombre de al menos dos caracteres.');
          return;
        }
        demo.saveAccount(changes);
      } else {
        ({ error } = await supabaseClient.rpc('itiz_editar_cuenta', changes));
      }
      showStatus(accountStatus, error ? `No se guardaron los cambios. ${error.message}` : 'Cuenta actualizada.');
    } catch {
      showStatus(accountStatus, 'No se pudo verificar el guardado. Vuelve a buscar la cuenta.');
    } finally {
      button.disabled = false;
    }
  }

  function selectedCourse() {
    return course.value === '' ? null : records[Number(course.value)];
  }

  function addSlot(slot = {}) {
    const row = document.createElement('div');
    row.className = 'admin-slot request-fields';
    const day = document.createElement('select');
    for (const [key, name] of schedule.days) day.add(new Option(name, key));
    const start = document.createElement('input');
    const end = document.createElement('input');
    start.type = end.type = 'time';
    start.required = end.required = true;
    start.value = slot.inicio ?? '';
    end.value = slot.fin ?? '';
    const room = document.createElement('input');
    room.required = true;
    room.maxLength = 16;
    room.value = slot.aula ?? '';
    if (slot.dia) day.value = slot.dia;
    for (const [name, input] of [['Día', day], ['Inicio', start], ['Fin', end], ['Aula o laboratorio', room]]) {
      const label = document.createElement('label');
      label.append(name, input);
      row.append(label);
    }
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'node-action-button';
    remove.textContent = 'Quitar sesión';
    remove.addEventListener('click', () => row.remove());
    row.append(remove);
    slots.append(row);
  }

  function loadCourse() {
    const record = selectedCourse();
    $('admin-teacher').value = record?.teacher ?? '';
    $('admin-teacher').disabled = !record;
    $('admin-sessions').disabled = !record;
    $('admin-save-schedule').disabled = !record || !scheduleAvailable;
    slots.replaceChildren();
    if (!record) return;
    for (const [dia] of schedule.days) {
      for (const slot of [record.slots[dia]].flat().filter(Boolean)) {
        const [time, aula] = slot.split('|');
        const [inicio, fin] = time.split('–');
        addSlot({ dia, inicio, fin, aula });
      }
    }
  }

  function loadOffer() {
    const options = records.flatMap((record, index) => record.career === scheduleCareer.value
      && record.semester === Number(scheduleSemester.value)
      ? [new Option(`${record.subject} · ${record.group}`, index)] : []);
    course.replaceChildren(new Option(options.length ? 'Selecciona materia y grupo' : 'Sin grupos registrados', ''), ...options);
    loadCourse();
  }

  function findNewConflict(record, teacher, blocks) {
    const existing = schedule.sessions.filter((session) => session.record === record);
    const normalize = (name) => name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
    for (const { dia, inicio, fin, aula } of blocks) {
      const day = schedule.days.find(([key]) => key === dia)[1];
      const time = `${inicio}–${fin}`;
      const sameTimeAndRoom = existing.some((item) => item.day === day && item.time === time && item.room === aula);
      for (const session of schedule.sessions) {
        if (session.record === record || session.day !== day) continue;
        const [start, end] = session.time.split('–');
        if (inicio >= end || start >= fin) continue;
        const roomConflict = session.room === aula && !sameTimeAndRoom;
        const teacherConflict = normalize(session.record.teacher) === normalize(teacher)
          && !(sameTimeAndRoom && normalize(teacher) === normalize(record.teacher));
        if (roomConflict || teacherConflict) {
          return `Cruce de ${roomConflict ? 'aula' : 'docente'} el ${day.toLowerCase()} con ${session.record.subject} (${session.record.group}, ${session.time}).`;
        }
      }
    }
    return '';
  }

  async function saveSchedule(event) {
    event.preventDefault();
    const record = selectedCourse();
    if (!record || !scheduleAvailable) return;
    const blocks = Array.from(slots.children, (row) => {
      const [day, start, end, room] = row.querySelectorAll('select, input');
      return { dia: day.value, inicio: start.value, fin: end.value, aula: room.value.trim().toUpperCase() };
    });
    if (blocks.some(({ inicio, fin, aula }) => inicio >= fin || !/^[A-Z0-9-]{1,16}$/.test(aula))) {
      showStatus(scheduleStatus, 'Cada sesión necesita un aula válida y una hora de fin posterior al inicio.');
      return;
    }
    const teacher = $('admin-teacher').value.trim();
    if (!teacher) { showStatus(scheduleStatus, 'Escribe el nombre del docente.'); return; }
    if (blocks.length > 21 || blocks.some((item, index) => blocks.slice(index + 1).some((other) =>
      item.dia === other.dia && item.inicio < other.fin && other.inicio < item.fin))) {
      showStatus(scheduleStatus, 'El grupo admite hasta 21 sesiones sin cruces entre ellas.');
      return;
    }
    const conflict = findNewConflict(record, teacher, blocks);
    if (conflict) { showStatus(scheduleStatus, conflict); return; }
    const button = event.submitter;
    button.disabled = true;
    try {
      const changes = {
        p_carrera: record.career, p_semestre: record.semester, p_codigo: record.code, p_grupo: record.group,
        p_docente: teacher, p_sesiones: blocks
      };
      let error;
      if (demo) demo.saveSchedule(changes);
      else ({ error } = await supabaseClient.rpc('itiz_editar_horario', changes));
      if (error) {
        showStatus(scheduleStatus, `No se guardó el horario. ${error.message}`);
        return;
      }
      const refreshed = await schedule.loadAdjustments();
      const successMessage = demo ? 'Horario de prueba guardado en este navegador.'
        : 'Horario guardado. El mapa y Mi horario lo muestran al recargar.';
      showStatus(scheduleStatus, refreshed ? successMessage : 'Horario guardado. Recarga para volver a consultar los cambios.');
    } catch {
      showStatus(scheduleStatus, 'No se pudo verificar el guardado. Recarga antes de intentar nuevamente.');
    } finally {
      button.disabled = !selectedCourse();
    }
  }

  async function openPanel(careers) {
    for (const item of careers) $('admin-career').add(new Option(item.nombre, item.id));
    for (const [key, name] of Object.entries(schedule.careers)) scheduleCareer.add(new Option(name, key));
    for (let term = 1; term <= 9; term++) scheduleSemester.add(new Option(`${term}.º semestre`, term));
    if (demo) scheduleSemester.value = '7';
    scheduleAvailable = await schedule.ready;
    if (!scheduleAvailable) showStatus(scheduleStatus, 'No se pudo consultar el catálogo editable.');
    loadOffer();
    $('admin-content').hidden = false;
    $('admin-status').hidden = true;
  }

  async function initDemo() {
    $('admin-demo-info').hidden = false;
    $('admin-status').hidden = true;
    $('admin-demo-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      try {
        if (!demo.signIn($('admin-demo-email').value, $('admin-demo-password').value)) {
          showStatus($('admin-demo-error'), 'Usa un correo @admin.com y la contraseña de la demo.');
          return;
        }
        $('admin-demo-form').reset();
        await showDemoPanel();
      } catch {
        showStatus($('admin-demo-error'), 'No se pudo iniciar la demo. Revisa el almacenamiento del navegador.');
      }
    });
    $('admin-demo-logout').addEventListener('click', () => {
      demo.signOut();
      window.location.reload();
    });

    async function showDemoPanel() {
      await openPanel(demo.careers);
      $('admin-demo-signin').hidden = true;
      $('admin-demo-account').hidden = false;
      $('admin-demo-logout').hidden = false;
    }

    try {
      if (demo.session()) await showDemoPanel();
      else $('admin-demo-signin').hidden = false;
    } catch {
      $('admin-status').hidden = false;
      showStatus($('admin-status'), 'No se pudo abrir la demo. Revisa el almacenamiento del navegador.');
    }
  }

  async function init() {
    if (demo) return initDemo();
    const status = $('admin-status');
    $('admin-demo-link').hidden = false;
    if (!supabaseClient) { showStatus(status, 'El servicio de acceso no está disponible.'); return; }
    try {
      const { data } = await supabaseClient.auth.getUser();
      if (!data?.user) {
        showStatus(status, 'Inicia sesión para abrir Administración.');
        $('admin-login').hidden = false;
        return;
      }
      const { data: allowed, error } = await supabaseClient.rpc('itiz_es_administrador');
      if (error || !allowed) {
        showStatus(status, error ? 'El panel administrativo aún no está disponible.' : 'Esta cuenta no tiene acceso de administrador.');
        return;
      }
      supabaseClient.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_OUT' || (session && session.user.id !== data.user.id)) window.location.reload();
      });
      const { data: careers } = await supabaseClient.from('carreras').select('id,nombre').order('nombre');
      await openPanel(careers ?? []);
      $('admin-demo-link').hidden = true;
    } catch {
      showStatus(status, 'No se pudo abrir Administración.');
    }
  }

  $('admin-search').addEventListener('submit', searchAccount);
  $('admin-account').addEventListener('submit', saveAccount);
  $('admin-schedule').addEventListener('submit', saveSchedule);
  $('admin-add-slot').addEventListener('click', () => addSlot());
  scheduleCareer.addEventListener('change', loadOffer);
  scheduleSemester.addEventListener('change', loadOffer);
  course.addEventListener('change', loadCourse);
  init();
})();
