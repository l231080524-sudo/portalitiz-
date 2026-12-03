const roomSchedule = (() => {
  const section = document.getElementById('horario-salon');
  const title = document.getElementById('roomScheduleTitle');
  const message = document.getElementById('roomScheduleMessage');
  const rows = document.getElementById('roomScheduleRows');
  const table = rows.closest('.room-schedule-table-wrap');
  const weekdays = [
    ['lu', 'Lunes'], ['ma', 'Martes'], ['mi', 'Miércoles'], ['ju', 'Jueves'],
    ['vi', 'Viernes'], ['sa', 'Sábado'], ['do', 'Domingo']
  ];

  function label(room) {
    return room.startsWith('LAB') ? `Laboratorio ${room}` : `Salón ${room}`;
  }

  function show(room) {
    const records = window.ITIZ_ACADEMIC_DATA?.schedules;
    const scheduleRows = document.createDocumentFragment();

    for (const [day, dayName] of weekdays) {
      const sessions = [];
      for (const record of records ?? []) {
        const slot = record.slots[day];
        if (!slot) continue;
        const [time, classroom] = slot.split('|');
        if (classroom === room) sessions.push({ time, record });
      }

      sessions.sort((a, b) => a.time.localeCompare(b.time));
      for (const { time, record } of sessions) {
        const row = document.createElement('tr');
        for (const value of [dayName, time, record.subject, record.group, record.teacher]) {
          const cell = row.insertCell();
          cell.textContent = value;
        }
        scheduleRows.append(row);
      }
    }

    const hasSessions = scheduleRows.childElementCount > 0;
    title.textContent = `Horario · ${label(room)}`;
    message.textContent = records
      ? 'Todavía no hay clases registradas para este salón.'
      : 'No se pudo cargar el horario. Vuelve a cargar la página.';
    message.hidden = hasSessions;
    table.hidden = !hasSessions;
    rows.replaceChildren(scheduleRows);
    section.hidden = false;

    title.focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start' });
  }

  function hide() {
    section.hidden = true;
  }

  return { label, show, hide };
})();
