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
  const sessions = days.flatMap(([key, day]) => data.flatMap((record) =>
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

  window.ITIZ_SCHEDULE = { careers, days, sessions, roomLabel, groupType };
})();
