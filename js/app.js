const gestor = new GestorCatalogo();

const form = document.getElementById("producto-form");
const formTitulo = document.getElementById("form-titulo");
const inputId = document.getElementById("producto-id");
const inputImagen = document.getElementById("imagen");
const inputNombre = document.getElementById("nombre");
const inputPrecio = document.getElementById("precio");
const inputStock = document.getElementById("stock");
const inputDescripcion = document.getElementById("descripcion");
const btnGuardar = document.getElementById("btn-guardar");
const btnCancelar = document.getElementById("btn-cancelar");
const contenedorProductos = document.getElementById("lista-productos");

document.addEventListener("DOMContentLoaded", () => {
    gestor.renderizarCatalogo(contenedorProductos);
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const id = inputId.value;
    const imagen = inputImagen.value.trim();
    const nombre = inputNombre.value.trim();
    const precio = inputPrecio.value;
    const stock = inputStock.value;
    const descripcion = inputDescripcion.value.trim();

    if (id) {
        gestor.editarProducto(id, imagen, nombre, precio, stock, descripcion);
        resetearFormulario();
    } else {
        const nuevoProducto = new Producto(
            imagen,
            nombre,
            precio,
            stock,
            descripcion,
        );
        gestor.agregarProducto(nuevoProducto);
        form.reset();
    }

    gestor.renderizarCatalogo(contenedorProductos);
});

function iniciarEdicion(id) {
    const producto = gestor.obtenerProductoPorId(id);
    if (!producto) return;

    inputId.value = producto.id;
    inputImagen.value = producto.imagen;
    inputNombre.value = producto.nombre;
    inputPrecio.value = producto.precio;
    inputStock.value = producto.stock;
    inputDescripcion.value = producto.descripcion;

    formTitulo.textContent = "Editar Producto";
    btnGuardar.textContent = "Actualizar Producto";
    btnCancelar.classList.remove("hidden");
    form.scrollIntoView({ behavior: "smooth" });
}

function eliminarProducto(id) {
    if (confirm("¿Estás seguro de que deseas eliminar este producto?")) {
        gestor.eliminarProducto(id);
        if (inputId.value === id) {
            resetearFormulario();
        }
        gestor.renderizarCatalogo(contenedorProductos);
    }
}

btnCancelar.addEventListener("click", resetearFormulario);

function resetearFormulario() {
    form.reset();
    inputId.value = "";
    formTitulo.textContent = "Agregar Nuevo Producto";
    btnGuardar.textContent = "Guardar Producto";
    btnCancelar.classList.add("hidden");
}
