class GestorCatalogo {
    constructor(claveStorage = "catalogo_productos_eval3") {
        this.claveStorage = claveStorage;
        this.productos = this.cargarDesdeStorage();
    }

    cargarDesdeStorage() {
        const datosGuardados = localStorage.getItem(this.claveStorage);
        if (!datosGuardados) return [];

        const arregloPlano = JSON.parse(datosGuardados);
        return arregloPlano.map(
            (item) =>
                new Producto(
                    item.imagen,
                    item.nombre,
                    item.precio,
                    item.stock,
                    item.descripcion,
                    item.id,
                ),
        );
    }

    guardarEnStorage() {
        localStorage.setItem(this.claveStorage, JSON.stringify(this.productos));
    }

    agregarProducto(producto) {
        this.productos.push(producto);
        this.guardarEnStorage();
    }

    obtenerProductoPorId(id) {
        return this.productos.find((prod) => prod.id === id);
    }

    editarProducto(id, imagen, nombre, precio, stock, descripcion) {
        const producto = this.obtenerProductoPorId(id);
        if (producto) {
            producto.actualizarDatos(
                imagen,
                nombre,
                precio,
                stock,
                descripcion,
            );
            this.guardarEnStorage();
        }
    }

    eliminarProducto(id) {
        this.productos = this.productos.filter((prod) => prod.id !== id);
        this.guardarEnStorage();
    }

    renderizarCatalogo(contenedorDOM) {
        if (this.productos.length === 0) {
            contenedorDOM.innerHTML = `
                <div class="empty-msg">
                    No hay productos registrados en el catálogo D:
                </div>
            `;
            return;
        }

        contenedorDOM.innerHTML = this.productos
            .map((producto) => producto.generarTarjetaHTML())
            .join("");
    }
}
