
const listaProductos = document.getElementById("lista-productos");
const buscador = document.getElementById("buscar");
const filtros = document.querySelectorAll(".filtro");
const sinResultados = document.getElementById("sin-resultados");

const modal = document.getElementById("modal-producto");
const modalImagen = document.getElementById("modal-imagen");
const modalNombre = document.getElementById("modal-nombre");
const modalCodigo = document.getElementById("modal-codigo");
const modalTallas = document.getElementById("modal-tallas");
const modalWhatsapp = document.getElementById("modal-whatsapp");
const cerrarModal = document.getElementById("cerrar-modal");

const telefono = "56999603328";

let filtroActual = "todos";

/* MOSTRAR PRODUCTOS */

function mostrarProductos() {

    const busqueda = buscador.value
        .toLowerCase()
        .trim();

    const productosFiltrados = productos.filter(producto => {

        const coincideBusqueda =
            producto.nombre.toLowerCase().includes(busqueda) ||
            producto.codigo.toLowerCase().includes(busqueda) ||
            producto.color.toLowerCase().includes(busqueda);

        const coincideColor =
            filtroActual === "todos" ||
            producto.color === filtroActual;

        return coincideBusqueda && coincideColor;

    });

    listaProductos.innerHTML = "";

    sinResultados.hidden = productosFiltrados.length !== 0;

    productosFiltrados.forEach(producto => {

        const tarjeta = document.createElement("article");

        tarjeta.className = "tarjeta-producto";

        tarjeta.innerHTML = `
            <div class="imagen-producto">

                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                    loading="lazy"
                >

            </div>

            <div class="info-producto">

                <span class="codigo-producto">
                    ${producto.codigo}
                </span>

                <h3>${producto.nombre}</h3>

                <p class="tallas">
                    Talla: ${tallaGeneral}
                </p>

                <button class="boton-producto">
                    Ver modelo ♡
                </button>

            </div>
        `;

        tarjeta.querySelector(".boton-producto")
            .addEventListener("click", () => {
                abrirProducto(producto);
            });

        listaProductos.appendChild(tarjeta);

    });

}

/* ABRIR PRODUCTO */

function abrirProducto(producto) {

    modalImagen.src = producto.imagen;
    modalImagen.alt = producto.nombre;

    modalNombre.textContent = producto.nombre;

    modalCodigo.textContent =
        "Código: " + producto.codigo;

    modalTallas.textContent =
        "Talla: " + tallaGeneral;

    const mensaje =
        `¡Hola! ♡ Me interesa la polera ${producto.nombre}, ` +
        `código ${producto.codigo}, talla ${tallaGeneral}. ` +
        `¿Me podrían dar más información?`;

    modalWhatsapp.href =
        `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

    modal.showModal();

    document.body.style.overflow = "hidden";

}

/* CERRAR PRODUCTO */

cerrarModal.addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("click", evento => {

    if (evento.target === modal) {
        modal.close();
    }

});

modal.addEventListener("close", () => {
    document.body.style.overflow = "";
});

/* BUSCADOR */

buscador.addEventListener("input", mostrarProductos);

/* FILTROS */

filtros.forEach(boton => {

    boton.addEventListener("click", () => {

        filtros.forEach(filtro => {
            filtro.classList.remove("activo");
        });

        boton.classList.add("activo");

        filtroActual = boton.dataset.filtro;

        mostrarProductos();

    });

});

/* INICIAR CATÁLOGO */

mostrarProductos();
