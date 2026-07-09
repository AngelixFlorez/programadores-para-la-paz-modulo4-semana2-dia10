function mensajeAyudaPorTipo(tipo) {
  const mensajes = {
    derecho_peticion:
      "Use esta opción cuando necesita presentar una solicitud respetuosa ante una entidad o autoridad.",
    informacion_publica:
      "Use esta opción cuando quiere acceder a información pública o documentos de una entidad.",
    copias:
      "Use esta opción cuando necesita copia de documentos, respuestas, actos o expedientes.",
    estado_tramite:
      "Use esta opción cuando ya presentó una solicitud o trámite y necesita saber en qué va.",
    orientacion_ruta:
      "Use esta opción cuando no sabe qué entidad puede orientarle o recibir su solicitud.",
    querella_policiva:
      "Use esta opción solo como orientación cuando el asunto se relaciona con convivencia o una posible ruta ante autoridad de policía. No se genera una querella real en clase."
  };

  return mensajes[tipo] || "Seleccione un tipo de solicitud para ver una orientación inicial.";
}

function actualizarAyudaTipoPeticion() {
  const tipo = document.getElementById("tipoPeticion").value;
  const ayuda = document.getElementById("ayudaTipoPeticion");
  ayuda.textContent = mensajeAyudaPorTipo(tipo);
}

function generarBorradorLocal(datos) {
  const orientacion = mensajeAyudaPorTipo(datos.tipoPeticion);

  return `${datos.ciudad}, ${datos.fecha}

Señores
${datos.entidad}

Asunto: ${datos.asunto}

Tipo de solicitud o ruta: ${datos.tipoPeticion}

Orientación inicial:
${orientacion}

Yo, ${datos.nombre}, identificado(a) con ${datos.tipoDocumento} No. ${datos.documento}, respetuosamente presento la siguiente solicitud u orientación inicial.

1. Hechos o contexto

${datos.hechos}

2. Solicitud u orientación requerida

${datos.solicitud}

3. Finalidad

La presente solicitud se formula con fines de participación ciudadana, transparencia, control social, acceso a información pública u orientación institucional, según corresponda al caso.

4. Medio de notificación

Agradezco remitir la respuesta al siguiente correo electrónico:

${datos.correo}

5. Anexos

${datos.anexos || "No se indican anexos."}

Atentamente,

${datos.nombre}
${datos.tipoDocumento} ${datos.documento}
${datos.correo}

Advertencia: Este documento es un borrador editable de apoyo pedagógico. Debe ser revisado antes de radicarse o usarse. La plataforma orienta, pero no reemplaza asesoría jurídica ni decisión de autoridad competente.`;
}

function mostrarVistaPrevia() {
  const datos = {
    nombre: document.getElementById("nombre").value.trim(),
    tipoDocumento: document.getElementById("tipoDocumento").value,
    documento: document.getElementById("documento").value.trim(),
    correo: document.getElementById("correo").value.trim(),
    entidad: document.getElementById("entidad").value.trim(),
    asunto: document.getElementById("asunto").value.trim(),
    tipoPeticion: document.getElementById("tipoPeticion").value,
    hechos: document.getElementById("hechos").value.trim(),
    solicitud: document.getElementById("solicitud").value.trim(),
    anexos: document.getElementById("anexos").value.trim(),
    ciudad: "Bogotá D.C.",
    fecha: new Date().toISOString().split("T")[0]
  };

  const vistaPrevia = document.getElementById("vistaPrevia");

  if (!datos.nombre || !datos.entidad || !datos.asunto || !datos.tipoPeticion) {
    vistaPrevia.innerHTML = "<p>Complete al menos nombre, entidad, asunto y tipo de solicitud.</p>";
    return;
  }

  vistaPrevia.innerHTML = `<pre>${generarBorradorLocal(datos)}</pre>`;
}

async function enviarFormulario(event) {
  event.preventDefault();

  const datos = {
    nombre: document.getElementById("nombre").value.trim(),
    tipoDocumento: document.getElementById("tipoDocumento").value,
    documento: document.getElementById("documento").value.trim(),
    correo: document.getElementById("correo").value.trim(),
    entidad: document.getElementById("entidad").value.trim(),
    asunto: document.getElementById("asunto").value.trim(),
    tipoPeticion: document.getElementById("tipoPeticion").value,
    hechos: document.getElementById("hechos").value.trim(),
    solicitud: document.getElementById("solicitud").value.trim(),
    anexos: document.getElementById("anexos").value.trim(),
    ciudad: "Bogotá D.C.",
    fecha: new Date().toISOString().split("T")[0]
  };

  try {
    const response = await fetch("/api/peticiones/generar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(datos)
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.mensaje || "Error al enviar la solicitud.");
      return;
    }

    alert(data.mensaje + " Modo: " + data.modo);
    console.log("Documento editable:", data.documentoEditable);
  } catch (error) {
    alert("Error al conectar con el servidor.");
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("tipoPeticion").addEventListener("change", actualizarAyudaTipoPeticion);
  document.getElementById("btnVistaPrevia").addEventListener("click", mostrarVistaPrevia);
  document.getElementById("formPeticion").addEventListener("submit", enviarFormulario);
});
