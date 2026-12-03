const requestForms = [...document.querySelectorAll('[data-request]')];
const requestAccess = document.getElementById('request-access');
const requestType = document.getElementById('request-type');
const careerStatus = document.getElementById('career-status');
const careerFields = [...document.querySelectorAll('[data-career]')];
let requestUserId = null;
let careersReady = false;
let careersUnavailable = !supabaseClient;

function updateRequestForms() {
  requestForms.forEach(form => {
    form.querySelector('button').disabled = !requestUserId || form.dataset.sending === 'true'
      || (Boolean(form.querySelector('[data-career]')) && !careersReady);
  });
}

function showRequest(type) {
  const selected = requestForms.find(form => form.dataset.request === type);
  requestType.value = selected?.dataset.request ?? '';
  requestForms.forEach(form => { form.closest('article').hidden = form !== selected; });
  careerStatus.hidden = !careersUnavailable || !selected?.querySelector('[data-career]');
  const loginLink = requestAccess.querySelector('a');
  loginLink.href = selected
    ? `login.html?volver=tramites&solicitud=${selected.dataset.request}`
    : 'login.html?volver=tramites';
}

function handleCareerUnavailable() {
  careersUnavailable = true;
  careerStatus.textContent = 'Puedes elegir una carrera de referencia. El envío se habilita cuando el catálogo de Supabase esté disponible.';
  showRequest(requestType.value);
}

async function loadRequestCareers() {
  const { data, error } = await supabaseClient.from('carreras').select('id, clave, nombre').order('nombre');
  if (error || !data?.length) {
    handleCareerUnavailable();
    return;
  }

  careerFields.forEach(field => {
    const fallbackCode = field.value;
    const fallbackName = field.selectedOptions[0]?.textContent.toLocaleLowerCase('es');
    const previous = fallbackCode && (data.find(career => career.clave === fallbackCode)
      ?? data.find(career => career.nombre.toLocaleLowerCase('es').includes(fallbackName)));
    field.replaceChildren(new Option('Selecciona una carrera', ''), ...data.map(career => new Option(
      career.clave ? `${career.clave} — ${career.nombre}` : career.nombre, career.id
    )));
    field.value = previous ? String(previous.id) : '';
  });
  careersReady = true;
  updateRequestForms();
}

async function submitRequest(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!requestUserId || form.querySelector('button').disabled || !form.reportValidity()) return;

  const studentId = requestUserId;
  const status = form.querySelector('.request-status');
  const fields = new FormData(form);
  const request = {
    alumno_id: studentId,
    tipo: form.dataset.request,
    periodo: fields.get('periodo'),
    anio: Number(fields.get('anio'))
  };

  if (request.tipo === 'ingreso' || request.tipo === 'recuperacion') request.carrera_id = fields.get('carrera');
  if (request.tipo === 'actividad') {
    request.actividad = fields.get('actividad');
    request.turno = fields.get('turno');
  }
  if (request.tipo === 'ingles') {
    request.nivel_ingles = fields.get('nivel');
    request.modalidad_ingles = fields.get('modalidad');
  }
  if (request.tipo === 'recuperacion') {
    request.materia = fields.get('materia').trim();
    request.grupo = fields.get('grupo').trim();
    request.semestre = Number(fields.get('semestre'));
    request.motivo = fields.get('motivo').trim();
    if (!request.materia || !request.grupo || !request.motivo) {
      status.textContent = 'Escribe la materia, el grupo y el motivo de la solicitud.';
      return;
    }
  }

  form.dataset.sending = 'true';
  updateRequestForms();
  status.textContent = 'Enviando solicitud…';
  try {
    const { data, error } = await supabaseClient
      .from('solicitudes')
      .insert(request)
      .select('id')
      .single();

    if (requestUserId !== studentId) return;
    if (error?.code === '23505') {
      status.textContent = 'Ya existe una solicitud para esta opción y ciclo. Consulta con Servicios Escolares.';
    } else if (error || !data?.id) {
      status.textContent = 'No se pudo confirmar el envío. Revisa tu sesión e inténtalo de nuevo.';
    } else {
      form.reset();
      status.textContent = `Solicitud registrada. Folio: ${data.id}. Conserva el folio para consultarlo con Servicios Escolares.`;
    }
  } catch {
    if (requestUserId === studentId) status.textContent = 'No se pudo confirmar el envío. Revisa tu conexión e inténtalo de nuevo.';
  } finally {
    form.dataset.sending = 'false';
    updateRequestForms();
  }
}

requestForms.forEach(form => form.addEventListener('submit', submitRequest));
requestType.addEventListener('change', () => {
  showRequest(requestType.value);
  history.replaceState(null, '', requestType.value ? `#${requestType.value}` : window.location.pathname + window.location.search);
});
window.addEventListener('hashchange', () => {
  const type = window.location.hash.slice(1);
  if (!type || requestForms.some(form => form.dataset.request === type)) showRequest(type);
});
showRequest(window.location.hash.slice(1));
updateRequestForms();

if (supabaseClient) {
  supabaseClient.auth.onAuthStateChange((_event, session) => {
    const userId = session?.user.id ?? null;
    if (requestUserId && requestUserId !== userId) {
      requestForms.forEach(form => {
        form.reset();
        form.querySelector('.request-status').textContent = '';
      });
    }
    requestUserId = userId;
    requestAccess.hidden = Boolean(userId);
    updateRequestForms();
  });
  loadRequestCareers().catch(handleCareerUnavailable);
} else {
  handleCareerUnavailable();
  requestAccess.querySelector('p').textContent = 'El servicio de acceso no está disponible. Revisa tu conexión y recarga la página.';
}
