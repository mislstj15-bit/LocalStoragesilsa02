// ==========================
// Sistema Escolar Mejorado
// ==========================

// BOTONES DE REGISTRO
document.getElementById("btn-estudiante").addEventListener("click", mostrarFormularioEstudiante);
document.getElementById("btn-asignatura").addEventListener("click", mostrarFormularioAsignatura);
document.getElementById("btn-notas").addEventListener("click", mostrarFormularioNotas);

// BOTONES DE VISUALIZACIÓN
document.getElementById("btn-ver-estudiantes").addEventListener("click", mostrarEstudiantes);
document.getElementById("btn-ver-asignaturas").addEventListener("click", mostrarAsignaturas);
document.getElementById("btn-ver-notas").addEventListener("click", mostrarNotas);

// ---- FORMULARIOS ----
function mostrarFormularioEstudiante() {
  limpiarFormularios();
  document.getElementById("form-estudiante").innerHTML = `
    <form onsubmit="registrarEstudiante(event)">
      <h3>Registrar Estudiante</h3>
      <input type="text" id="nombreEstudiante" placeholder="Nombre del estudiante" required />
      <input type="text" id="idEstudiante" placeholder="ID del estudiante" required />
      <button type="submit">Guardar Estudiante</button>
    </form>`;
  limpiarMensaje();
}

function mostrarFormularioAsignatura() {
  limpiarFormularios();
  document.getElementById("form-asignatura").innerHTML = `
    <form onsubmit="registrarAsignatura(event)">
      <h3>Registrar Asignatura</h3>
      <input type="text" id="nombreAsignatura" placeholder="Nombre de la asignatura" required />
      <input type="text" id="codigoAsignatura" placeholder="Código de asignatura" required />
      <button type="submit">Guardar Asignatura</button>
    </form>`;
  limpiarMensaje();
}

function mostrarFormularioNotas() {
  limpiarFormularios();
  const estudiantes = JSON.parse(localStorage.getItem("estudiantes") || "[]");
  const asignaturas = JSON.parse(localStorage.getItem("asignaturas") || "[]");

  if (estudiantes.length === 0 || asignaturas.length === 0) {
    document.getElementById("form-notas").innerHTML = "<p style='color:red;'>Debe registrar al menos un estudiante y una asignatura.</p>";
    return;
  }

  let opcionesEstudiantes = estudiantes.map(e => `<option value="${e.id}">${e.nombre}</option>`).join('');
  let opcionesAsignaturas = asignaturas.map(a => `<option value="${a.codigo}">${a.nombre}</option>`).join('');

  document.getElementById("form-notas").innerHTML = `
    <form onsubmit="registrarNota(event)">
      <h3>Registrar Nota</h3>
      <label>Estudiante:</label>
      <select id="notaEstudiante">${opcionesEstudiantes}</select>
      <label>Asignatura:</label>
      <select id="notaAsignatura">${opcionesAsignaturas}</select>
      <input type="number" id="notaValor" placeholder="Nota (0-20)" min="0" max="20" required />
      <button type="submit">Guardar Nota</button>
    </form>`;
  limpiarMensaje();
}

// ---- REGISTROS ----
function registrarEstudiante(e) {
  e.preventDefault();
  const nombre = document.getElementById("nombreEstudiante").value;
  const id = document.getElementById("idEstudiante").value;

  let estudiantes = JSON.parse(localStorage.getItem("estudiantes") || "[]");
  if (estudiantes.some(est => est.id === id)) return mostrarMensaje("❌ El ID ya está registrado.", true);

  estudiantes.push({ nombre, id });
  localStorage.setItem("estudiantes", JSON.stringify(estudiantes));
  mostrarMensaje("✅ Estudiante registrado correctamente.");
}

function registrarAsignatura(e) {
  e.preventDefault();
  const nombre = document.getElementById("nombreAsignatura").value;
  const codigo = document.getElementById("codigoAsignatura").value;

  let asignaturas = JSON.parse(localStorage.getItem("asignaturas") || "[]");
  if (asignaturas.some(a => a.codigo === codigo)) return mostrarMensaje("❌ El código ya existe.", true);

  asignaturas.push({ nombre, codigo });
  localStorage.setItem("asignaturas", JSON.stringify(asignaturas));
  mostrarMensaje("✅ Asignatura registrada correctamente.");
}

function registrarNota(e) {
  e.preventDefault();
  const estudianteId = document.getElementById("notaEstudiante").value;
  const asignaturaCodigo = document.getElementById("notaAsignatura").value;
  const valor = parseFloat(document.getElementById("notaValor").value);

  let notas = JSON.parse(localStorage.getItem("notas") || "[]");
  notas.push({ estudianteId, asignaturaCodigo, valor });
  localStorage.setItem("notas", JSON.stringify(notas));
  mostrarMensaje("✅ Nota registrada correctamente.");
}

// ---- VISTAS ----
function mostrarEstudiantes() {
  limpiarTablas();
  const estudiantes = JSON.parse(localStorage.getItem("estudiantes") || "[]");
  if (estudiantes.length === 0) return document.getElementById("tabla-estudiantes").innerHTML = "<p>No hay estudiantes registrados.</p>";

  document.getElementById("tabla-estudiantes").innerHTML = `
    <h3>📚 Lista de Estudiantes</h3>
    <table><tr><th>ID</th><th>Nombre</th></tr>
    ${estudiantes.map(e => `<tr><td>${e.id}</td><td>${e.nombre}</td></tr>`).join("")}</table>`;
}

function mostrarAsignaturas() {
  limpiarTablas();
  const asignaturas = JSON.parse(localStorage.getItem("asignaturas") || "[]");
  if (asignaturas.length === 0) return document.getElementById("tabla-asignaturas").innerHTML = "<p>No hay asignaturas registradas.</p>";

  document.getElementById("tabla-asignaturas").innerHTML = `
    <h3>📖 Lista de Asignaturas</h3>
    <table><tr><th>Código</th><th>Nombre</th></tr>
    ${asignaturas.map(a => `<tr><td>${a.codigo}</td><td>${a.nombre}</td></tr>`).join("")}</table>`;
}

function mostrarNotas() {
  limpiarTablas();
  const notas = JSON.parse(localStorage.getItem("notas") || "[]");
  const estudiantes = JSON.parse(localStorage.getItem("estudiantes") || "[]");
  const asignaturas = JSON.parse(localStorage.getItem("asignaturas") || "[]");
  if (notas.length === 0) return document.getElementById("tabla-notas").innerHTML = "<p>No hay notas registradas.</p>";

  document.getElementById("tabla-notas").innerHTML = `
    <h3>🧾 Lista de Notas</h3>
    <table><tr><th>Estudiante</th><th>Asignatura</th><th>Nota</th></tr>
    ${notas.map(n => {
      const est = estudiantes.find(e => e.id === n.estudianteId);
      const asig = asignaturas.find(a => a.codigo === n.asignaturaCodigo);
      return `<tr><td>${est ? est.nombre : n.estudianteId}</td><td>${asig ? asig.nombre : n.asignaturaCodigo}</td><td>${n.valor}</td></tr>`;
    }).join("")}</table>`;
}

// ---- FUNCIONES AUXILIARES ----
function limpiarFormularios() {
  document.querySelectorAll(".zona-formulario").forEach(z => z.innerHTML = "");
}
function limpiarTablas() {
  document.querySelectorAll(".zona-tabla").forEach(z => z.innerHTML = "");
}
function mostrarMensaje(msg, error = false) {
  const mensaje = document.getElementById("mensaje");
  mensaje.textContent = msg;
  mensaje.style.color = error ? "red" : "green";
}
function limpiarMensaje() {
  document.getElementById("mensaje").textContent = "";
}

// ---- Datos de ejemplo iniciales ----
if (!localStorage.getItem("estudiantes")) {
  localStorage.setItem("estudiantes", JSON.stringify([{ id: "E001", nombre: "Ana Torres" }]));
}
if (!localStorage.getItem("asignaturas")) {
  localStorage.setItem("asignaturas", JSON.stringify([{ codigo: "MAT101", nombre: "Matemáticas I" }]));
}
if (!localStorage.getItem("notas")) {
  localStorage.setItem("notas", JSON.stringify([{ estudianteId: "E001", asignaturaCodigo: "MAT101", valor: 18 }]));
}
