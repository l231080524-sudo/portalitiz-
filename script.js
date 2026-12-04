const mapNodes = [
  { id:'A1', label:'Salones 22–12', classrooms:Array.from({length:11},(_,i)=>String(i+12)), x:5, y:38, type:'classroom', icon:'🏫' },
  { id:'B1', label:'Salones 11–10', classrooms:['10','11'], x:20, y:15, type:'classroom', icon:'🏫' },
  { id:'B2', label:'Salones 9–8', classrooms:['8','9'], x:20, y:27, type:'classroom', icon:'🏫' },
  { id:'B3', label:'Salones 7–6', classrooms:['6','7'], x:20, y:38, type:'classroom', icon:'🏫' },
  { id:'b4', label:'Laboratorio', classrooms:['LABIMA','LABMAC'], x:20, y:50, type:'lab', icon:'🔬' },
  { id:'B8', label:'Salones 5–4', classrooms:['4','5'], x:33, y:24, type:'classroom', icon:'🏫' },
  { id:'B0', label:'Salones 3–2', classrooms:['2','3'], x:33, y:36, type:'classroom', icon:'🏫' },
  { id:'b5', label:'Salón 1 + Cómputo', classrooms:['1','LABIMA'], x:33, y:50, type:'lab', icon:'💻' },
  { id:'office1', label:'Cómputo', x:23, y:60, type:'lab', icon:'🖥️' },
  { id:'office2', label:'Biblioteca', x:34, y:60, type:'service', icon:'📚' },
  { id:'e1', label:'Servicios Escolares', x:53, y:24, type:'service', icon:'📋' },
  { id:'e2', label:'Sala de Reuniones', x:53, y:36, type:'admin', icon:'🤝' },
  { id:'e3', label:'Financieros', x:53, y:50, type:'admin', icon:'💰' },
  { id:'area1', label:'Duela', x:16, y:78, type:'sport', icon:'🏐' },
  { id:'area2', label:'Frontón', x:33, y:78, type:'sport', icon:'🎾' },
  { id:'area3', label:'Auditorio', x:47, y:78, type:'service', icon:'🎭' },
  { id:'utilityK', label:'Piscina', x:35, y:90, type:'sport', icon:'🏊' },
  { id:'F1', label:'Salones 23–30', classrooms:Array.from({length:8},(_,i)=>String(i+23)), x:62, y:70, type:'classroom', icon:'🏫' },
  { id:'parking', label:'Estacionamiento', x:85, y:52, type:'access', icon:'🚗' }
];

const typeColors = {
  admin:{ bg:'#dbeafe', border:'#3b82f6', text:'#1e40af', pin:'#3b82f6' },
  service:{ bg:'#d1fae5', border:'#10b981', text:'#065f46', pin:'#10b981' },
  lab:{ bg:'#fef3c7', border:'#f59e0b', text:'#92400e', pin:'#f59e0b' },
  classroom:{ bg:'#ede9fe', border:'#8b5cf6', text:'#4c1d95', pin:'#8b5cf6' },
  sport:{ bg:'#ffedd5', border:'#f97316', text:'#9a3412', pin:'#f97316' },
  access:{ bg:'#f0fdf4', border:'#22c55e', text:'#14532d', pin:'#22c55e' }
};

const typeLabels = {
  admin:'Administrativo', service:'Servicio', lab:'Laboratorio',
  classroom:'Salón', sport:'Deportivo/Recreativo', access:'Acceso'
};

const state = {
  searchQuery:'', selectedNode:null,
  selectedRoom:'',
  mapZoom:1, mapPan:{x:0,y:0}, panStart:null, lastPinchDist:null, isDragging:false,
  routeStart:'', routeEnd:''
};

const $ = (selector) => document.querySelector(selector);
const mapStage = $('#mapStage');
const mapTransform = $('#mapTransform');
const mapPins = $('#mapPins');
const routeLayer = $('#routeLayer');
const infoPanel = $('#infoPanel');
const mapSearch = $('#mapSearch');
const clearSearch = $('#clearSearch');
const resultCount = $('#resultCount');
const campusMap = $('#campusMap');
const mapFallback = $('#mapFallback');
const zoomLabel = $('#zoomLabel');
const zoomOut = $('#zoomOut');
const zoomIn = $('#zoomIn');
const zoomReset = $('#zoomReset');
const routeStart = $('#routeStart');
const routeEnd = $('#routeEnd');
const routeMessage = $('#routeMessage');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replaceAll('"','&quot;').replaceAll("'",'&#039;');
}

function getNode(id) { return mapNodes.find((node) => node.id === id); }

function selectMapNode(id) {
  state.selectedNode = id;
  state.selectedRoom = '';
  roomSchedule.hide();
  renderMapPins();
  renderInfoPanel();
}

function getFilteredNodes() {
  const query = state.searchQuery.trim().toLowerCase();
  if (!query) return [...mapNodes];
  return mapNodes.filter((node) => node.label.toLowerCase().includes(query));
}

function renderLegend() {
  $('#legend').innerHTML = Object.entries(typeLabels).map(([type,label]) => {
    const colors = typeColors[type];
    return `<span class="legend-pill" style="--legend-bg:${colors.bg};--legend-border:${colors.border};--legend-text:${colors.text}">${escapeHtml(label)}</span>`;
  }).join('');
}

function populateRouteSelects() {
  const options = mapNodes
    .slice()
    .sort((a,b) => a.label.localeCompare(b.label,'es'))
    .map((node) => `<option value="${escapeHtml(node.id)}">${escapeHtml(node.label)}</option>`)
    .join('');

  routeStart.innerHTML = `<option value="">Selecciona un punto</option>${options}`;
  routeEnd.innerHTML = `<option value="">Selecciona un punto</option>${options}`;
  routeStart.value = state.routeStart;
  routeEnd.value = state.routeEnd;
}

function renderMapPins() {
  const filteredNodes = getFilteredNodes();
  const filteredIds = new Set(filteredNodes.map((node) => node.id));

  mapPins.innerHTML = mapNodes.map((node) => {
    const colors = typeColors[node.type];
    const isFiltered = state.searchQuery !== '' && !filteredIds.has(node.id);
    const isSelected = state.selectedNode === node.id;
    return `
      <button class="map-pin-button ${isSelected ? 'is-selected' : ''}" type="button"
        title="${escapeHtml(node.label)}" aria-label="${escapeHtml(node.label)}"
        data-node-id="${escapeHtml(node.id)}"
        style="left:${node.x}%;top:${node.y}%;opacity:${isFiltered ? .12 : 1};--pin-color:${colors.pin};">
        <div class="pin-content">
          ${isSelected ? `<div class="pin-label" style="background:${colors.pin}">${escapeHtml(node.label)}</div>` : ''}
          <div class="pin-circle">${node.icon}</div><div class="pin-stem"></div><div class="pin-dot"></div>
        </div>
      </button>`;
  }).join('');

  mapPins.querySelectorAll('[data-node-id]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const id = button.dataset.nodeId;
      selectMapNode(state.selectedNode === id ? null : id);
    });
  });
}

function renderInfoPanel() {
  const selectedNode = getNode(state.selectedNode);
  if (selectedNode) {
    const colors = typeColors[selectedNode.type];
    infoPanel.innerHTML = `
      <div class="info-selected">
        <div class="info-selected-card" style="--selected-bg:${colors.bg};--selected-border:${colors.border};--selected-text:${colors.text}">
          <div class="info-selected-icon">${selectedNode.icon}</div>
          <div class="info-selected-type">${escapeHtml(typeLabels[selectedNode.type])}</div>
          <div class="info-selected-label">${escapeHtml(selectedNode.label)}</div>
        </div>
        <div class="info-selected-copy">
          <div class="info-selected-description">Selecciona esta ubicación como inicio o destino de tu ruta.</div>
          ${selectedNode.classrooms ? `
            <div class="map-schedule-link">
              <label for="roomScheduleSelect">Consultar horario del salón</label>
              <div>
                <select id="roomScheduleSelect"></select>
                <button id="showRoomSchedule" class="node-action-button primary" type="button" aria-controls="horario-salon">Ver horario</button>
              </div>
            </div>` : ''}
          <div class="node-actions">
            <button id="useAsStart" class="node-action-button primary" type="button">Usar como origen</button>
            <button id="useAsEnd" class="node-action-button" type="button">Usar como destino</button>
            <button id="backFromNode" class="back-button" type="button">← Volver</button>
          </div>
        </div>
      </div>`;

    $('#useAsStart').addEventListener('click', () => {
      state.routeStart = selectedNode.id;
      routeStart.value = selectedNode.id;
      setRouteMessage(`${selectedNode.label} seleccionado como origen.`,'success');
      maybeDrawRoute();
    });
    if (selectedNode.classrooms) {
      const roomSelect = $('#roomScheduleSelect');
      for (const room of selectedNode.classrooms) {
        roomSelect.add(new Option(roomSchedule.label(room), room));
      }
      if (selectedNode.classrooms.includes(state.selectedRoom)) roomSelect.value = state.selectedRoom;
      roomSelect.addEventListener('change', () => {
        state.selectedRoom = roomSelect.value;
        roomSchedule.hide();
      });
      $('#showRoomSchedule').addEventListener('click', () => {
        state.selectedRoom = roomSelect.value;
        roomSchedule.show(state.selectedRoom);
      });
    }
    $('#useAsEnd').addEventListener('click', () => {
      state.routeEnd = selectedNode.id;
      routeEnd.value = selectedNode.id;
      setRouteMessage(`${selectedNode.label} seleccionado como destino.`,'success');
      maybeDrawRoute();
    });
    $('#backFromNode').addEventListener('click', () => selectMapNode(null));
    return;
  }

  const nodes = state.searchQuery ? getFilteredNodes() : mapNodes;
  infoPanel.innerHTML = `
    <div class="info-heading">Ubicaciones del campus — selecciona un pin o elige aquí</div>
    <div class="info-list">
      ${nodes.map((node) => `<button class="info-item-button" type="button" data-node-id="${escapeHtml(node.id)}"><span>${node.icon}</span>${escapeHtml(node.label)}</button>`).join('')}
    </div>`;

  infoPanel.querySelectorAll('[data-node-id]').forEach((button) => {
    button.addEventListener('click', () => {
      selectMapNode(button.dataset.nodeId);
    });
  });
}

function updateSearchUI() {
  const filtered = getFilteredNodes();
  clearSearch.classList.toggle('hidden', !state.searchQuery);
  resultCount.textContent = state.searchQuery ? `${filtered.length} resultado${filtered.length !== 1 ? 's' : ''}` : `${mapNodes.length} ubicaciones`;
  renderMapPins();
  renderInfoPanel();
}

function setRouteMessage(message='', type='') {
  routeMessage.textContent = message;
  routeMessage.className = 'route-message';
  if (type) routeMessage.classList.add(type);
}

function buildRoutePath(start, end) {
  const sx = start.x, sy = start.y, ex = end.x, ey = end.y;
  let corridorY = 56;
  if (sy > 64 || ey > 64) corridorY = 72;
  if (sy > 82 || ey > 82) corridorY = 84;

  // Para el estacionamiento usamos el pasillo central antes de entrar a la zona derecha.
  if (start.id === 'parking' || end.id === 'parking') corridorY = 58;

  // Ruta ortogonal aproximada sobre el plano: baja/sube al pasillo, cruza y llega al destino.
  return `M ${sx} ${sy} L ${sx} ${corridorY} L ${ex} ${corridorY} L ${ex} ${ey}`;
}

function drawRoute() {
  const start = getNode(state.routeStart);
  const end = getNode(state.routeEnd);

  if (!start || !end) {
    clearRouteDrawing();
    setRouteMessage('Selecciona un origen y un destino.','error');
    return;
  }
  if (start.id === end.id) {
    clearRouteDrawing();
    setRouteMessage('El origen y el destino deben ser diferentes.','error');
    return;
  }

  const d = buildRoutePath(start,end);
  routeLayer.innerHTML = `
    <defs>
      <marker id="routeArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#00b96b"></path>
      </marker>
    </defs>
    <path class="route-path" d="${d}" marker-end="url(#routeArrow)"></path>
    <circle class="route-point" cx="${start.x}" cy="${start.y}" r="1.35"></circle>
    <circle class="route-point" cx="${end.x}" cy="${end.y}" r="1.35"></circle>`;

  setRouteMessage(`Ruta aproximada: ${start.label} → ${end.label}`,'success');
}

function clearRouteDrawing() { routeLayer.innerHTML = ''; }
function maybeDrawRoute() { if (state.routeStart && state.routeEnd) drawRoute(); }

function clearRoute() {
  state.routeStart = '';
  state.routeEnd = '';
  routeStart.value = '';
  routeEnd.value = '';
  clearRouteDrawing();
  setRouteMessage('');
}

function clampZoom(zoom) { return Math.min(3,Math.max(1,zoom)); }
function clampPan(zoom, px, py) {
  const maxX = (mapStage.clientWidth * (zoom - 1)) / 2;
  const maxY = (mapStage.clientHeight * (zoom - 1)) / 2;
  return { x:Math.min(maxX,Math.max(-maxX,px)), y:Math.min(maxY,Math.max(-maxY,py)) };
}
function applyMapTransform(withTransition=true) {
  const panX = state.mapPan.x / state.mapZoom;
  const panY = state.mapPan.y / state.mapZoom;
  mapTransform.style.transition = withTransition ? 'transform .15s ease' : 'none';
  mapTransform.style.transform = `scale(${state.mapZoom}) translate(${panX}px,${panY}px)`;
  mapStage.classList.toggle('is-draggable', state.mapZoom > 1);
  mapStage.classList.toggle('is-dragging', state.isDragging);
  zoomLabel.textContent = `Zoom ${Math.round(state.mapZoom * 100)}%`;
  zoomOut.disabled = state.mapZoom <= 1;
  zoomIn.disabled = state.mapZoom >= 3;
  zoomReset.classList.toggle('hidden', state.mapZoom <= 1);
}
function zoomTo(nextZoom) {
  state.mapZoom = clampZoom(nextZoom);
  if (state.mapZoom === 1) state.mapPan = {x:0,y:0};
  else state.mapPan = clampPan(state.mapZoom,state.mapPan.x,state.mapPan.y);
  applyMapTransform(true);
}
function onMapWheel(event) { event.preventDefault(); zoomTo(state.mapZoom + (event.deltaY < 0 ? .2 : -.2)); }
function onMouseDown(event) {
  if (state.mapZoom <= 1) return;
  state.isDragging = true;
  state.panStart = {mx:event.clientX,my:event.clientY,px:state.mapPan.x,py:state.mapPan.y};
  applyMapTransform(false);
}
function onMouseMove(event) {
  if (!state.panStart) return;
  state.mapPan = clampPan(state.mapZoom,state.panStart.px + event.clientX - state.panStart.mx,state.panStart.py + event.clientY - state.panStart.my);
  applyMapTransform(false);
}
function stopMousePan() { state.panStart=null; state.isDragging=false; applyMapTransform(true); }
function touchDistance(touches) { return Math.hypot(touches[0].clientX-touches[1].clientX,touches[0].clientY-touches[1].clientY); }
function onTouchStart(event) {
  if (event.touches.length === 2) state.lastPinchDist = touchDistance(event.touches);
  else if (event.touches.length === 1 && state.mapZoom > 1) {
    const t = event.touches[0]; state.panStart={mx:t.clientX,my:t.clientY,px:state.mapPan.x,py:state.mapPan.y};
  }
}
function onTouchMove(event) {
  if (event.touches.length === 2 && state.lastPinchDist !== null) {
    event.preventDefault();
    const distance = touchDistance(event.touches);
    zoomTo(state.mapZoom * (distance/state.lastPinchDist));
    state.lastPinchDist = distance;
  } else if (event.touches.length === 1 && state.panStart) {
    const t = event.touches[0];
    state.mapPan = clampPan(state.mapZoom,state.panStart.px+t.clientX-state.panStart.mx,state.panStart.py+t.clientY-state.panStart.my);
    applyMapTransform(false);
  }
}
function stopTouchPan() { state.lastPinchDist=null; state.panStart=null; applyMapTransform(true); }

function setupUnmappedRooms(requestedRoom, scheduledRooms) {
  const form = $('#unmappedRoomForm');
  const select = $('#unmappedRoomSelect');
  const mapped = new Set(mapNodes.flatMap((node) => node.classrooms ?? []));
  const unmapped = [...scheduledRooms].filter((room) => room && !mapped.has(room))
    .sort((a, b) => a.localeCompare(b, 'es', { numeric:true }));
  if (!unmapped.length) return;

  select.replaceChildren(...unmapped.map((room) => new Option(roomSchedule.label(room), room)));
  if (unmapped.includes(requestedRoom)) select.value = requestedRoom;
  form.hidden = false;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    roomSchedule.show(select.value);
  });
}

function init() {
  const params = new URLSearchParams(window.location.search);
  const requestedRoom = params.get('salon');
  const scheduledRooms = roomSchedule.rooms();
  const linkedRoom = requestedRoom && (scheduledRooms.has(requestedRoom)
    || mapNodes.some((node) => node.classrooms?.includes(requestedRoom))) ? requestedRoom : '';
  const roomNode = mapNodes.find((node) => node.classrooms?.includes(linkedRoom));
  state.selectedNode = roomNode?.id ?? getNode(params.get('ubicacion'))?.id ?? null;
  state.selectedRoom = linkedRoom;
  renderLegend();
  populateRouteSelects();
  renderMapPins();
  renderInfoPanel();
  applyMapTransform(false);
  setupUnmappedRooms(linkedRoom, scheduledRooms);
  if (linkedRoom) roomSchedule.show(linkedRoom);

  campusMap.addEventListener('error', () => {
    campusMap.classList.add('hidden');
    mapFallback.classList.remove('hidden');
  });

  mapSearch.addEventListener('input', () => { state.searchQuery = mapSearch.value; updateSearchUI(); });
  clearSearch.addEventListener('click', () => { state.searchQuery=''; mapSearch.value=''; updateSearchUI(); mapSearch.focus(); });

  routeStart.addEventListener('change', () => { state.routeStart = routeStart.value; maybeDrawRoute(); });
  routeEnd.addEventListener('change', () => { state.routeEnd = routeEnd.value; maybeDrawRoute(); });
  $('#drawRoute').addEventListener('click', drawRoute);
  $('#clearRoute').addEventListener('click', clearRoute);
  $('#swapRoute').addEventListener('click', () => {
    [state.routeStart,state.routeEnd] = [state.routeEnd,state.routeStart];
    routeStart.value = state.routeStart;
    routeEnd.value = state.routeEnd;
    maybeDrawRoute();
  });

  zoomOut.addEventListener('click', () => zoomTo(state.mapZoom-.3));
  zoomIn.addEventListener('click', () => zoomTo(state.mapZoom+.3));
  zoomReset.addEventListener('click', () => { state.mapZoom=1; state.mapPan={x:0,y:0}; applyMapTransform(true); });

  mapStage.addEventListener('wheel',onMapWheel,{passive:false});
  mapStage.addEventListener('mousedown',onMouseDown);
  mapStage.addEventListener('mousemove',onMouseMove);
  mapStage.addEventListener('mouseup',stopMousePan);
  mapStage.addEventListener('mouseleave',stopMousePan);
  mapStage.addEventListener('touchstart',onTouchStart,{passive:true});
  mapStage.addEventListener('touchmove',onTouchMove,{passive:false});
  mapStage.addEventListener('touchend',stopTouchPan);
}

document.addEventListener('DOMContentLoaded', () => window.ITIZ_SCHEDULE.ready.then(init));
