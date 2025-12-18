// ===== Scroll arriba =====
document.querySelectorAll(".subir").forEach(btn => {
    btn.addEventListener("click", e => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

// ===== Formulario =====
const form = document.getElementById("contactForm");
if (form) {
    form.addEventListener("submit", e => {
        e.preventDefault();
        alert("Mensaje enviado correctamente ☕");
        form.reset();
    });
}

// ===== Carrito de la compra =====
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const listaCarrito = document.getElementById("lista-carrito");
const totalHTML = document.getElementById("total");
const btnVaciar = document.getElementById("vaciar-carrito");

// Botones "Agregar al carrito"
document.querySelectorAll(".btn-agregar").forEach(btn => {
    btn.addEventListener("click", () => {
        const libro = btn.closest(".libro");
        const nombre = libro.dataset.nombre;
        const precio = parseFloat(libro.dataset.precio);

        carrito.push({ nombre, precio });
        guardarCarrito();
        renderCarrito();
    });
});

// Función para renderizar el carrito
function renderCarrito() {
    listaCarrito.innerHTML = "";

    if (carrito.length === 0) {
        listaCarrito.innerHTML = "<p>El carrito está vacío</p>";
        totalHTML.textContent = "Total: 0.00 €";
        return;
    }

    let total = 0;

    carrito.forEach(item => {
        total += item.precio;
        listaCarrito.innerHTML += `
            <div class="carrito-item">
                <span>${item.nombre}</span>
                <span>${item.precio.toFixed(2)} €</span>
            </div>
        `;
    });

    totalHTML.textContent = `Total: ${total.toFixed(2)} €`;
}

// Guardar carrito en localStorage
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Vaciar carrito
if (btnVaciar) {
    btnVaciar.addEventListener("click", () => {
        carrito = [];
        guardarCarrito();
        renderCarrito();
    });
}

// Inicializar carrito al cargar la página
renderCarrito();
