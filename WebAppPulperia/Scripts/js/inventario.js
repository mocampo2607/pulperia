document.addEventListener("DOMContentLoaded", () => {

    const inputBuscar = document.querySelector(".buscar input");
    const filtroCategoria = document.querySelector(".filtro select");
    const btnBuscar = document.querySelector(".btn-buscar-green");
    const tabla = document.querySelector(".tabla-inventario tbody");
    const btnAdd = document.querySelector(".btn-add");

    // --------------------------
    // 1. FILTRO POR NOMBRE
    // --------------------------
    function filtrar() {
        const texto = inputBuscar.value.toLowerCase();
        const categoria = filtroCategoria.value;

        const filas = tabla.querySelectorAll("tr");

        filas.forEach(fila => {
            const nombre = fila.children[1].textContent.toLowerCase();
            const cat = fila.children[2].textContent;

            let coincideNombre = nombre.includes(texto);
            let coincideCategoria = categoria === "" || categoria === cat;

            fila.style.display = (coincideNombre && coincideCategoria) ? "" : "none";
        });
    }

    inputBuscar.addEventListener("input", filtrar);
    filtroCategoria.addEventListener("change", filtrar);
    btnBuscar.addEventListener("click", filtrar);


    // --------------------------
    // 2. ELIMINAR PRODUCTO
    // --------------------------
    tabla.addEventListener("click", (e) => {
        if (e.target.closest(".btn-eliminar")) {

            const fila = e.target.closest("tr");
            const nombre = fila.children[1].textContent;

            if (confirm(`¿Seguro que desea eliminar "${nombre}" del inventario?`)) {
                fila.remove();
            }
        }
    });


    // --------------------------
    // 3. EDITAR PRODUCTO
    // --------------------------
    tabla.addEventListener("click", (e) => {
        if (e.target.closest(".btn-editar")) {

            const fila = e.target.closest("tr");
            const id = fila.children[0].textContent;
            const nombre = fila.children[1].textContent;
            const cat = fila.children[2].textContent;
            const cad = fila.children[3].textContent;
            const precio = fila.children[4].textContent.replace("₡", "").replace(",", "");
            const stock = fila.children[5].textContent;

            alert(
                `Editar producto:\n\nID: ${id}\nNombre: ${nombre}\nCategoría: ${cat}\nCaducidad: ${cad}\nPrecio: ${precio}\nStock: ${stock}\n\n(Implementa aquí un modal de edición)`
            );
        }
    });


    // --------------------------
    // 4. AÑADIR PRODUCTO (Modal simple)
    // --------------------------
    btnAdd.addEventListener("click", () => {

        const nombre = prompt("Nombre del producto:");
        if (!nombre) return;

        const categoria = prompt("Categoría:");
        if (!categoria) return;

        const fecha = prompt("Fecha de caducidad (YYYY-MM-DD):");
        if (!fecha) return;

        const precio = prompt("Precio (solo número):");
        if (!precio) return;

        const stock = prompt("Stock:");
        if (!stock) return;

        const id = "P" + String(tabla.rows.length + 1).padStart(3, "0");

        const nuevaFila = `
            <tr>
                <td>${id}</td>
                <td>${nombre}</td>
                <td>${categoria}</td>
                <td>${fecha}</td>
                <td>₡${Number(precio).toLocaleString("es-CR", { minimumFractionDigits: 2 })}</td>
                <td>${stock}</td>

                </td>
            </tr>
        `;

        tabla.insertAdjacentHTML("beforeend", nuevaFila);
    });

});


function ProcesarConsulta() {

    $.ajax({
        type: 'GET',
        url: '/Pulperia/ConsultarProductos',
        dataType: 'json',
        success: function (respuesta) {

            console.log("Respuesta AJAX:", respuesta);

            let cuerpo = document.getElementById('bodyTabla');
            cuerpo.innerHTML = '';

            if (!respuesta || !respuesta.data) {
                console.warn("No viene data en la respuesta");
                return;
            }

            respuesta.data.forEach(prod => {

                let fila = document.createElement("tr");

                fila.innerHTML = `
                    <td>${prod.TP_Id_Producto}</td>
                    <td>${prod.TP_Nombre}</td>
                    <td>₡${prod.TP_Precio_Venta}</td>
                    <td>${prod.TP_Stock}</td>
                `;

                cuerpo.appendChild(fila);
            });

        },
        error: function (error) {
            console.error('Error AJAX:', error);
        }
    });
}
document.addEventListener("DOMContentLoaded", ProcesarConsulta);

document.getElementById("btnAgregar").addEventListener("click", function () {

    // Aquí lees los valores de los inputs (ajustá los IDs según tu HTML)
    let IdProveedor = document.getElementById("IdProveedor").value;
    let Nombre = document.getElementById("Nombre").value;
    let PrecioVenta = document.getElementById("PrecioVenta").value;
    let Stock = document.getElementById("Stock").value;

    $.ajax({
        type: "POST",
        url: "/Pulperia/InsertarProducto",
        data: {
            IdProveedor: IdProveedor,
            Nombre: Nombre,
            PrecioVenta: PrecioVenta,
            Stock: Stock
        },
        success: function (respuesta) {
            console.log("InsertarProducto →", respuesta);

            if (respuesta.Resultado > 0) {
                alert("Producto insertado correctamente ✔");
                ProcesarConsulta(); // Refresca la tabla
            } else {
                alert("Error al insertar producto ❌");
            }
        },
        error: function (error) {
            console.error("Error AJAX:", error);
        }
    });

});
function ProcesarCreacionProducto() {

    let IdProveedor = document.getElementById('txtProveedor').value;
    let Nombre = document.getElementById('txtNombre').value;
    let PrecioVenta = document.getElementById('txtPrecio').value;
    let Stock = document.getElementById('txtStock').value;

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: '/Pulperia/CrearProducto',
        data: {
            'IdProveedor': IdProveedor,
            'Nombre': Nombre,
            'PrecioVenta': PrecioVenta,
            'Stock': Stock
        },
        success: function (respuesta) {
            console.log(respuesta);

            if (respuesta.Estado === 'Producto insertado correctamente') {
                alert('Producto creado correctamente.');

                document.getElementById('txtProveedor').value = '';
                document.getElementById('txtNombre').value = '';
                document.getElementById('txtPrecio').value = '';
                document.getElementById('txtStock').value = '';
            }
            else {
                alert('Error al crear el producto.');
            }

        },
        error: function (error) {
            console.error('Error:', error);
        }
    });
}

$(document).on("click", ".btn-eliminar", function () {

    let id = $(this).data("id");

    if (!confirm("¿Seguro de eliminar este producto?")) {
        return;
    }

    $.ajax({
        url: "/Pulperia/EliminarProducto",
        type: "POST",
        data: { idProducto: id },
        success: function (resp) {

            alert(resp.Estado);

            if (resp.Estado === "Producto eliminado correctamente") {
                cargarProductos(); // Recargar tabla
            }
        }
    });

});

function ProcesarEliminarProducto() {

    let id = document.getElementById("txtIdEliminar").value;

    if (id.trim() === "") {
        alert("Debe ingresar un ID válido.");
        return;
    }

    if (!confirm("¿Seguro que desea eliminar el producto con ID " + id + "?")) {
        return;
    }

    $.ajax({
        type: "POST",
        dataType: "json",
        url: "/Pulperia/EliminarProducto",
        data: { idProducto: id },
        success: function (respuesta) {

            alert(respuesta.Estado);

            if (respuesta.Estado === "Producto eliminado correctamente") {
                ProcesarConsulta(); // refrescar tabla
                document.getElementById("txtIdEliminar").value = "";
            }
        },
        error: function (error) {
            console.error("Error AJAX:", error);
        }
    });

}
