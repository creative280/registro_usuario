class SistemaRegistro {
    constructor() {
        this.usuarios = [];
    }

    registrarUsuario(nombre, correo, contrasena) {
        // Validaciones en una sola línea (Early Returns)
        if (!nombre || !correo || !contrasena) return { success: false, mensaje: "Todos los campos son obligatorios." };
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return { success: false, mensaje: "Formato de correo inválido." };
        if (!/[A-Z]/.test(contrasena)) return { success: false, mensaje: "La contraseña requiere una mayúscula." };
        if (this.usuarios.some(u => u.correo === correo)) return { success: false, mensaje: "Correo ya registrado." };

        // Si pasa todas las validaciones, se guarda
        this.usuarios.push({ nombre, correo, contrasena });
        return { success: true, mensaje: "Registro exitoso." };
    }
}

const sistema = new SistemaRegistro();

// Referencias de la Interfaz (DOM)
const UI = {
    form: document.getElementById("registroForm"),
    mensaje: document.getElementById("mensaje"),
    lista: document.getElementById("listaUsuarios")
};

// Evento al enviar el formulario
UI.form.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita recargar la página

    // Obtenemos los valores de los inputs usando desestructuración y map
    const [nombre, correo, contrasena] = ["nombre", "correo", "contrasena"]
        .map(id => document.getElementById(id).value.trim());

    // Intentamos registrar al usuario
    const res = sistema.registrarUsuario(nombre, correo, contrasena);
    
    // Mostramos el mensaje dinámicamente según el resultado
    UI.mensaje.className = `mensaje ${res.success ? "exito" : "error"}`;
    UI.mensaje.textContent = res.mensaje;

    // Si fue exitoso, limpiamos el formulario y actualizamos la lista
    if (res.success) {
        UI.form.reset();
        UI.lista.innerHTML = sistema.usuarios
            .map(u => `<li>${u.nombre} <span>${u.correo}</span></li>`)
            .join(''); // Forma simplificada de pintar el HTML
    }
});
