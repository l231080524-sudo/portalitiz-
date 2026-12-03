(() => {
  const data = window.ITIZ_ACADEMIC_DATA;
  const days = [['lu','Lunes'],['ma','Martes'],['mi','Miércoles'],['ju','Jueves'],['vi','Viernes'],['sa','Sábado'],['do','Domingo']];
  const $ = (id) => document.getElementById(id);
  const career = $('careerFilter'), semester = $('semesterFilter'), room = $('roomFilter'), group = $('groupFilter');
  const scheduleRows = $('scheduleRows'), scheduleNotice = $('scheduleNotice');
  const initialRoom = new URLSearchParams(location.search).get('salon') || '';
  for (let i=1;i<=9;i++) semester.add(new Option(`${i}° semestre`,String(i)));
  const rooms=[...new Set(data.schedules.flatMap((record)=>Object.values(record.slots).map((slot)=>slot.split('|')[1])))].sort((a,b)=>a.localeCompare(b,'es',{numeric:true}));
  for (const value of rooms) room.add(new Option(value.startsWith('LAB')?`Laboratorio ${value}`:`Salón ${value}`,value));
  if (initialRoom) {
    if (![...room.options].some((option)=>option.value===initialRoom)) room.add(new Option(initialRoom.startsWith('LAB')?`Laboratorio ${initialRoom}`:`Salón ${initialRoom}`,initialRoom));
    room.value=initialRoom; semester.value='all';
  }
  const escapeHtml=(value)=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');
  function roomMatches(record) {return room.value==='all'||Object.values(record.slots).some((slot)=>slot.split('|')[1]===room.value);}
  function updateGroupOptions() {
    const previous=group.value;
    const options=[...new Set(data.schedules.filter((record)=>record.career===career.value&&(semester.value==='all'||String(record.semester)===semester.value)&&roomMatches(record)).map((record)=>record.group))].sort((a,b)=>a.localeCompare(b,'es',{numeric:true}));
    group.replaceChildren(new Option('Todos los grupos','all'),...options.map((value)=>new Option(value,value)));
    group.value=options.includes(previous)?previous:'all';
  }
  function renderSchedule() {
    updateGroupOptions();
    const records=data.schedules.filter((record)=>record.career===career.value&&(semester.value==='all'||String(record.semester)===semester.value)&&(group.value==='all'||record.group===group.value)&&roomMatches(record));
    scheduleRows.innerHTML=records.map((record)=>`<tr><th scope="row" class="schedule-subject"><strong>${escapeHtml(record.code)} · ${escapeHtml(record.subject)}</strong><span>${escapeHtml(record.teacher)}</span></th><td class="schedule-short">${escapeHtml(record.group)}</td><td class="schedule-short">${escapeHtml(record.credits)}</td>${days.map(([key])=>{const slot=record.slots[key];if(!slot)return '<td class="schedule-empty">—</td>';const [time,roomNumber]=slot.split('|');return `<td><span class="schedule-time">${escapeHtml(time)}</span><small>${roomNumber.startsWith('LAB')?`Laboratorio ${escapeHtml(roomNumber)}`:`Salón ${escapeHtml(roomNumber)}`}</small></td>`;}).join('')}</tr>`).join('');
    $('scheduleCount').textContent=`${records.length} grupo${records.length===1?'':'s'}`;
    const message=!records.length?'No hay grupos con esos filtros. Elige otro semestre, grupo o salón.':'';
    scheduleNotice.textContent=message; scheduleNotice.classList.toggle('hidden',!message);
  }
  function renderCurriculum() {
    const selected=data.curricula[career.value];
    const terms=semester.value==='all'?selected.semesters.map((courses,index)=>({number:index+1,courses})):[{number:Number(semester.value),courses:selected.semesters[Number(semester.value)-1]||[]}];
    const count=terms.reduce((sum,item)=>sum+item.courses.length,0);
    $('curriculumTitle').textContent=semester.value==='all'?'Retícula de materias':`Materias de ${semester.value}° semestre`;
    $('curriculumSummary').textContent=`${selected.name} · ${count} materias en ${terms.length} semestre${terms.length===1?'':'s'}.`;
    $('curriculumCourses').innerHTML=terms.map(({number,courses})=>`<section class="curriculum-term" aria-label="${number}° semestre"><h3>${number}° semestre</h3><ul>${courses.map(([code,name,status])=>`<li><span class="curriculum-code">${escapeHtml(code)}</span><span class="curriculum-name">${escapeHtml(name)}</span>${status?`<span class="curriculum-status">${escapeHtml(status)}</span>`:''}</li>`).join('')}</ul></section>`).join('');
  }
  function render(){renderSchedule();renderCurriculum();}
  career.addEventListener('change',render); semester.addEventListener('change',render); room.addEventListener('change',render); group.addEventListener('change',renderSchedule);
  render();
})();
