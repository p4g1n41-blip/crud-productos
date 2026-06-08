const API_URL = "/api/productos";

const formulario = document.getElementById("productoForm");
const tabla = document.getElementById("tablaProductos");

let productoEditando = null;

async function cargarProductos() {
    const respuesta = await fetch(API_URL);
    const productos = await respuesta.json();

    tabla.innerHTML = "";

    productos.forEach((producto) => {
        tabla.innerHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>${producto.precio}</td>
                <td>${producto.categoria}</td>
                <td>
                    <button onclick="editarProducto('${producto._id}','${producto.nombre}','${producto.precio}','${producto.categoria}')">
                        Editar
                    </button>

                    <button onclick="eliminarProducto('${producto._id}')">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

formulario.addEventListener("submit", async (e) => {
    e.preventDefault();

    const producto = {
        nombre: document.getElementById("nombre").value,
        precio: document.getElementById("precio").value,
        categoria: document.getElementById("categoria").value
    };

    if (productoEditando) {

        await fetch(`${API_URL}/${productoEditando}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(producto)
        });

        productoEditando = null;

    } else {

        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(producto)
        });

    }

    formulario.reset();
    cargarProductos();
});

function editarProducto(id, nombre, precio, categoria) {

    document.getElementById("nombre").value = nombre;
    document.getElementById("precio").value = precio;
    document.getElementById("categoria").value = categoria;

    productoEditando = id;
}

async function eliminarProducto(id) {

    if (!confirm("¿Deseas eliminar este producto?")) {
        return;
    }

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    cargarProductos();
}

cargarProductos();