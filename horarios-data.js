const curricula = {
  sistemas: {
    name: 'Ingeniería en Sistemas Computacionales',
    semesters: [
      [
        ['ACF0901','Cálculo Diferencial'],['SCD1008','Fundamentos de Programación'],['ACA0907','Taller de Ética'],['AEF1041','Matemáticas Discretas'],['SCH1024','Taller de Administración'],['ACD0908','Fundamentos de Investigación']
      ],
      [
        ['ACF0902','Cálculo Integral'],['SCD1020','Programación Orientada a Objetos'],['AEC1008','Contabilidad Financiera'],['AEC1058','Química'],['ACF0903','Álgebra Lineal'],['AEF1052','Probabilidad y Estadística']
      ],
      [
        ['ACF0904','Cálculo Vectorial'],['AED1026','Estructura de Datos'],['SCC1005','Cultura Empresarial'],['SCC1013','Investigación de Operaciones'],['ACD0908','Desarrollo Sustentable'],['SCF1006','Física General']
      ],
      [
        ['ACF0905','Ecuaciones Diferenciales'],['SCC1017','Métodos Numéricos'],['SCD1005','Tópicos Avanzados de Programación'],['AEF1031','Fundamentos de Base de Datos'],['SCD1022','Simulación'],['SCD1018','Principios Eléctricos y Aplicaciones Digitales']
      ],
      [
        ['SCC1010','Graficación'],['AEC1034','Fundamentos de Telecomunicaciones'],['AEC1061','Sistemas Operativos'],['SCA1025','Taller de Bases de Datos'],['SCC1007','Fundamentos de Ingeniería de Software'],['SCD1003','Arquitectura de Computadoras']
      ],
      [
        ['SCD1015','Lenguajes y Autómatas I'],['SCD1021','Redes de Computadoras'],['SCA1026','Taller de Sistemas Operativos'],['SCB1001','Administración de Base de Datos'],['SCD1011','Ingeniería de Software'],['SCC1014','Lenguajes de Interfaz'],['AEB1055','Programación Web']
      ],
      [
        ['SCD1016','Lenguajes y Autómatas II','Cursando'],['SCD1004','Conmutación y Enrutamiento de Redes de Datos','Cursando'],['ACA0909','Taller de Investigación I','Cursando'],['SCG1009','Gestión de Proyectos de Software','Cursando'],['SCD1003','Sistemas Programables','Cursando'],['DWH-2401','Servicios para la Web','Cursando'],['DWB-2402','Tópicos Selectos de Programación Web','Cursando']
      ],
      [
        ['SCC1019','Programación Lógica y Funcional'],['SCA1002','Administración de Redes'],['ACA0910','Taller de Investigación II'],['DWB-2403','Programación de Dispositivos Móviles'],['DWH-2405','Seguridad Web'],['SCC1012','Inteligencia Artificial'],['DWC-2404','Web Mining'],['DWP-2406','Legislación Informática']
      ],
      [['ISCRES','Residencias Profesionales'],['ACTEXT','Actividades Complementarias'],['SERSOC','Servicio Social']]
    ]
  },
  gestion: {
    name: 'Ingeniería en Gestión Empresarial',
    semesters: [
      [['ACC0906','Fundamentos de Investigación'],['ACF0901','Cálculo Diferencial'],['GEC-2305','Desarrollo Humano'],['AEF1074','Fundamentos de Gestión Empresarial'],['GEC0913','Fundamentos de Física'],['GEF0914','Fundamentos de Química']],
      [['AEB1082','Software de Aplicación Ejecutiva'],['ACF0902','Cálculo Integral'],['GED0904','Contabilidad Orientada a los Negocios'],['AEC1014','Dinámica Social'],['ACA0907','Taller de Ética'],['GEE0925','Legislación Laboral']],
      [['AEC1078','Marco Legal de las Organizaciones'],['GED0929','Probabilidad y Estadística Descriptiva'],['GED0905','Costos Empresariales'],['GEC0919','Habilidades Directivas I'],['AEF1071','Economía Empresarial'],['ACF0903','Álgebra Lineal']],
      [['GEF0922','Ingeniería Económica'],['GEG0910','Estadística Inferencial I'],['GED0923','Instrumentos de Presupuestación Empresarial'],['GED0920','Habilidades Directivas II'],['GEF0909','Entorno Macroeconómico'],['AEF1076','Investigación de Operaciones']],
      [['AEF1073','Finanzas en las Organizaciones'],['GEG0911','Estadística Inferencial II','Cursando'],['GEF0921','Ingeniería de Procesos'],['AEF1075','Gestión del Capital Humano'],['ACD0908','Desarrollo Sustentable'],['GEF0927','Mercadotecnia']],
      [['GEF0901','Administración de la Salud y Seguridad Ocupacional'],['AED0972','El Emprendedor y la Innovación','Cursando'],['GEC0916','Gestión de la Producción I','Cursando'],['AED1015','Diseño Organizacional'],['GED0928','Plan de Negocios','Cursando'],['GED0930','Sistemas de Información de la Mercadotecnia']],
      [['AED1069','Calidad Aplicada a la Gestión Empresarial'],['ACA0909','Taller de Investigación I','Cursando'],['GEC0917','Gestión de la Producción II'],['AED0908','Gestión Estratégica','Cursando'],['IEF-2401','Inteligencia Financiera en los Negocios'],['IEG-2402','Estadística Aplicada a Inteligencia Artificial'],['IEC-2403','Marco Legal de la Inteligencia Artificial']],
      [['ACA0910','Taller de Investigación II'],['AEB1045','Mercadotecnia Electrónica'],['GEF0902','Cadena de Suministros'],['IEG-2404','Estadística en Manejo de Datos para la Toma de Decisiones'],['IED-2405','Seminario de Actualización Tecnológica'],['IEC-2406','Talento Humano y Tecnológico']],
      [['IGERES','Residencias Profesionales'],['ACTEXT','Actividades Complementarias'],['SERSOC','Servicio Social']]
    ]
  }
};

const schedules = [];
const add = (semester, code, subject, group, credits, teacher, slots) => schedules.push({ career:'sistemas', semester, code, subject, group, credits, teacher, slots });
const addGestion = (semester, code, subject, group, credits, teacher, slots) => schedules.push({ career:'gestion', semester, code, subject, group, credits, teacher, slots });

// Sistemas, primer semestre
add(1,'ACA0907','Taller de Ética','PS4',4,'Pérez Armendáriz Elizabeth',{ma:'15:00–17:00|16',ju:'14:00–16:00|16'});
add(1,'ACA0907','Taller de Ética','TES',4,'Jiménez Lozada María de Lourdes',{ma:'17:00–19:00|17',vi:'18:00–20:00|17'});
add(1,'AEF1041','Matemáticas Discretas','MDS',5,'Fuentes Martínez Josué Isaac',{lu:'16:00–18:00|17',ma:'19:00–20:00|17',ju:'18:00–20:00|17'});
add(1,'ACF0901','Cálculo Diferencial','CDP',5,'González Saldaña Joaquín',{ma:'17:00–18:00|16',ju:'18:00–20:00|16',vi:'16:00–18:00|16'});
add(1,'ACF0901','Cálculo Diferencial','DCP',5,'Vázquez Pérez José Salomón',{ma:'07:00–09:00|17',mi:'11:00–13:00|17',vi:'11:00–12:00|17'});
add(1,'ACF0901','Cálculo Diferencial','DFC',5,'Vázquez Pérez José Salomón',{lu:'07:00–09:00|12',ma:'11:00–12:00|12',ju:'07:00–09:00|12'});
add(1,'ACD0908','Fundamentos de Investigación','FIP',4,'Gutiérrez Flores Javier',{lu:'14:00–16:00|16',mi:'13:00–14:00|16',vi:'13:00–14:00|16'});
add(1,'SCD1008','Fundamentos de Programación','PFP',5,'Flores González Juan Alberto',{ma:'14:00–15:00|16',mi:'14:00–16:00|16',vi:'14:00–16:00|16'});
add(1,'SCD1008','Fundamentos de Programación','PSE',5,'Véliz Martínez Juan Carlos',{lu:'11:00–12:00|12',mi:'07:00–09:00|12',vi:'07:00–09:00|12'});
add(1,'SCD1008','Fundamentos de Programación','SP3',5,'Flores González Juan Alberto',{ma:'14:00–15:00|16',mi:'14:00–16:00|16',vi:'14:00–16:00|16'});
add(1,'SCH1024','Taller de Administración','PAD',4,'Sánchez Paz Griselda',{ma:'09:00–11:00|12',mi:'11:00–12:00|12',ju:'13:00–14:00|12'});
add(1,'SCH1024','Taller de Administración','PTA',4,'Cruz González Rocío Aurora',{mi:'07:00–09:00|17',ju:'09:00–11:00|17'});
add(1,'SCH1024','Taller de Administración','TAS',4,'Limón Chayres Ángel',{lu:'14:00–16:00|17',ju:'14:00–16:00|17'});

// Sistemas, segundo semestre
add(2,'SCD1020','Programación Orientada a Objetos','P14',5,'Fuentes Martínez Josué Isaac',{ma:'09:00–10:00|16',mi:'07:00–09:00|16',ju:'07:00–09:00|16'});
add(2,'SCD1020','Programación Orientada a Objetos','SP7',5,'Fuentes Martínez Josué Isaac',{ma:'09:00–10:00|16',mi:'07:00–09:00|16',ju:'07:00–09:00|16'});
add(2,'ACF0903','Álgebra Lineal','IP7',5,'León Aguilar Sandra',{lu:'11:00–13:00|9',mi:'12:00–14:00|9',ju:'13:00–14:00|9'});
add(2,'ACF0903','Álgebra Lineal','MP6',5,'Gutiérrez Flores Javier',{lu:'12:00–13:00|15',mi:'11:00–13:00|15',ju:'11:00–13:00|15'});
add(2,'ACF0903','Álgebra Lineal','SP3',5,'Gutiérrez Flores Javier',{ma:'11:00–13:00|16',ju:'13:00–14:00|16',vi:'11:00–13:00|16'});
add(2,'ACF0903','Álgebra Lineal','SP8',5,'Gutiérrez Flores Javier',{ma:'11:00–13:00|16',ju:'13:00–14:00|16',vi:'11:00–13:00|16'});
add(2,'AEC1008','Contabilidad Financiera','SP6',4,'Lemus Hernández Martha Patricia',{lu:'09:00–11:00|16',mi:'09:00–11:00|16'});
add(2,'AEC1058','Química','PQP',4,'Guzmán Olivares Alejandro',{lu:'07:00–09:00|16',vi:'07:00–09:00|16'});
add(2,'AEC1058','Química','SP4',4,'Guzmán Olivares Alejandro',{lu:'07:00–09:00|16',vi:'07:00–09:00|16'});
add(2,'AEF1052','Probabilidad y Estadística','IP7',5,'Ortiz López Fernando',{ma:'11:00–13:00|27',vi:'11:00–13:00|27'});
add(2,'AEF1052','Probabilidad y Estadística','SP2',5,'Ortiz López Fernando',{ma:'10:00–11:00|16',mi:'11:00–13:00|16',ju:'09:00–11:00|16'});
add(2,'ACF0902','Cálculo Integral','SP1',5,'Vázquez Ramírez Efraín Alberto',{lu:'12:00–13:00|16',ju:'11:00–13:00|16',vi:'09:00–11:00|16'});

// Sistemas, tercer semestre
add(3,'SCC1013','Investigación de Operaciones','P12',4,'Pérez Garcés Alejandro',{lu:'10:00–12:00|4',ma:'09:00–11:00|4'});
add(3,'SCC1013','Investigación de Operaciones','P13',4,'Guerrero Martínez Andrés',{lu:'14:00–16:00|2',mi:'14:00–16:00|2'});
add(3,'SCC1013','Investigación de Operaciones','SP5',4,'Pérez Garcés Alejandro',{ju:'07:00–09:00|2',vi:'09:00–11:00|2'});
add(3,'SCC1013','Investigación de Operaciones','SP7',4,'Pérez Garcés Alejandro',{ju:'07:00–09:00|2',vi:'09:00–11:00|2'});
add(3,'SCC1005','Cultura Empresarial','CE3',4,'Sánchez Paz Griselda',{ma:'11:00–13:00|4',ju:'11:00–13:00|4'});
add(3,'SCC1005','Cultura Empresarial','PCE',4,'Valencia Morales Alma Delia',{lu:'10:00–12:00|2',ju:'09:00–11:00|2'});
add(3,'SCC1005','Cultura Empresarial','PS6',4,'Limón Chayres Ángel',{lu:'17:00–19:00|2',ma:'16:00–18:00|2'});
add(3,'SCC1005','Cultura Empresarial','SP4',4,'Valencia Morales Alma Delia',{lu:'10:00–12:00|2',ju:'09:00–11:00|2'});
add(3,'ACF0904','Cálculo Vectorial','CVS',5,'León Aguilar Sandra',{ma:'09:00–11:00|13',mi:'11:00–12:00|13',ju:'11:00–13:00|13'});
add(3,'ACF0904','Cálculo Vectorial','PCV',5,'León Aguilar Sandra',{lu:'08:00–10:00|30',ju:'09:00–11:00|30',vi:'11:00–12:00|30'});
add(3,'ACF0904','Cálculo Vectorial','PS0',5,'Texcucano Hernández Antelmo',{ma:'08:00–10:00|2',mi:'09:00–11:00|2',vi:'11:00–12:00|2'});
add(3,'ACF0904','Cálculo Vectorial','PS1',5,'González Saldaña Joaquín',{ma:'18:00–20:00|2',ju:'17:00–18:00|2',vi:'18:00–20:00|2'});
add(3,'ACF0904','Cálculo Vectorial','PS4',5,'González Saldaña Joaquín',{ma:'18:00–20:00|2',ju:'17:00–18:00|2',vi:'18:00–20:00|2'});
add(3,'ACF0904','Cálculo Vectorial','PS9',5,'Texcucano Hernández Antelmo',{lu:'07:00–08:00|4',mi:'11:00–13:00|4',ju:'09:00–11:00|4'});
add(3,'ACF0904','Cálculo Vectorial','SP2',5,'Texcucano Hernández Antelmo',{ma:'08:00–10:00|2',mi:'09:00–11:00|2',vi:'11:00–12:00|2'});
add(3,'ACF0904','Cálculo Vectorial','SP9',5,'Texcucano Hernández Antelmo',{lu:'07:00–08:00|4',mi:'11:00–13:00|4',ju:'09:00–11:00|4'});
add(3,'SCF1006','Física General','P15',5,'Polina Saldivar Armando',{lu:'16:00–17:00|2',ma:'14:00–16:00|2',mi:'17:00–18:00|2',vi:'15:00–16:00|2'});
add(3,'SCF1006','Física General','P16',5,'Gallegos Munguía Fernando',{lu:'08:00–10:00|4',mi:'09:00–11:00|4',vi:'11:00–12:00|4'});
add(3,'SCF1006','Física General','SP6',5,'Gallegos Munguía Fernando',{lu:'07:00–08:00|2',mi:'11:00–13:00|2',vi:'07:00–09:00|2'});
add(3,'AED1026','Estructura de Datos','P14',5,'Solano Quiroz Daniela',{mi:'13:00–14:00|4',ju:'07:00–09:00|4',vi:'09:00–11:00|4'});
add(3,'AED1026','Estructura de Datos','PS2',5,'Pedraza Cruz Francisco Iván',{mi:'16:00–17:00|2',ju:'14:00–16:00|2',vi:'13:00–15:00|2'});
add(3,'AED1026','Estructura de Datos','PS8',5,'Solano Quiroz Daniela',{mi:'13:00–14:00|4',ju:'07:00–09:00|4',vi:'09:00–11:00|4'});
add(3,'AED1026','Estructura de Datos','SP3',5,'Pedraza Cruz Francisco Iván',{lu:'12:00–13:00|2',ma:'11:00–13:00|2',ju:'11:00–13:00|2'});
add(3,'AED1026','Estructura de Datos','SP8',5,'Solano Quiroz Daniela',{mi:'13:00–14:00|4',ju:'07:00–09:00|4',vi:'09:00–11:00|4'});
add(3,'ACD0908','Desarrollo Sustentable','PS1',5,'Martínez Saucedo Víctor',{lu:'08:00–10:00|2',ma:'10:00–11:00|2',mi:'07:00–09:00|2'});
add(3,'ACD0908','Desarrollo Sustentable','PS3',5,'Martínez Saucedo Víctor',{lu:'08:00–10:00|2',ma:'10:00–11:00|2',mi:'07:00–09:00|2'});
add(3,'ACD0908','Desarrollo Sustentable','PS5',5,'Martínez Saucedo Víctor',{lu:'12:00–13:00|4',ma:'07:00–09:00|4',vi:'07:00–09:00|4'});
add(3,'ACD0908','Desarrollo Sustentable','SP5',5,'Martínez Saucedo Víctor',{lu:'08:00–10:00|2',ma:'10:00–11:00|2',mi:'07:00–09:00|2'});

// Sistemas, cuarto semestre
add(4,'ACF0905','Ecuaciones Diferenciales','S4A',5,'Tocohua Rojas René',{lu:'07:00–09:00|5',mi:'07:00–09:00|5',vi:'09:00–10:00|5'});
add(4,'SCD1018','Principios Eléctricos y Aplicaciones Digitales','S4A',5,'Jiménez González David',{ma:'09:00–11:00|5',mi:'13:00–14:00|5',vi:'10:00–12:00|5'});
add(4,'SCD1005','Tópicos Avanzados de Programación','S4A',5,'Fuentes Martínez Josué Isaac',{ma:'07:00–09:00|5',mi:'09:00–11:00|5',ju:'10:00–11:00|5'});
add(4,'SCD1022','Simulación','S4A',5,'Jiménez González David',{ma:'11:00–13:00|5',mi:'11:00–13:00|5',ju:'13:00–14:00|5'});
add(4,'AEF1031','Fundamentos de Base de Datos','S4A',5,'Fuentes Martínez Josué Isaac',{lu:'09:00–11:00|5',ju:'09:00–10:00|5',vi:'07:00–09:00|5'});
add(4,'SCC1017','Métodos Numéricos','S4A',4,'Texcucano Hernández Antelmo',{ju:'11:00–13:00|5',vi:'12:00–14:00|5'});

// Sistemas, quinto semestre
add(5,'AEC1034','Fundamentos de Telecomunicaciones','S5A',4,'Flores Mandujano Carlos Omar',{lu:'09:00–11:00|23',ma:'09:00–11:00|23'});
add(5,'AEC1034','Fundamentos de Telecomunicaciones','S5B',4,'Cardel Casiano Sergio',{mi:'11:00–13:00|24',ju:'11:00–13:00|24'});
add(5,'AEC1034','Fundamentos de Telecomunicaciones','S5V',4,'Flores Mandujano Carlos Omar',{ma:'14:00–16:00|6',mi:'14:00–16:00|6'});
add(5,'SCC1007','Fundamentos de Ingeniería de Software','S5A',4,'Sánchez Sánchez Diego',{mi:'07:00–09:00|23',vi:'07:00–09:00|23'});
add(5,'SCC1007','Fundamentos de Ingeniería de Software','S5B',4,'Solano Quiroz Daniela',{mi:'09:00–11:00|24',ju:'09:00–11:00|24'});
add(5,'SCC1007','Fundamentos de Ingeniería de Software','S5V',4,'Martínez Rojas Zeltzin Yomara',{lu:'16:00–18:00|6',ju:'18:00–20:00|6'});
add(5,'SCA1025','Taller de Bases de Datos','S5A',4,'Véliz Martínez Juan Carlos',{mi:'10:00–12:00|23',ju:'09:00–11:00|23'});
add(5,'SCA1025','Taller de Bases de Datos','S5B',4,'Véliz Martínez Juan Carlos',{ma:'09:00–11:00|24',vi:'10:00–12:00|24'});
add(5,'SCA1025','Taller de Bases de Datos','S5V',4,'Flores González Juan Alberto',{mi:'17:00–19:00|6',vi:'18:00–20:00|6'});
add(5,'SCC1010','Graficación','S5A',4,'Jiménez González David',{lu:'11:00–13:00|23',ju:'07:00–09:00|23'});
add(5,'SCC1010','Graficación','S5B',4,'Geraldo Morales Erika Ivonne',{lu:'07:00–09:00|24',ma:'07:00–09:00|24'});
add(5,'SCC1010','Graficación','S5V',4,'Fuentes Martínez Josué Isaac',{lu:'18:00–20:00|6',ju:'16:00–18:00|6'});
add(5,'AEC1061','Sistemas Operativos','S5A',4,'Solano Quiroz Daniela',{ma:'11:00–13:00|23',ju:'11:00–13:00|23'});
add(5,'AEC1061','Sistemas Operativos','S5B',4,'Rosas Condado Yunetzy',{lu:'09:00–11:00|24',vi:'08:00–10:00|24'});
add(5,'AEC1061','Sistemas Operativos','S5V',4,'Martínez Rojas Zeltzin Yomara',{ma:'16:00–18:00|6',vi:'16:00–18:00|6'});
add(5,'SCD1003','Arquitectura de Computadoras','S5A',5,'Rosas Condado Yunetzy',{ma:'07:00–09:00|23',mi:'09:00–10:00|23',vi:'10:00–12:00|23'});
add(5,'SCD1003','Arquitectura de Computadoras','S5B',5,'Rosas Condado Yunetzy',{mi:'07:00–09:00|24',ju:'07:00–09:00|24',vi:'07:00–08:00|24'});
add(5,'SCD1003','Arquitectura de Computadoras','S5C',5,'Mares Rosas Luis Ángel',{lu:'07:00–09:00|LABMA',ma:'07:00–09:00|LABMA',mi:'09:00–10:00|LABMA'});
add(5,'SCD1003','Arquitectura de Computadoras','S5V',5,'Infante Villanueva Hugo Alberto',{mi:'16:00–17:00|6',ju:'14:00–16:00|6',vi:'14:00–16:00|6'});

// Sistemas, sexto semestre
add(6,'SCD1015','Lenguajes y Autómatas I','S6A',5,'Solano Quiroz Daniela',{lu:'11:00–12:00|25',ma:'10:00–11:00|25',mi:'07:00–09:00|25',vi:'11:00–12:00|25'});
add(6,'SCD1021','Redes de Computadora','S6A',5,'Flores Mandujano Carlos Omar',{mi:'10:00–11:00|25',ju:'11:00–13:00|25',vi:'12:00–14:00|25'});
add(6,'SCC1014','Lenguajes de Interfaz','S6A',4,'Jiménez González David',{ma:'07:00–09:00|25',ju:'09:00–11:00|25'});
add(6,'AEB1055','Programación Web','S6A',5,'Del Valle Herrejón Oscar Radames',{lu:'12:00–14:00|25',ma:'09:00–10:00|25',ju:'07:00–09:00|25'});
add(6,'SCD1011','Ingeniería de Software','S6A',5,'Sánchez Sánchez Diego',{lu:'07:00–09:00|25',mi:'09:00–10:00|25',vi:'09:00–11:00|25'});
add(6,'SCB1001','Administración de Base de Datos','S6A',5,'Véliz Martínez Juan Carlos',{lu:'09:00–11:00|25',ma:'11:00–13:00|25',mi:'13:00–14:00|25'});
add(6,'SCA1026','Taller de Sistemas Operativos','S6A',4,'Solano Quiroz Daniela',{ma:'13:00–14:00|25',mi:'11:00–13:00|25',ju:'13:00–14:00|25'});

// Sistemas, séptimo semestre
add(7,'SCD1016','Lenguajes y Autómatas II','S7A',5,'Parra Hernández Abiel Tomás',{lu:'11:00–12:00|7',ma:'11:00–13:00|7',vi:'11:00–13:00|7'});
add(7,'SCD1016','Lenguajes y Autómatas II','S7V',5,'Parra Hernández Abiel Tomás',{lu:'13:00–15:00|8',mi:'13:00–15:00|8',ju:'14:00–15:00|8'});
add(7,'SCD1004','Conmutación y Enrutamiento de Redes de Datos','S7A',5,'Ramírez Bustos Carlos Fabián',{lu:'09:00–11:00|7',ma:'09:00–11:00|7',ju:'07:00–08:00|7'});
add(7,'SCD1004','Conmutación y Enrutamiento de Redes de Datos','S7V',5,'Ramírez Bustos Carlos Fabián',{ma:'13:00–15:00|8',ju:'13:00–14:00|8',vi:'13:00–15:00|8'});
add(7,'DWB-2402','Tópicos Selectos de Programación Web','S7A',5,'Orquídea Acevedo Calderón',{ma:'13:00–14:00|7',ju:'12:00–14:00|7',vi:'09:00–11:00|7'});
add(7,'DWB-2402','Tópicos Selectos de Programación Web','S7V',5,'Orquídea Acevedo Calderón',{lu:'17:00–18:00|8',ma:'17:00–18:00|8',ju:'15:00–17:00|8',vi:'15:00–16:00|8'});
add(7,'DWH-2401','Servicios para la Web','S7A',4,'Flores Mandujano Carlos Omar',{lu:'12:00–14:00|7',mi:'12:00–14:00|7'});
add(7,'DWH-2401','Servicios para la Web','S7V',4,'Fuentes Martínez Josué Isaac',{ma:'15:00–17:00|8',mi:'16:00–18:00|8'});
add(7,'ACA0909','Taller de Investigación I','S7A',4,'Orquídea Acevedo Calderón',{mi:'08:00–10:00|7',ju:'09:00–10:00|7',vi:'13:00–14:00|7'});
add(7,'ACA0909','Taller de Investigación I','S7V',4,'Herrera Zúñiga Leonardo David',{mi:'18:00–20:00|8',vi:'16:00–18:00|8'});
add(7,'SCG1009','Gestión de Proyectos de Software','S7A',6,'Rosas Condado Yunetzy',{lu:'07:00–09:00|7',mi:'10:00–12:00|7',ju:'10:00–12:00|7'});
add(7,'SCG1009','Gestión de Proyectos de Software','S7V',6,'Flores González Juan Alberto',{lu:'18:00–20:00|8',ma:'18:00–20:00|8',ju:'18:00–20:00|8'});
add(7,'SCD1003','Sistemas Programables','S7A',4,'Solano Quiroz Daniela',{ma:'07:00–09:00|7',vi:'07:00–09:00|7'});
add(7,'SCD1003','Sistemas Programables','S7V',4,'Infante Villanueva Hugo Alberto',{lu:'15:00–17:00|8',mi:'15:00–16:00|8',ju:'17:00–18:00|8'});

// Sistemas, octavo semestre
add(8,'SCA1002','Administración de Redes','S8A',4,'Cardel Casiano Sergio',{ma:'12:00–14:00|26',mi:'13:00–14:00|26',ju:'13:00–14:00|26'});
add(8,'SCA1002','Administración de Redes','S8V',4,'Orquídea Acevedo Calderón',{lu:'18:00–19:00|3',mi:'14:00–16:00|3',vi:'17:00–18:00|3'});
add(8,'SCC1019','Programación Lógica y Funcional','S8A',4,'Mares Rosas Luis Angel',{lu:'11:00–12:00|26',ju:'09:00–11:00|26',vi:'11:00–12:00|26'});
add(8,'SCC1019','Programación Lógica y Funcional','S8V',4,'Solano Quiroz Daniela',{lu:'13:00–15:00|3',ju:'14:00–16:00|3'});
add(8,'DWH-2405','Seguridad Web','S8A',4,'Flores Mandujano Carlos Omar',{ma:'07:00–09:00|26',vi:'07:00–09:00|26'});
add(8,'DWH-2405','Seguridad Web','S8V',4,'Fuentes Martínez Josué Isaac',{ma:'17:00–19:00|3',mi:'18:00–20:00|3'});
add(8,'ACA0910','Taller de Investigación II','S8A',4,'Herrera Zúñiga Leonardo David',{mi:'08:00–10:00|26',vi:'09:00–11:00|26'});
add(8,'ACA0910','Taller de Investigación II','S8V',4,'Herrera Zúñiga Leonardo David',{mi:'16:00–18:00|3',vi:'18:00–20:00|3'});
add(8,'DWP-2406','Legislación Informática','S8A',3,'Llovet Velázquez Esmeralda',{ma:'10:00–12:00|26',mi:'10:00–11:00|26'});
add(8,'DWP-2406','Legislación Informática','S8V',3,'Llovet Velázquez Esmeralda',{mi:'13:00–14:00|3',ju:'16:00–18:00|3'});
add(8,'DWC-2404','Web Mining','S8A',4,'Véliz Martínez Juan Carlos',{lu:'07:00–09:00|26',ju:'07:00–09:00|26'});
add(8,'DWC-2404','Web Mining','S8V',4,'Infante Villanueva Hugo Alberto',{ma:'15:00–17:00|3',ju:'18:00–20:00|3'});
add(8,'SCC1012','Inteligencia Artificial','S8A',4,'Jiménez González David',{lu:'09:00–11:00|26',vi:'12:00–14:00|26'});
add(8,'SCC1012','Inteligencia Artificial','S8V',4,'Parra Hernández Abiel Tomás',{lu:'15:00–17:00|3',vi:'15:00–17:00|3'});
add(8,'DWB-2403','Programación de Dispositivos Móviles','S8A',5,'Parra Hernández Abiel Tomás',{lu:'12:00–13:00|26',mi:'11:00–13:00|26',ju:'11:00–13:00|26'});
add(8,'DWB-2403','Programación de Dispositivos Móviles','S8V',5,'Parra Hernández Abiel Tomás',{ma:'13:00–15:00|3',ju:'13:00–14:00|3',vi:'13:00–15:00|3'});

// Gestión Empresarial, grupos compartidos (periodo agosto–diciembre 2026).
addGestion(1,'GEF0914','Fundamentos de Química','PFQ',5,'Guzmán Olivares Alejandro',{ma:'07:00–09:00|18',mi:'09:00–11:00|18',vi:'11:00–12:00|18'});
addGestion(1,'GEF0914','Fundamentos de Química','QPG',5,'Guzmán Olivares Alejandro',{ma:'07:00–09:00|18',mi:'09:00–11:00|18',vi:'11:00–12:00|18'});
addGestion(1,'AEF1074','Fundamentos de Gestión Empresarial','PFG',5,'Lazcarro Aguilar Irma Alicia',{lu:'09:00–11:00|18',ju:'11:00–13:00|18'});
addGestion(1,'AEF1074','Fundamentos de Gestión Empresarial','PGB',5,'Titla Díaz Olga Angela',{lu:'17:00–18:00|19',ma:'18:00–20:00|19',vi:'16:00–18:00|19'});
addGestion(1,'AEF1074','Fundamentos de Gestión Empresarial','PGE',5,'Rodríguez Estrada Miguel',{ma:'14:00–16:00|18',mi:'14:00–16:00|18',vi:'13:00–14:00|18'});
addGestion(1,'ACF0901','Cálculo Diferencial','PDC',5,'González Saldaña Joaquín',{lu:'14:00–15:00|19',ma:'15:00–17:00|19',ju:'14:00–16:00|19'});
addGestion(1,'ACF0901','Cálculo Diferencial','PGC',5,'Vázquez Ramírez Efraín Alberto',{lu:'07:00–09:00|18',ma:'09:00–11:00|18',mi:'11:00–12:00|18'});
addGestion(1,'GEC0913','Fundamentos de Física','FFP',4,'Gallegos Munguía Fernando',{lu:'11:00–13:00|18',vi:'09:00–11:00|18'});
addGestion(1,'GEC0913','Fundamentos de Física','PFF',4,'Polina Saldivar Armando',{ma:'18:00–20:00|18',mi:'18:00–20:00|18'});

addGestion(2,'GEE0925','Legislación Laboral','PG5',4,'Llovet Velázquez Esmeralda',{mi:'11:00–13:00|19',vi:'11:00–13:00|19'});
addGestion(2,'GEE0925','Legislación Laboral','PG9',4,'Llovet Velázquez Esmeralda',{mi:'11:00–13:00|19',vi:'11:00–13:00|19'});
for (const group of ['G04','GP8','PG0','PG8']) addGestion(2,'ACF0902','Cálculo Integral',group,5,'Vázquez Ramírez Efraín Alberto',{ma:'11:00–12:00|19',mi:'07:00–09:00|19',vi:'07:00–09:00|19'});
addGestion(2,'ACA0907','Taller de Ética','G2P',4,'Bello Mondragón Tania',{lu:'07:00–09:00|19',ju:'07:00–09:00|19'});
addGestion(2,'ACA0907','Taller de Ética','P11',4,'Bello Mondragón Tania',{lu:'07:00–09:00|19',ju:'07:00–09:00|19'});
addGestion(2,'AEC1014','Dinámica Social','G13',4,'Sánchez Paz Griselda',{ma:'07:00–09:00|19',mi:'09:00–11:00|19'});
addGestion(2,'AEC1014','Dinámica Social','G0P',4,'Sánchez Paz Griselda',{ma:'07:00–09:00|19',mi:'09:00–11:00|19'});
addGestion(2,'AEB1082','Software de Aplicación Ejecutiva','GP5',5,'Ortiz Escamilla Karina',{lu:'09:00–11:00|19',ju:'11:00–12:00|19',vi:'09:00–11:00|19'});
addGestion(2,'GED0904','Contabilidad Orientada a los Negocios','G2A',5,'López Casillas Viridiana Guadalupe',{lu:'11:00–12:00|19',ma:'09:00–11:00|19',ju:'09:00–11:00|19'});

addGestion(3,'GED0905','Costos Empresariales','G4P',5,'Sánchez Paz Griselda',{ma:'13:00–14:00|10',mi:'12:00–14:00|10',ju:'07:00–09:00|10'});
addGestion(3,'GED0905','Costos Empresariales','PG4',5,'Gines Zárate Araceli',{ma:'17:00–19:00|10',ju:'18:00–20:00|10',vi:'15:00–16:00|10'});
addGestion(3,'GEC0919','Habilidades Directivas I','G18',4,'Titla Díaz Olga Angela',{lu:'18:00–20:00|10',mi:'18:00–20:00|10'});
addGestion(3,'GEC0919','Habilidades Directivas I','G3P',4,'Rodríguez Arpaiz Juan Carlos',{ma:'09:00–11:00|10',vi:'09:00–11:00|10'});
addGestion(3,'GEC0919','Habilidades Directivas I','P18',4,'Hernández Herrera Mary Carmen',{ma:'14:00–16:00|11',ju:'14:00–16:00|11'});
addGestion(3,'GEC0919','Habilidades Directivas I','PG5',4,'Titla Díaz Olga Angela',{lu:'18:00–20:00|10',mi:'18:00–20:00|10'});
for (const group of ['BPP','PBP','PPB']) addGestion(3,'GED0929','Probabilidad y Estadística Descriptiva',group,5,'Ruiz Castillo Rafael',{lu:'18:00–20:00|11',ma:'17:00–19:00|11',ju:'17:00–18:00|11'});
addGestion(3,'GED0929','Probabilidad y Estadística Descriptiva','GP3',5,'Ruiz Castillo Rafael',{ma:'19:00–20:00|10',mi:'16:00–18:00|10',vi:'18:00–20:00|10'});
addGestion(3,'GED0929','Probabilidad y Estadística Descriptiva','P05',5,'Ruiz Castillo Rafael',{ma:'19:00–20:00|10',mi:'16:00–18:00|10',vi:'18:00–20:00|10'});
addGestion(3,'GED0929','Probabilidad y Estadística Descriptiva','PG8',5,'Ortiz López Fernando',{lu:'09:00–10:00|10',mi:'09:00–11:00|10',ju:'11:00–13:00|10'});
addGestion(3,'GED0929','Probabilidad y Estadística Descriptiva','PPP',5,'Ruiz Castillo Rafael',{ma:'19:00–20:00|10',mi:'16:00–18:00|10',vi:'18:00–20:00|10'});
addGestion(3,'AEC1078','Marco Legal de las Organizaciones','PG3',4,'Reyes Díaz Oscar',{ju:'16:00–18:00|10',vi:'16:00–18:00|10'});
addGestion(3,'ACF0903','Álgebra Lineal','G3P',5,'Pérez Garcés Alejandro',{lu:'15:00–17:00|10',ma:'16:00–17:00|10',mi:'14:00–16:00|10'});
addGestion(3,'ACF0903','Álgebra Lineal','G8P',5,'González Saldaña Joaquín',{lu:'16:00–18:00|11',mi:'18:00–20:00|11',vi:'15:00–16:00|11'});
addGestion(3,'ACF0903','Álgebra Lineal','G92',5,'Pérez Garcés Alejandro',{lu:'15:00–17:00|10',ma:'16:00–17:00|10',mi:'14:00–16:00|10'});
addGestion(3,'ACF0903','Álgebra Lineal','GP8',5,'Vázquez Pérez José Salomón',{mi:'07:00–09:00|10',ju:'09:00–10:00|10',vi:'07:00–09:00|10'});
addGestion(3,'ACF0903','Álgebra Lineal','PG1',5,'Pérez Garcés Alejandro',{lu:'15:00–17:00|10',ma:'16:00–17:00|10',mi:'14:00–16:00|10'});
addGestion(3,'AEF1071','Economía Empresarial','G91',5,'Luna Pliego Miguel Ángel',{lu:'17:00–18:00|10',ma:'14:00–16:00|10',ju:'14:00–16:00|10'});
addGestion(3,'AEF1071','Economía Empresarial','GBV',5,'Luna Pliego Miguel Ángel',{lu:'14:00–16:00|11',mi:'14:00–16:00|11'});
addGestion(3,'AEF1071','Economía Empresarial','GV3',5,'Luna Pliego Miguel Ángel',{lu:'17:00–18:00|10',ma:'14:00–16:00|10',ju:'14:00–16:00|10'});
addGestion(3,'AEF1071','Economía Empresarial','H5P',5,'Luna Pliego Miguel Ángel',{ma:'11:00–13:00|10',mi:'11:00–12:00|10',vi:'11:00–13:00|10'});
addGestion(3,'AEF1071','Economía Empresarial','P96',5,'Luna Pliego Miguel Ángel',{lu:'17:00–18:00|10',ma:'14:00–16:00|10',ju:'14:00–16:00|10'});
addGestion(3,'AEF1071','Economía Empresarial','PG0',5,'Luna Pliego Miguel Ángel',{lu:'14:00–16:00|11',mi:'14:00–16:00|11'});

addGestion(4,'GEF0922','Ingeniería Económica','G4A',5,'Pérez Valle Mario José Antonio',{ma:'11:00–12:00|33',mi:'11:00–13:00|33',vi:'11:00–13:00|33'});
addGestion(4,'GED0923','Instrumentos de Presupuestación Empresarial','G4A',5,'Cruz González Rocío Aurora',{lu:'09:00–10:00|33',ma:'07:00–09:00|33',ju:'07:00–09:00|33'});
addGestion(4,'GEG0910','Estadística Inferencial I','G4A',6,'Pérez Garcés Alejandro',{lu:'07:00–09:00|33',mi:'07:00–09:00|33',vi:'07:00–09:00|33'});
addGestion(4,'GEF0909','Entorno Macroeconómico','G4A',5,'Luna Pliego Miguel Ángel',{lu:'12:00–14:00|33',ma:'10:00–11:00|33',ju:'11:00–13:00|33'});
addGestion(4,'GED0920','Habilidades Directivas II','G4A',4,'Rodríguez Arpaiz Juan Carlos',{mi:'09:00–11:00|33',ju:'09:00–11:00|33'});
addGestion(4,'AEF1076','Investigación de Operaciones','G4A',5,'Ortiz López Fernando',{lu:'10:00–12:00|33',ma:'09:00–10:00|33',vi:'09:00–11:00|33'});

addGestion(5,'GEG0911','Estadística Inferencial II','G5A',6,'Santamaría Salazar Jazmín Aide',{lu:'09:00–11:00|32',ma:'11:00–13:00|32',vi:'09:00–11:00|32'});
addGestion(5,'GEG0911','Estadística Inferencial II','G5V',6,'Polina Saldivar Armando',{lu:'13:00–16:00|20',ma:'13:00–14:00|20',vi:'13:00–15:00|20'});
addGestion(5,'AEF1075','Gestión del Capital Humano','G5A',6,'Pérez Altamirano Eric',{lu:'12:00–14:00|32',mi:'12:00–14:00|32',ju:'12:00–14:00|32'});
addGestion(5,'AEF1075','Gestión del Capital Humano','G5V',6,'Limón Chayres Ángel',{ma:'18:00–19:00|20',mi:'14:00–17:00|20',ju:'16:00–18:00|20'});
addGestion(5,'AEF1073','Finanzas en las Organizaciones','G5A',5,'Rodríguez Estrada Miguel',{lu:'11:00–12:00|32',ma:'08:00–10:00|32',ju:'09:00–11:00|32'});
addGestion(5,'AEF1073','Finanzas en las Organizaciones','G5V',5,'Gines Zárate Araceli',{lu:'18:00–20:00|20',ma:'19:00–20:00|20',mi:'18:00–20:00|20'});
addGestion(5,'GEF0927','Mercadotecnia','G5A',5,'Rodríguez Marín Alejandra Rebeca',{ma:'10:00–11:00|32',mi:'09:00–11:00|32',ju:'11:00–12:00|32',vi:'13:00–14:00|32'});
addGestion(5,'GEF0927','Mercadotecnia','G5V',5,'Titla Díaz Olga Angela',{lu:'16:00–17:00|20',ma:'16:00–18:00|20',ju:'18:00–20:00|20'});
addGestion(5,'GEF0921','Ingeniería de Procesos','G5A',5,'Pérez Bautista Félix',{ma:'07:00–08:00|32',mi:'07:00–09:00|32',vi:'07:00–09:00|32'});
addGestion(5,'GEF0921','Ingeniería de Procesos','G5V',5,'Guerrero Martínez Andrés',{ma:'15:00–16:00|20',ju:'14:00–16:00|20',vi:'15:00–17:00|20'});
addGestion(5,'GEF0921','Ingeniería de Procesos','S5D',5,'Docente no visible en la captura',{lu:'07:00–09:00|LBMAC',mi:'09:00–10:00|LBMAC'});
addGestion(5,'ACD0908','Desarrollo Sustentable','G5A',5,'Martínez Saucedo Víctor',{mi:'11:00–12:00|32',ju:'07:00–09:00|32',vi:'11:00–13:00|32'});
addGestion(5,'ACD0908','Desarrollo Sustentable','G5V',5,'Andrade García Mónica',{lu:'17:00–18:00|20',mi:'17:00–18:00|20',vi:'17:00–20:00|20'});
addGestion(5,'ACD0908','Desarrollo Sustentable','MDS',5,'Martínez Saucedo Víctor',{lu:'10:00–12:00|13',mi:'12:00–13:00|13',vi:'09:00–11:00|13'});

addGestion(6,'GED0930','Sistemas de Información de la Mercadotecnia','G6A',5,'Ramírez Herrera José Luis',{lu:'12:00–13:00|14',ma:'11:00–13:00|14',ju:'11:00–13:00|14'});
addGestion(6,'GEF0901','Administración de la Salud y Seguridad Ocupacional','G6A',5,'Luna Pliego Miguel Ángel',{ma:'07:00–09:00|14',mi:'07:00–09:00|14',vi:'07:00–08:00|14'});
addGestion(6,'GEC0916','Gestión de la Producción I','G6A',4,'Urbina Alonso Daniel',{lu:'07:00–08:00|14',ju:'07:00–09:00|14',vi:'08:00–09:00|14'});
addGestion(6,'AED1015','Diseño Organizacional','G6A',5,'Bello Mondragón Tania',{ma:'09:00–11:00|14',mi:'11:00–13:00|14',ju:'09:00–10:00|14'});
addGestion(6,'GED0928','Plan de Negocios','G6A',5,'Rodríguez Estrada Miguel',{lu:'08:00–10:00|14',mi:'10:00–11:00|14',vi:'09:00–11:00|14'});
addGestion(6,'AED0972','El Emprendedor y la Innovación','G6A',5,'Cruz González Rocío Aurora',{lu:'10:00–12:00|14',mi:'09:00–10:00|14',vi:'11:00–13:00|14'});

addGestion(7,'IEG-2402','Estadística Aplicada a Inteligencia Artificial','G7A',6,'Morlia Ramírez Miguel Ángel',{lu:'07:00–09:00|6',ma:'07:00–09:00|6',mi:'07:00–09:00|6'});
addGestion(7,'IEG-2402','Estadística Aplicada a Inteligencia Artificial','G7B',6,'Morlia Ramírez Miguel Ángel',{ju:'07:00–11:00|11',vi:'07:00–09:00|11'});
addGestion(7,'IEF-2401','Inteligencia Financiera en los Negocios','G7A',5,'Rodríguez Estrada Miguel',{lu:'10:00–11:00|6',ma:'11:00–13:00|6',ju:'08:00–09:00|6',vi:'08:00–09:00|6'});
addGestion(7,'IEF-2401','Inteligencia Financiera en los Negocios','G7B',5,'Rodríguez Estrada Miguel',{lu:'12:00–14:00|11',mi:'11:00–12:00|11',ju:'11:00–13:00|11'});
addGestion(7,'GEC0917','Gestión de la Producción II','G7A',4,'Santamaría Salazar Jazmín Aide',{ma:'09:00–11:00|6',mi:'09:00–11:00|6'});
addGestion(7,'GEC0917','Gestión de la Producción II','G7B',4,'Urbina Alonso Daniel',{lu:'09:00–11:00|11',vi:'09:00–11:00|11'});
addGestion(7,'ACA0909','Taller de Investigación I','G7A',4,'García Barberi Ximena',{ju:'10:00–12:00|6',vi:'12:00–14:00|6'});
addGestion(7,'ACA0909','Taller de Investigación I','G7B',4,'Ramírez Herrera José Luis',{ma:'07:00–09:00|11',mi:'07:00–09:00|11'});
addGestion(7,'ACA0909','Taller de Investigación I','PG7',4,'Herrera Zúñiga Leonardo David',{mi:'18:00–20:00|8',vi:'16:00–18:00|8'});
addGestion(7,'AED1069','Calidad Aplicada a la Gestión Empresarial','G7A',5,'Claudia Rodríguez Bouzas',{lu:'09:00–10:00|6',ma:'13:00–14:00|6',ju:'09:00–10:00|6',vi:'09:00–11:00|6'});
addGestion(7,'AED1069','Calidad Aplicada a la Gestión Empresarial','G7B',5,'Claudia Rodríguez Bouzas',{lu:'11:00–12:00|11',ma:'09:00–11:00|11',mi:'09:00–11:00|11'});
addGestion(7,'AED0908','Gestión Estratégica','G7A',5,'Hernández Herrera Mary Carmen',{lu:'11:00–13:00|6',mi:'11:00–12:00|6',ju:'12:00–14:00|6'});
addGestion(7,'AED0908','Gestión Estratégica','G7B',5,'Hernández Herrera Mary Carmen',{ma:'11:00–12:00|11',mi:'12:00–14:00|11',vi:'11:00–13:00|11'});
addGestion(7,'IEC-2403','Marco Legal de la Inteligencia Artificial','G7A',4,'Ortegón Martínez Itandehuitl',{lu:'13:00–14:00|6',mi:'12:00–14:00|6',vi:'11:00–12:00|6'});
addGestion(7,'IEC-2403','Marco Legal de la Inteligencia Artificial','G7B',4,'Ortegón Martínez Itandehuitl',{ma:'12:00–14:00|11',ju:'13:00–14:00|11',vi:'13:00–14:00|11'});

addGestion(8,'IED-2405','Seminario de Actualización Tecnológica','G8V',5,'Martínez Villalobos Juan Jesús',{lu:'14:00–16:00|14',mi:'14:00–16:00|14',vi:'15:00–16:00|14'});
addGestion(8,'GEF0902','Cadena de Suministros','G8V',5,'Andrade García Mónica',{lu:'18:00–20:00|14',ma:'16:00–18:00|14',mi:'16:00–17:00|14'});
addGestion(8,'IEG-2404','Estadística en Manejo de Datos para la Toma de Decisiones','G8V',6,'Ruiz Castillo Rafael',{lu:'16:00–18:00|14',ju:'18:00–20:00|14',vi:'16:00–18:00|14'});
addGestion(8,'ACA0910','Taller de Investigación II','G8V',4,'Pérez Altamirano Eric',{ma:'18:00–20:00|14',ju:'14:00–16:00|14'});
addGestion(8,'AEB1045','Mercadotecnia Electrónica','G8V',5,'Titla Díaz Olga Angela',{mi:'17:00–18:00|14',ju:'16:00–18:00|14',vi:'18:00–20:00|14'});
addGestion(8,'IEC-2406','Talento Humano y Tecnológico','G8V',4,'Limón Chayres Ángel',{ma:'14:00–16:00|14',mi:'18:00–20:00|14'});

const addIndustrial = (semester, code, subject, group, credits, teacher, slots) => {
  schedules.push({ career:'industrial', semester, code, subject, group, credits, teacher, slots });
};

// Industrial · Grupos visibles en MindBox, agosto–diciembre de 2026.
addIndustrial(1,'INC1025','Química','PQU',4,'Guzmán Olivares Alejandro',{ma:'11:00–13:00|1',vi:'09:00–11:00|1'});
addIndustrial(1,'INN1008','Dibujo Industrial','PDI',6,'Ferreira Gutiérrez Juan',{lu:'07:00–09:00|1',ma:'07:00–09:00|1',mi:'08:00–09:00|1',ju:'12:00–13:00|1'});
addIndustrial(1,'INH1029','Taller de Herramientas Intelectuales','PTH',4,'Lazcarro Aguilar Irma Alicia',{lu:'13:00–14:00|1',ma:'13:00–14:00|1',mi:'13:00–14:00|1',ju:'13:00–14:00|1'});
addIndustrial(1,'AEC1048','Metrología y Normalización','PMN',4,'Ruelas Santamaría Leopoldo',{lu:'09:00–11:00|1',vi:'07:00–09:00|1'});
addIndustrial(1,'ACA0907','Taller de Ética','PTE',4,'Bello Mondragón Tania',{ju:'10:00–12:00|1',vi:'11:00–13:00|1'});
addIndustrial(1,'ACF0901','Cálculo Diferencial','PCD',5,'Vázquez Ramírez Efraín Alberto',{lu:'11:00–12:00|1',mi:'09:00–11:00|1',ju:'07:00–09:00|1'});
addIndustrial(1,'ACC0906','Fundamentos de Investigación','PFI',4,'Lazcarro Aguilar Irma Alicia',{ma:'09:00–11:00|1',mi:'11:00–13:00|1'});

addIndustrial(2,'INC1009','Electricidad y Electrónica Industrial','PEE',4,'Lucio López Miguel Ángel',{ma:'07:00–09:00|27',mi:'07:00–09:00|27'});
addIndustrial(2,'INQ1006','Análisis de la Realidad Nacional','IP9',3,'Pérez Bautista Félix',{lu:'09:00–11:00|27',ju:'09:00–10:00|27'});
addIndustrial(2,'ACF0902','Cálculo Integral','GP4',5,'Vázquez Ramírez Efraín Alberto',{ma:'11:00–12:00|19',mi:'07:00–09:00|19',vi:'07:00–09:00|19'});
addIndustrial(2,'INC1030','Taller de Liderazgo','IP6',4,'Ramírez Herrera José Luis',{lu:'07:00–09:00|27',mi:'09:00–11:00|27'});
addIndustrial(2,'INF1016','Higiene y Seguridad Industrial','PI9',5,'Bravo Portela Fabiola',{ma:'09:00–11:00|27',mi:'11:00–13:00|27',ju:'11:00–12:00|27'});
addIndustrial(2,'AEC1053','Probabilidad y Estadística','IP6',4,'Ortiz López Fernando',{ma:'11:00–13:00|27',vi:'11:00–13:00|27'});

for (const group of ['3','ET1','IP5','P18']) {
  addIndustrial(3,'INJ1011','Estudio del Trabajo I',group,6,'Pérez Bautista Félix',{ma:'09:00–11:00|9',ju:'07:00–09:00|9',vi:'09:00–11:00|9'});
}
for (const group of ['AI2','PI2']) {
  addIndustrial(3,'INC1005','Algoritmos y Lenguajes de Programación',group,4,'Ruelas Santamaría Leopoldo',{lu:'07:00–09:00|9',ma:'07:00–09:00|9'});
}
for (const group of ['EI3','IP2']) {
  addIndustrial(3,'AEC1018','Economía',group,4,'Martínez Villalobos Juan Jesús',{mi:'09:00–11:00|9',vi:'07:00–09:00|9'});
}
addIndustrial(3,'ACF0904','Cálculo Vectorial','I5P',5,'González Saldaña Joaquín',{ma:'18:00–20:00|2',ju:'17:00–18:00|2',vi:'18:00–20:00|2'});
for (const group of ['PI1','VI2']) {
  addIndustrial(3,'ACF0904','Cálculo Vectorial',group,5,'Tocohua Rojas René',{lu:'09:00–11:00|9',mi:'11:00–12:00|9',ju:'09:00–11:00|9'});
}
addIndustrial(3,'ACF0903','Álgebra Lineal','GP0',5,'Pérez Garcés Alejandro',{lu:'15:00–17:00|10',ma:'16:00–17:00|10',mi:'14:00–16:00|10'});
for (const group of ['EI5','IP5']) {
  addIndustrial(3,'AEF1024','Estadística Inferencial I',group,5,'Pérez Garcés Alejandro',{ma:'11:00–13:00|9',ju:'11:00–13:00|9',vi:'11:00–12:00|9'});
}
addIndustrial(3,'INC1023','Procesos de Fabricación','PI3',4,'Ruelas Santamaría Leopoldo',{ma:'13:00–14:00|9',mi:'07:00–09:00|9',vi:'12:00–13:00|9'});

addIndustrial(4,'AEF1025','Estadística Inferencial II','I4A',5,'Irene Palma Sandoval',{ma:'14:00–16:00|4',mi:'14:00–16:00|4',vi:'14:00–15:00|4'});

addIndustrial(5,'INF1010','Ergonomía','I5A',5,'Pérez Bautista Félix',{lu:'07:00–09:00|29',ma:'08:00–09:00|29',mi:'09:00–11:00|29'});
addIndustrial(5,'INC1019','Investigación de Operaciones II','I5A',4,'Ruelas Santamaría Leopoldo',{ju:'09:00–11:00|29',vi:'10:00–12:00|29'});
addIndustrial(5,'INC1002','Administración de las Operaciones II','I5A',4,'Tocohua Rojas René',{lu:'11:00–13:00|29',ju:'11:00–13:00|29'});
addIndustrial(5,'INF1007','Control Estadístico de la Calidad','I5A',5,'Cerecedo Cruz Eduardo',{ma:'07:00–08:00|29',mi:'11:00–13:00|29',vi:'07:00–09:00|29'});
addIndustrial(5,'AEC1392','Gestión de Costos','I5A',4,'Martínez Villalobos Juan Jesús',{lu:'09:00–11:00|29',ma:'10:00–12:00|29'});
addIndustrial(5,'AED1044','Mercadotecnia','I5A',5,'Luna Pliego Miguel Ángel',{ma:'09:00–10:00|29',mi:'13:00–14:00|29',ju:'07:00–09:00|29',vi:'09:00–10:00|29'});
addIndustrial(5,'ACD0908','Desarrollo Sustentable','I5A',5,'Gallegos Munguía Fernando',{lu:'13:00–14:00|29',mi:'07:00–09:00|29',vi:'12:00–14:00|29'});
addIndustrial(5,'ACD0908','Desarrollo Sustentable','PDS',5,'Andrade García Mónica',{lu:'17:00–18:00|20',mi:'17:00–18:00|20',vi:'17:00–20:00|20'});

addIndustrial(6,'INC1026','Relaciones Industriales','I6M',4,'Docente no indicado',{ma:'16:00–17:00|28',ju:'16:00–18:00|28'});

addIndustrial(7,'INF1028','Sistemas de Manufactura','I7A',5,'Ferreira Gutiérrez Juan',{mi:'13:00–14:00|17',ju:'07:00–09:00|8',vi:'11:00–13:00|8'});
addIndustrial(7,'INF1028','Sistemas de Manufactura','I7B',5,'Ferreira Gutiérrez Juan',{ma:'09:00–11:00|31',ju:'10:00–11:00|31',vi:'07:00–09:00|31'});
addIndustrial(7,'ACA0909','Taller de Investigación I','I7A',4,'Vidal Lorenzo Víctor Manuel',{lu:'11:00–13:00|8',vi:'09:00–11:00|8'});
addIndustrial(7,'ACA0909','Taller de Investigación I','I7B',4,'Vidal Lorenzo Víctor Manuel',{lu:'07:00–09:00|31',vi:'11:00–13:00|31'});
addIndustrial(7,'INC1022','Planeación y Diseño de Instalaciones','I7A',4,'Ruelas Santamaría Leopoldo',{ma:'11:00–13:00|8',mi:'09:00–11:00|8'});
addIndustrial(7,'INC1022','Planeación y Diseño de Instalaciones','I7B',4,'Ruelas Santamaría Leopoldo',{lu:'11:00–13:00|31',mi:'11:00–13:00|31'});
addIndustrial(7,'INH1020','Logística y Cadenas de Suministro','I7A',4,'Irene Palma Sandoval',{mi:'11:00–13:00|8',ju:'11:00–13:00|8'});
addIndustrial(7,'INH1020','Logística y Cadenas de Suministro','I7B',4,'Ortiz López Fernando',{ma:'07:00–09:00|31',ju:'07:00–09:00|31'});
addIndustrial(7,'AOD-2603','Control de Procesos y Productividad','I7A',5,'Montiel Reyes Tania',{lu:'08:00–09:00|8',ma:'09:00–11:00|8',ju:'09:00–11:00|8'});
addIndustrial(7,'AOD-2603','Control de Procesos y Productividad','I7B',5,'Montiel Reyes Tania',{mi:'07:00–09:00|31',ju:'13:00–14:00|31',vi:'09:00–11:00|31'});
addIndustrial(7,'AOB-2602','Manufactura Asistida por Computadora','I7A',5,'Ferreira Gutiérrez Juan',{lu:'09:00–11:00|8',mi:'07:00–08:00|8',ju:'13:00–14:00|17',vi:'13:00–14:00|17'});
addIndustrial(7,'AOB-2602','Manufactura Asistida por Computadora','I7B',5,'Ferreira Gutiérrez Juan',{ma:'12:00–14:00|31',mi:'09:00–11:00|31',ju:'09:00–10:00|31'});
addIndustrial(7,'AOD-2601','Fundamentos de Automatización Industrial','I7A',5,'Montiel Reyes Tania',{lu:'07:00–08:00|8',ma:'07:00–09:00|8',vi:'07:00–09:00|8'});
addIndustrial(7,'AOD-2601','Fundamentos de Automatización Industrial','I7B',5,'Montiel Reyes Tania',{lu:'09:00–11:00|31',ma:'11:00–12:00|31',ju:'11:00–13:00|31'});

addIndustrial(8,'AED1030','Formulación y Evaluación de Proyectos','I8A',5,'Flores Chapa Isabel',{ma:'07:00–09:00|LB1',mi:'09:00–11:00|LB1',ju:'08:00–09:00|LB1'});
addIndustrial(8,'MPD2206','Manufactura Asistida por Computadora','I8A',5,'Ferreira Gutiérrez Juan',{ma:'11:00–12:00|LB1',mi:'11:00–13:00|LB1',vi:'09:00–11:00|LB1'});
addIndustrial(8,'MPC2207','Administración de Costos Empresariales','I8A',4,'Martínez Villalobos Juan Jesús',{lu:'07:00–09:00|LB1',vi:'11:00–13:00|LB1'});
addIndustrial(8,'MPC2205','Sistemas Logísticos','I8A',4,'Ruelas Santamaría Leopoldo',{ma:'09:00–11:00|LB1',ju:'11:00–13:00|LB1'});
addIndustrial(8,'MPF2204','Lean Six Sigma','I8A',5,'Guzmán Olivares Alejandro',{lu:'11:00–12:00|LB1',mi:'07:00–09:00|LB1',ju:'09:00–11:00|LB1'});
addIndustrial(8,'ACA0910','Taller de Investigación II','I8A',4,'Vidal Lorenzo Víctor Manuel',{lu:'09:00–11:00|LB1',vi:'07:00–09:00|LB1'});

const addMecatronica = (semester, code, subject, group, credits, teacher, slots) => {
  schedules.push({ career:'mecatronica', semester, code, subject, group, credits, teacher, slots });
};

// Mecatrónica · Grupos visibles en MindBox, agosto–diciembre de 2026.
addMecatronica(1,'ACF0901','Cálculo Diferencial','G73',5,'González Saldaña Joaquín',{lu:'14:00–15:00|19',ma:'15:00–17:00|19',ju:'14:00–16:00|19'});
addMecatronica(1,'ACF0901','Cálculo Diferencial','GP2',5,'Vázquez Ramírez Efraín Alberto',{lu:'09:00–11:00|20',ma:'07:00–09:00|20',ju:'09:00–10:00|20'});

addMecatronica(2,'ACF0903','Álgebra Lineal','M16',5,'Gutiérrez Flores Javier',{ma:'11:00–13:00|16',ju:'13:00–14:00|16',vi:'11:00–13:00|16'});
addMecatronica(2,'ACF0903','Álgebra Lineal','MP4',5,'Gutiérrez Flores Javier',{lu:'12:00–13:00|15',mi:'11:00–13:00|15',ju:'11:00–13:00|15'});
addMecatronica(2,'ACF0903','Álgebra Lineal','PAL',5,'Vázquez Pérez José Salomón',{mi:'07:00–09:00|10',ju:'09:00–10:00|10',vi:'07:00–09:00|10'});
addMecatronica(2,'MTF1004','Ciencia e Ingeniería de Materiales','M19',5,'Reyes Lima Raúl',{ma:'07:00–09:00|15',ju:'07:00–09:00|15',vi:'11:00–12:00|15'});
for (const group of ['ECC','M2P','PEC']) {
  addMecatronica(2,'MTC1014','Estadística y Control de Calidad',group,4,'Cerecedo Cruz Eduardo',{lu:'09:00–11:00|15',ma:'09:00–11:00|15'});
}
addMecatronica(2,'MTC1001','Administración y Contabilidad','M2P',4,'Cerecedo Cruz Eduardo',{lu:'07:00–09:00|15',mi:'07:00–09:00|15'});
addMecatronica(2,'MTD1024','Programación Básica','P15',5,'Tlatelpa Mascote Brenda',{lu:'11:00–12:00|15',ju:'09:00–11:00|15',vi:'07:00–09:00|15'});
addMecatronica(2,'ACF0902','Cálculo Integral','M26',5,'León Aguilar Sandra',{ma:'11:00–12:00|15',mi:'09:00–11:00|15',vi:'09:00–11:00|15'});

for (const group of ['M12','P16']) {
  addMecatronica(3,'AEF1020','Electromagnetismo',group,5,'Tlatelpa Mascote Brenda',{ma:'09:00–10:00|30',mi:'11:00–13:00|30',vi:'09:00–11:00|30'});
}
for (const group of ['ME1','MP4','MP5']) {
  addMecatronica(3,'AEF1020','Electromagnetismo',group,5,'Tlatelpa Mascote Brenda',{lu:'07:00–08:00|13',ma:'07:00–09:00|13',mi:'09:00–11:00|13'});
}
addMecatronica(3,'MTC1015','Estática','M17',4,'Tlatelpa Mascote Brenda',{mi:'07:00–09:00|30',ju:'07:00–09:00|30'});
for (const group of ['MP7','P16']) {
  addMecatronica(3,'MTC1015','Estática',group,4,'Tlatelpa Mascote Brenda',{ma:'11:00–13:00|13',vi:'11:00–13:00|13'});
}
addMecatronica(3,'ACF0904','Cálculo Vectorial','CVP',5,'León Aguilar Sandra',{lu:'08:00–10:00|30',ju:'09:00–11:00|30',vi:'11:00–12:00|30'});
for (const group of ['MP4','MV2','P13']) {
  addMecatronica(3,'ACF0904','Cálculo Vectorial',group,5,'León Aguilar Sandra',{ma:'09:00–11:00|13',mi:'11:00–12:00|13',ju:'11:00–13:00|13'});
}
for (const group of ['MD3','P11','PM0']) {
  addMecatronica(3,'ACD0908','Desarrollo Sustentable',group,5,'Martínez Saucedo Víctor',{lu:'10:00–12:00|13',mi:'12:00–13:00|13',vi:'09:00–11:00|13'});
}
addMecatronica(3,'ACD0908','Desarrollo Sustentable','MP1',5,'Martínez Saucedo Víctor',{lu:'07:00–08:00|30',mi:'09:00–11:00|30',ju:'11:00–13:00|30'});
for (const group of ['MP4','P16']) {
  addMecatronica(3,'MTC1017','Procesos de Fabricación',group,4,'Pérez Ramos Rodolfo',{mi:'07:00–09:00|13',ju:'09:00–11:00|13'});
}
addMecatronica(3,'MTC1017','Procesos de Fabricación','PPF',4,'Pérez Ramos Rodolfo',{ma:'07:00–09:00|30',vi:'07:00–09:00|30'});
addMecatronica(3,'SCC1017','Métodos Numéricos','MP5',4,'Texcucano Hernández Antelmo',{lu:'10:00–12:00|30',ma:'10:00–12:00|30'});
for (const group of ['MP6','P15']) {
  addMecatronica(3,'SCC1017','Métodos Numéricos',group,4,'Texcucano Hernández Antelmo',{lu:'08:00–10:00|13',ju:'07:00–09:00|13'});
}

addMecatronica(4,'MTC1022','Fundamentos de Termodinámica','M4A',4,'Badillo Ruiz Carlos Alberto',{lu:'11:00–12:00|28',mi:'13:00–14:00|28',vi:'11:00–13:00|28'});
addMecatronica(4,'MTJ1020','Mecánica de Materiales','M4A',6,'Reyes Lima Raúl',{lu:'07:00–09:00|28',ju:'11:00–13:00|28',vi:'09:00–11:00|28'});
addMecatronica(4,'MTC1008','Dinámica','M4A',4,'Castañeda Reyes Avelino',{ma:'09:00–11:00|28',mi:'11:00–13:00|28'});
addMecatronica(4,'ACF0905','Ecuaciones Diferenciales','M4A',5,'Tocohua Rojas René',{mi:'09:00–11:00|28',ju:'07:00–08:00|28',vi:'07:00–09:00|28'});
addMecatronica(4,'MTJ1002','Análisis de Circuitos Eléctricos','M4A',6,'Navarro Nicolás Luis Roberto',{lu:'09:00–11:00|28',ma:'07:00–09:00|28',ju:'09:00–11:00|28'});

addMecatronica(5,'AEF1040','Máquinas Eléctricas','M5A',5,'Navarro Nicolás Luis Roberto',{lu:'11:00–12:00|3',ju:'07:00–09:00|3',vi:'07:00–09:00|3'});
addMecatronica(5,'AEF1040','Máquinas Eléctricas','M5B',5,'Navarro Nicolás Luis Roberto',{lu:'07:00–09:00|LB2',mi:'09:00–10:00|LB2',vi:'09:00–11:00|LB2'});
addMecatronica(5,'MTJ1011','Electrónica Analógica','M5A',6,'Morales García Francisco',{ma:'09:00–11:00|3',mi:'07:00–09:00|3',ju:'09:00–11:00|3'});
addMecatronica(5,'MTJ1011','Electrónica Analógica','M5B',6,'Morales García Francisco',{lu:'09:00–11:00|LB2',ma:'07:00–09:00|LB2',vi:'11:00–13:00|LB2'});
addMecatronica(5,'AED1043','Mecanismos','M5A',5,'García Hernández Jehovanni',{lu:'07:00–09:00|3',ma:'11:00–13:00|3',mi:'11:00–12:00|3'});
addMecatronica(5,'AED1043','Mecanismos','M5B',5,'García Hernández Jehovanni',{ma:'10:00–11:00|LB2',mi:'07:00–09:00|LB2',vi:'07:00–09:00|LB2'});
addMecatronica(5,'MTC1003','Análisis de Fluidos','M5A',4,'Castañeda Reyes Avelino',{mi:'09:00–11:00|3',ju:'11:00–13:00|3'});
addMecatronica(5,'MTC1003','Análisis de Fluidos','M5B',4,'Castañeda Reyes Avelino',{ma:'11:00–13:00|LB2',ju:'09:00–11:00|LB2'});
addMecatronica(5,'MTF1018','Mantenimiento','M5A',5,'Pérez Ramos Rodolfo',{lu:'09:00–11:00|3',mi:'12:00–13:00|3',vi:'09:00–11:00|3'});
addMecatronica(5,'MTF1018','Mantenimiento','M5B',5,'Pérez Ramos Rodolfo',{ma:'09:00–10:00|LB2',mi:'10:00–12:00|LB2',ju:'07:00–09:00|LB2'});

addMecatronica(6,'MTF1010','Diseño de Elementos Mecánicos','M6A',5,'Reyes Lima Raúl',{ma:'11:00–12:00|21',mi:'09:00–11:00|21',vi:'07:00–09:00|21'});
addMecatronica(6,'AEF1038','Instrumentación','M6A',5,'Navarro Nicolás Luis Roberto',{ma:'09:00–11:00|21',mi:'11:00–12:00|21',vi:'11:00–13:00|21'});
addMecatronica(6,'MTF1013','Electrónica Digital','EDM',5,'Docente no indicado',{});
addMecatronica(6,'MTF1013','Electrónica Digital','M6A',5,'Morales García Francisco',{lu:'11:00–13:00|21',mi:'12:00–13:00|21',ju:'12:00–14:00|21'});
addMecatronica(6,'MTJ1012','Electrónica de Potencia Aplicada','M6A',6,'Soria Frías Sigfrido Óscar',{ma:'07:00–09:00|21',mi:'07:00–09:00|21',ju:'07:00–09:00|21'});
addMecatronica(6,'AED1067','Vibraciones Mecánicas','M6A',5,'Badillo Ruiz Carlos Alberto',{lu:'09:00–11:00|21',ju:'09:00–10:00|21',vi:'09:00–11:00|21'});
addMecatronica(6,'MTF1009','Dinámica de Sistemas','M6A',5,'Pérez Ramos Rodolfo',{lu:'07:00–09:00|21',ma:'12:00–14:00|21',ju:'11:00–12:00|21'});

addMecatronica(7,'MTF1021','Microcontroladores','M7A',5,'Soria Frías Sigfrido Óscar',{lu:'11:00–12:00|LB3',ma:'11:00–13:00|LB3',vi:'09:00–11:00|LB3'});
addMecatronica(7,'MTF1021','Microcontroladores','M7B',5,'Soria Frías Sigfrido Óscar',{lu:'07:00–09:00|LB4',ju:'11:00–13:00|LB4',vi:'11:00–12:00|LB4'});
addMecatronica(7,'MTF0508','Manufactura Avanzada','M7A',5,'Reyes Lima Raúl',{lu:'14:00–15:00|LB3',mi:'07:00–09:00|LB3',ju:['09:00–10:00|LB3','14:00–15:00|LB3']});
addMecatronica(7,'MTF0508','Manufactura Avanzada','M7B',5,'Reyes Lima Raúl',{lu:'09:00–11:00|LB4',mi:'11:00–13:00|LB4',vi:'14:00–15:00|LB4'});
addMecatronica(7,'ACA0909','Taller de Investigación I','M7A',4,'Badillo Ruiz Carlos Alberto',{lu:'12:00–14:00|LB3',ju:'07:00–09:00|LB3'});
addMecatronica(7,'ACA0909','Taller de Investigación I','M7B',4,'Badillo Ruiz Carlos Alberto',{ma:'10:00–12:00|LB4',mi:'07:00–09:00|LB4'});
addMecatronica(7,'AUH-2601','Desarrollo Organizacional','M7A',4,'Martínez Villalobos Juan Jesús',{ma:'07:00–09:00|LB3',mi:'11:00–12:00|LB3',vi:'13:00–15:00|LB3'});
addMecatronica(7,'AUH-2601','Desarrollo Organizacional','M7B',4,'Martínez Villalobos Juan Jesús',{ma:'09:00–10:00|LB4',mi:'13:00–14:00|LB4',ju:'07:00–10:00|LB4'});
addMecatronica(7,'AUH-2603','Sistemas Inteligentes','M7A',4,'Soria Frías Sigfrido Óscar',{ma:'09:00–11:00|LB3',vi:'07:00–09:00|LB3'});
addMecatronica(7,'AUH-2603','Sistemas Inteligentes','M7B',4,'Soria Frías Sigfrido Óscar',{mi:'09:00–11:00|LB4',vi:'12:00–14:00|LB4'});
addMecatronica(7,'MTG1023','Programación Avanzada','M7A',6,'Prieto Villalba Cristhian Miguel',{ma:'13:00–15:00|LB3',mi:'13:00–15:00|LB3',ju:'12:00–14:00|LB3'});
addMecatronica(7,'MTG1023','Programación Avanzada','M7B',6,'Prieto Villalba Cristhian Miguel',{lu:'13:00–15:00|LB4',ma:'12:00–13:00|LB4',ju:'14:00–15:00|LB4',vi:'09:00–11:00|LB4'});
addMecatronica(7,'MTG1005','Circuitos Hidráulicos y Neumáticos','M7A',6,'García Hernández Jehovanni',{lu:'09:00–11:00|LB3',mi:'09:00–11:00|LB3',vi:'11:00–13:00|LB3'});
addMecatronica(7,'MTG1005','Circuitos Hidráulicos y Neumáticos','M7B',6,'García Hernández Jehovanni',{lu:'11:00–13:00|LB4',ma:['07:00–09:00|LB4','13:00–14:00|LB4'],ju:'13:00–14:00|LB4'});
addMecatronica(7,'AUH-2602','Seguridad y Normatividad Industrial','M7A',4,'Badillo Ruiz Carlos Alberto',{mi:'12:00–13:00|LB3',ju:'10:00–12:00|LB3'});
addMecatronica(7,'AUH-2602','Seguridad y Normatividad Industrial','M7B',4,'Badillo Ruiz Carlos Alberto',{mi:'14:00–15:00|LB4',vi:'07:00–09:00|LB4'});

addMecatronica(8,'CMC2305','Eficiencia Energética','M8A',4,'Badillo Ruiz Carlos Alberto',{ma:'07:00–09:00|LBE',ju:'12:00–14:00|LBE'});
addMecatronica(8,'CMH2306','Automatización de Máquinas Eléctricas','M8A',4,'García Hernández Jehovanni',{ju:'07:00–09:00|LBE',vi:'09:00–11:00|LBE'});
addMecatronica(8,'MTO1016','Formulación y Evaluación de Proyectos de Inversión','M8A',3,'Martínez Villalobos Juan Jesús',{ma:'13:00–14:00|LBE',mi:'07:00–09:00|LBE'});
addMecatronica(8,'MTD1007','Controladores Lógicos Programables','M8A',5,'García Hernández Jehovanni',{lu:'14:00–15:00|LBE',ma:'09:00–10:00|LBE',mi:'13:00–14:00|LBE',ju:'10:00–12:00|LBE'});
addMecatronica(8,'ACA0910','Taller de Investigación II','M8A',4,'Badillo Ruiz Carlos Alberto',{lu:'07:00–09:00|LBE',mi:'09:00–11:00|LBE'});
addMecatronica(8,'ACA0910','Taller de Investigación II','MP7',4,'Vidal Lorenzo Víctor Manuel',{lu:'09:00–11:00|LB1',vi:'07:00–09:00|LB1'});
addMecatronica(8,'MTJ1006','Control','M8A',6,'Pérez Ramos Rodolfo',{lu:'11:00–13:00|LBE',ma:'10:00–12:00|LBE',vi:'11:00–13:00|LBE'});
addMecatronica(8,'MTF1025','Robótica','M8A',5,'Luna Torres Águeda',{lu:'13:00–14:00|LBE',ma:'12:00–13:00|LBE',mi:'14:00–15:00|LBE',vi:'13:00–15:00|LBE'});
addMecatronica(8,'CMD2304','Control de Máquinas Eléctricas II','M8A',5,'Soria Frías Sigfrido Óscar',{lu:'09:00–11:00|LBE',mi:'11:00–13:00|LBE',ju:'09:00–10:00|LBE'});

addMecatronica(9,'SERSOC','Servicio Social','SSM',10,'Docente no indicado',{});
addMecatronica(9,'IMERES','Residencias Profesionales','MR1',10,'Morales García Francisco',{});
addMecatronica(9,'IMERES','Residencias Profesionales','MR2',10,'Badillo Ruiz Carlos Alberto',{});
addMecatronica(9,'IMERES','Residencias Profesionales','MR3',10,'Badillo Ruiz Carlos Alberto',{lu:'20:00–21:00|15'});
addMecatronica(9,'IMERES','Residencias Profesionales','MR4',10,'García Hernández Jehovanni',{ju:'20:00–21:00|25'});
addMecatronica(9,'IMERES','Residencias Profesionales','MR7',10,'Prieto Villalba Cristhian Miguel',{ju:'20:00–21:00|23'});
addMecatronica(9,'IMERES','Residencias Profesionales','MR8',10,'Soria Frías Sigfrido Óscar',{mi:'20:00–21:00|18'});
addMecatronica(9,'IMERES','Residencias Profesionales','MR9',10,'Luna Torres Águeda',{ma:'20:00–21:00|20'});

window.ITIZ_ACADEMIC_DATA = { curricula, schedules };
