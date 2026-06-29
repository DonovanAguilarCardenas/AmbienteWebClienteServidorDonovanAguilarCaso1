//Hola profe Dios lo bendiga
// Obtener el formulario
const formulario = document.querySelector('form');

// Evento al enviar el formulario
formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Evitar que recargue la página
    
    // Obtener los valores de los campos
    const nombre = document.querySelector('input[type="text"]:nth-of-type(1)').value.trim();
    const contacto = document.querySelector('input[type="text"]:nth-of-type(2)').value.trim();
    const fecha = document.querySelector('input[type="date"]').value;
    const personas = document.querySelector('input[type="number"]').value;
    const comentarios = document.querySelector('textarea').value.trim();
    
    // Limpiar mensajes previos
    const mensajeAnterior = document.getElementById('mensaje');
    if (mensajeAnterior) {
        mensajeAnterior.remove();
    }
    
    // Valida que los campos obligatorios no estén vacíos
    if (nombre === '' || contacto === '' || fecha === '' || personas === '' || comentarios === '') {
        mostrarError('Chavito por favor, completa todos los campos obligatorios');
        return;
    }
    
    // Validar que el número de personas sea mayor a cero
    if (parseInt(personas) <= 0) {
        mostrarError('El número de personas debe ser mayor a cero');
        return;
    }
    
    // Validar que la fecha no sea anterior a la actual
    const fechaIngresada = new Date(fecha);
    const fechaActual = new Date();
    fechaActual.setHours(0, 0, 0, 0);
    
    if (fechaIngresada < fechaActual) {
        mostrarError('La fecha de reservación no puede ser anterior a la fecha actual');
        return;
    }
    
    // Validar formato básico del contacto (teléfono o email)
    const formatoContacto = /^[0-9]{8,10}$|^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!formatoContacto.test(contacto)) {
        mostrarError('El contacto debe ser un teléfono válido (8-10 dígitos) o un email válido');
        return;
    }
    
    // Si todas las validaciones pasan, mostrar mensaje de confirmación
    mostrarConfirmacion(nombre, contacto, fecha, personas, comentarios);
    
    // Limpiar formulario
    formulario.reset();
});

// Función para mostrar errores
function mostrarError(mensaje) {
    const div = document.createElement('div');
    div.id = 'mensaje';
    div.style.color = 'white';
    div.style.backgroundColor = '#CE1126';
    div.style.padding = '15px';
    div.style.marginBottom = '20px';
    div.style.borderRadius = '5px';
    div.style.textAlign = 'center';
    div.textContent = '❌ ' + mensaje;
    
    const formularioSection = document.querySelector('form').parentElement;
    formularioSection.insertBefore(div, document.querySelector('form'));
}

// Función para mostrar confirmación
function mostrarConfirmacion(nombre, contacto, fecha, personas, comentarios) {
    const div = document.createElement('div');
    div.id = 'mensaje';
    div.style.color = 'white';
    div.style.backgroundColor = '#006847';
    div.style.padding = '15px';
    div.style.marginBottom = '20px';
    div.style.borderRadius = '5px';
    
    div.innerHTML = `
        <h3> Reservación Confirmada :)</h3>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Contacto:</strong> ${contacto}</p>
        <p><strong>Fecha:</strong> ${fecha}</p>
        <p><strong>Número de personas:</strong> ${personas}</p>
        <p><strong>Comentarios:</strong> ${comentarios}</p>
    `;
    
    const formularioSection = document.querySelector('form').parentElement;
    formularioSection.insertBefore(div, document.querySelector('form'));
}