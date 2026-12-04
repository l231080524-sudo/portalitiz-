const roomSchedule = (() => {
  const { sessions, careers, roomLabel, groupType } = window.ITIZ_SCHEDULE;
  const section = document.getElementById('horario-salon');
  const title = document.getElementById('roomScheduleTitle');
  const message = document.getElementById('roomScheduleMessage');
  const rows = document.getElementById('roomScheduleRows');
  const table = rows.closest('.room-schedule-table-wrap');
  const career = document.getElementById('roomCareer');
  const shift = document.getElementById('roomShift');
  let currentRoom = '';

  for (const [key, name] of Object.entries(careers)) career.add(new Option(name, key));

  function render() {
    const matches = sessions.filter(({ room, record, afternoon }) =>
      room === currentRoom && (!career.value || career.value === record.career)
      && (!shift.value || afternoon === (shift.value === 'afternoon'))
    );
    const content = document.createDocumentFragment();
    for (const { day, time, record } of matches) {
      const row = document.createElement('tr');
      const type = groupType(record.group);
      for (const value of [day, time, record.subject, record.group, careers[record.career], record.teacher]) {
        row.insertCell().textContent = value;
      }
      if (type) {
        const hint = document.createElement('small');
        hint.className = 'room-group-type';
        hint.textContent = type;
        row.cells[3].append(hint);
      }
      content.append(row);
    }
    rows.replaceChildren(content);
    message.hidden = matches.length > 0;
    message.textContent = 'No hay sesiones registradas para esta aula con los filtros elegidos.';
    table.hidden = !matches.length;
  }

  function show(room) {
    currentRoom = room;
    title.textContent = `Horario · ${roomLabel(room)}`;
    section.hidden = false;
    render();
    title.focus({ preventScroll:true });
    section.scrollIntoView({ block:'start' });
  }

  career.addEventListener('change', render);
  shift.addEventListener('change', render);

  return {
    label: roomLabel,
    rooms: () => new Set(sessions.map((session) => session.room)),
    show,
    hide: () => { section.hidden = true; }
  };
})();
