(() => {
  if (new URLSearchParams(window.location.search).get('demo') !== '1') return;

  const accountKey = 'itiz:admin-demo:cuenta';
  const scheduleKey = 'itiz:admin-demo:horarios';
  const sessionKey = 'itiz:admin-demo:sesion';
  const sampleAccount = {
    correo: 'alumno@ejemplo.invalid', nombre: 'Estudiante de ejemplo', carrera_id: 1, semestre: 7,
    administrador: false, perfil_alumno: true
  };

  // El catálogo de la demo usa únicamente personas y grupos ficticios.
  window.ITIZ_ACADEMIC_DATA.schedules = [
    { career: 'sistemas', semester: 7, code: 'DEMO01', subject: 'Desarrollo web', group: 'S7A',
      teacher: 'Docente de ejemplo A', slots: { lu: '09:00–11:00|7' } },
    { career: 'sistemas', semester: 7, code: 'DEMO01', subject: 'Desarrollo web', group: 'S7V',
      teacher: 'Docente de ejemplo B', slots: { ma: '15:00–17:00|8' } },
    { career: 'sistemas', semester: 7, code: 'DEMO02', subject: 'Redes de computadoras', group: 'S7A',
      teacher: 'Docente de ejemplo C', slots: { lu: '11:00–13:00|7' } }
  ];

  const matches = (first, second) => first.carrera === second.carrera && first.semestre === second.semestre
    && first.codigo === second.codigo && first.grupo === second.grupo;

  window.ITIZ_ADMIN_DEMO = {
    careers: ['Sistemas Computacionales', 'Mecatrónica', 'Gestión Empresarial', 'Ingeniería Industrial']
      .map((nombre, index) => ({ id: index + 1, nombre })),
    session: () => sessionStorage.getItem(sessionKey),
    signIn(email, password) {
      const address = email.trim().toLowerCase();
      if (!/^[^@\s]+@admin\.com$/.test(address) || password !== 'DemoITIZ2026') return false;
      sessionStorage.setItem(sessionKey, address);
      return true;
    },
    signOut: () => sessionStorage.removeItem(sessionKey),
    findAccount(email) {
      if (email.trim().toLowerCase() !== sampleAccount.correo) return null;
      return JSON.parse(localStorage.getItem(accountKey)) ?? { ...sampleAccount };
    },
    saveAccount(changes) {
      localStorage.setItem(accountKey, JSON.stringify({ ...sampleAccount, nombre: changes.p_nombre,
        carrera_id: changes.p_carrera, semestre: changes.p_semestre, administrador: changes.p_admin }));
    },
    adjustments: () => JSON.parse(localStorage.getItem(scheduleKey)) ?? [],
    saveSchedule({ p_carrera, p_semestre, p_codigo, p_grupo, p_docente, p_sesiones }) {
      const next = { carrera: p_carrera, semestre: p_semestre, codigo: p_codigo, grupo: p_grupo,
        docente: p_docente, sesiones: p_sesiones };
      localStorage.setItem(scheduleKey, JSON.stringify([...this.adjustments().filter((item) => !matches(item, next)), next]));
    }
  };
})();
