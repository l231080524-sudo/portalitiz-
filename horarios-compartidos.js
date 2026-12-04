(() => {
  const careers = Object.freeze({
    sistemas: 'Sistemas Computacionales',
    gestion: 'Gestión Empresarial',
    industrial: 'Ingeniería Industrial',
    mecatronica: 'Mecatrónica'
  });
  const days = [
    ['lu','Lunes'], ['ma','Martes'], ['mi','Miércoles'], ['ju','Jueves'],
    ['vi','Viernes'], ['sa','Sábado'], ['do','Domingo']
  ];
  const afternoonStart = '14:00';
  const roomLabel = (room) => /^\d+$/.test(room) ? `Salón ${room}` : `Laboratorio ${room}`;
  const data = window.ITIZ_ACADEMIC_DATA?.schedules ?? [];
  const listSessions = () => days.flatMap(([key, day]) => data.flatMap((record) =>
    [record.slots[key]].flat().filter(Boolean).map((slot) => {
      const [time, room] = slot.split('|');
      return { day, time, room, afternoon: time.slice(0, 5) >= afternoonStart, record };
    })
  ).sort((a, b) => a.time.localeCompare(b.time)));

  function groupType(group) {
    // Only codes with the explicit career/semester/shift format identify a shift.
    const suffix = /^[SGIM][1-9]([AV])$/.exec(group)?.[1];
    if (suffix === 'A') return 'Matutino (A)';
    if (suffix === 'V') return 'Vespertino o mixto (V)';
    return '';
  }

  const sessions = listSessions();
  const scheduleKey = (career, semester, code, group) => JSON.stringify([career, semester, code, group]);
  const records = new Map(data.map(({ career, semester, code, group }, index) =>
    [scheduleKey(career, semester, code, group), data[index]]));

  async function loadAdjustments() {
    const demo = window.ITIZ_ADMIN_DEMO;
    if (!demo && (typeof supabaseClient === 'undefined' || !supabaseClient)) return false;
    try {
      const { data: changes, error } = demo ? { data: demo.adjustments() }
        : await supabaseClient.from('itiz_ajustes_horario')
          .select('carrera,semestre,codigo,grupo,docente,sesiones').abortSignal(AbortSignal.timeout(5000));
      if (error || !changes) return false;
      for (const { carrera, semestre, codigo, grupo, docente, sesiones } of changes) {
        const record = records.get(scheduleKey(carrera, semestre, codigo, grupo));
        if (!record || !Array.isArray(sesiones)) continue;
        const slots = {};
        for (const { dia, inicio, fin, aula } of sesiones) {
          (slots[dia] ??= []).push(`${inicio}–${fin}|${aula}`);
        }
        record.teacher = docente;
        record.slots = slots;
      }
      sessions.splice(0, sessions.length, ...listSessions());
      return true;
    } catch {
      return false;
    }
  }

  window.ITIZ_SCHEDULE = { careers, days, sessions, roomLabel, groupType, ready: loadAdjustments(), loadAdjustments };
})();
