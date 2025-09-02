// Utilidades RUT chileno
function limpiarRut(rut) {
  return rut.replace(/\./g, '').replace(/-/g, '').toUpperCase();
}

function dvRut(num) {
  let S = 1, M = 0;
  for (; num; num = Math.floor(num / 10))
    S = (S + num % 10 * (9 - M++ % 6)) % 11;
  return S ? String(S - 1) : 'K';
}

function validarRut(rutCompleto) {
  const limpio = limpiarRut(rutCompleto);
  if (!/^\d{7,8}[0-9K]$/.test(limpio)) return false;
  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);
  return dvRut(parseInt(cuerpo, 10)) === dv;
}

function formatearRut(rut) {
  const limpio = limpiarRut(rut);
  if (limpio.length < 2) return rut;
  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);
  let invertido = cuerpo.split('').reverse().join('');
  let conPuntos = invertido.replace(/(\d{3})(?=\d)/g, '$1.');
  conPuntos = conPuntos.split('').reverse().join('');
  return conPuntos + '-' + dv;
}

// Storage
function cargarRegistros() {
  try {
    return JSON.parse(localStorage.getItem('pacientes') || '{}');
  } catch (e) {
    return {};
  }
}
function guardarRegistros(obj) {
  localStorage.setItem('pacientes', JSON.stringify(obj));
}

// UI helpers
function setError(id, msg) {
  document.getElementById(id).textContent = msg || '';
}
function limpiarErrores() {
  ['rut','nombres','apellidos','direccion','ciudad','telefono','email','fecha','estado','comentarios']
    .forEach(campo => setError(campo + 'Error', ''));
}

function validarFormulario() {
  limpiarErrores();
  let ok = true;

  const rut = document.getElementById('rut').value.trim();
  if (!rut) { setError('rutError', 'El RUT es obligatorio'); ok = false; }
  else if (!validarRut(rut)) { setError('rutError', 'RUT inválido'); ok = false; }
  else document.getElementById('rut').value = formatearRut(rut);

  const nombres = document.getElementById('nombres').value.trim();
  if (!nombres) { setError('nombresError', 'Obligatorio'); ok = false; }

  const apellidos = document.getElementById('apellidos').value.trim();
  if (!apellidos) { setError('apellidosError', 'Obligatorio'); ok = false; }

  const ciudad = document.getElementById('ciudad').value.trim();
  if (!ciudad) { setError('ciudadError', 'Obligatorio'); ok = false; }

  const telefono = document.getElementById('telefono').value.trim();
  if (!/^\+?\d{8,15}$/.test(telefono)) { setError('telefonoError', 'Formato: +56912345678'); ok = false; }

  const email = document.getElementById('email').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('emailError', 'Email inválido'); ok = false; }

  const fecha = document.getElementById('fecha').value;
  if (!fecha) { setError('fechaError', 'Obligatorio'); ok = false; }
  else {
    const f = new Date(fecha);
    const hoy = new Date(); hoy.setHours(0,0,0,0);
    if (f > hoy) { setError('fechaError', 'No puede ser futura'); ok = false; }
  }

  const estado = document.getElementById('estado').value;
  if (!estado) { setError('estadoError', 'Seleccione una opción'); ok = false; }

  const comentarios = document.getElementById('comentarios').value;
  if (comentarios.length > 300) { setError('comentariosError', 'Máx 300 caracteres'); ok = false; }

  return ok;
}

function limpiarFormulario() {
  document.getElementById('fichaForm').reset();
  limpiarErrores();
}

// Guardar flujo
function onGuardar() {
  if (!validarFormulario()) return;

  const rut = document.getElementById('rut').value.trim();
  const registros = cargarRegistros();

  const existe = !!registros[rut];
  if (existe) {
    const conf = confirm('El registro ya existe. ¿Desea sobrescribirlo?');
    if (!conf) return;
  }

  registros[rut] = {
    nombres: document.getElementById('nombres').value.trim(),
    apellidos: document.getElementById('apellidos').value.trim(),
    direccion: document.getElementById('direccion').value.trim(),
    ciudad: document.getElementById('ciudad').value.trim(),
    telefono: document.getElementById('telefono').value.trim(),
    email: document.getElementById('email').value.trim(),
    fecha: document.getElementById('fecha').value,
    estado: document.getElementById('estado').value,
    comentarios: document.getElementById('comentarios').value.trim(),
    actualizado: new Date().toISOString()
  };
  guardarRegistros(registros);
  alert('Registro guardado correctamente');
}

// Búsqueda
function pintarTabla(list) {
  const tabla = document.getElementById('tablaResultados');
  const tbody = tabla.querySelector('tbody');
  tbody.innerHTML = '';
  list.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${item.rut}</td>
      <td>${item.nombres}</td>
      <td>${item.apellidos}</td>
      <td>${item.ciudad}</td>
      <td>${item.telefono}</td>
      <td>${item.email}</td>`;
    tbody.appendChild(tr);
  });
  tabla.hidden = list.length === 0;
}

function buscarPorApellido(query) {
  const registros = cargarRegistros();
  const lista = Object.entries(registros).map(([rut, data]) => ({ rut, ...data }));
  const q = query.trim().toLowerCase();
  const filtrados = lista.filter(x => x.apellidos.toLowerCase().includes(q));
  const res = document.getElementById('resultado');
  if (filtrados.length === 0) {
    res.style.display = 'block';
    res.textContent = 'No se encontraron coincidencias.';
    pintarTabla([]);
  } else {
    res.style.display = 'block';
    res.textContent = `Se encontraron ${filtrados.length} coincidencia(s).`;
    pintarTabla(filtrados);
  }
}

// Cerrar
function intentarCerrar() {
  window.close();
  setTimeout(() => {
    if (!document.hidden) {
      alert('El navegador bloqueó el cierre. Puede cerrar la pestaña manualmente.');
    }
  }, 300);
}

// Wire-up
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('anio').textContent = new Date().getFullYear();

  document.getElementById('guardarBtn').addEventListener('click', onGuardar);
  document.getElementById('limpiarBtn').addEventListener('click', limpiarFormulario);
  document.getElementById('cerrarBtn').addEventListener('click', intentarCerrar);

  document.getElementById('buscarBtn').addEventListener('click', () => {
    const q = document.getElementById('buscarApellido').value;
    buscarPorApellido(q);
  });

  document.getElementById('listarBtn').addEventListener('click', () => {
    buscarPorApellido('');
  });

  // Formato automático de RUT (al salir del campo)
  const rutInput = document.getElementById('rut');
  rutInput.addEventListener('blur', () => {
    const v = rutInput.value.trim();
    if (v) rutInput.value = formatearRut(v);
  });
});
