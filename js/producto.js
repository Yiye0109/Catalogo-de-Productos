class Producto {
    constructor(imagen, nombre, precio, stock, descripcion, id = null) {
        this.id = id || Date.now().toString();
        this.imagen = Producto.normalizarRutaImagen(imagen);
        this.nombre = nombre;
        this.precio = parseFloat(precio);
        this.stock = parseInt(stock, 10);
        this.descripcion = descripcion;
    }

    static normalizarRutaImagen(ruta) {
        const limpia = (ruta || "").trim();
        if (!limpia) return "img/sin-imagen.png";
        if (limpia.startsWith("img/") || limpia.startsWith("./img/") || limpia.startsWith("http://") || limpia.startsWith("https://")) {
            return limpia;
        }
        return `img/${limpia}`;
    }

    actualizarDatos(imagen, nombre, precio, stock, descripcion) {
        this.imagen = Producto.normalizarRutaImagen(imagen);
        this.nombre = nombre;
        this.precio = parseFloat(precio);
        this.stock = parseInt(stock, 10);
        this.descripcion = descripcion;
    }

    generarTarjetaHTML() {
        const fallbackImg = "img/sin-imagen.png";
        return `
            <article class="card">
                <img 
                    src="${this.imagen}" 
                    alt="${this.nombre}" 
                    class="card-img"
                    onerror="this.onerror=null; this.src='${fallbackImg}';"
                >
                <div class="card-body">
                    <h3 class="card-title">${this.nombre}</h3>
                    <div class="card-meta">
                        <span class="card-price">$${this.precio.toFixed(2)}</span>
                        <span class="card-stock">Stock: ${this.stock}</span>
                    </div>
                    <p class="card-desc">${this.descripcion}</p>
                    <div class="card-actions">
                        <button class="btn btn-edit" onclick="iniciarEdicion('${this.id}')">Editar</button>
                        <button class="btn btn-delete" onclick="eliminarProducto('${this.id}')">Eliminar</button>
                    </div>
                </div>
            </article>
        `;
    }
}
