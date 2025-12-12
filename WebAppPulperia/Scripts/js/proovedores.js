/* =========================================================
   CARGAR LISTA DE PROVEEDORES
========================================================= */
function ProcesarConsultaProveedores() {

    $.ajax({
        type: 'GET',
        url: '/Pulperia/ConsultarProveedores',
        dataType: 'json',
        success: function (respuesta) {

            console.log("Respuesta AJAX:", respuesta);

            const cuerpo = document.getElementById('bodyTablaProveedores');
            if (!cuerpo) {
                console.error("No existe bodyTablaProveedores");
                return;
            }

            cuerpo.innerHTML = '';

            if (!respuesta || !respuesta.data) {
                console.warn("No viene data");
                return;
            }

            respuesta.data.forEach(prov => {

                const fila = document.createElement("tr");
                fila.innerHTML = `
                    <td>${prov.IdProveedor}</td>
                    <td>${prov.Nombre}</td>
                    <td>${prov.Contacto}</td>
                    <td>${prov.Telefono}</td>
                `;

                cuerpo.appendChild(fila);
            });
        },
        error: function (xhr) {
            console.error("Error AJAX:", xhr.status, xhr.responseText);
        }
    });
}

document.addEventListener("DOMContentLoaded", ProcesarConsultaProveedores);


/* =========================================================
   CREAR PROVEEDOR
========================================================= */
function ProcesarCreacionProveedor() {

    const Nombre = document.getElementById('txtNombreProveedor').value;
    const Contacto = document.getElementById('txtContactoProveedor').value;
    const Telefono = document.getElementById('txtTelefonoProveedor').value;

    $.ajax({
        type: 'POST',
        url: '/Pulperia/CrearProveedor',
        dataType: 'json',
        data: {
            Nombre: Nombre,
            Contacto: Contacto,
            Telefono: Telefono
        },
        success: function (respuesta) {

            alert(respuesta.Estado);

            if (respuesta.Estado === 'Proveedor insertado correctamente') {

                document.getElementById('txtNombreProveedor').value = '';
                document.getElementById('txtContactoProveedor').value = '';
                document.getElementById('txtTelefonoProveedor').value = '';

                ProcesarConsultaProveedores();
            }
        },
        error: function (xhr) {
            console.error("Error crear:", xhr.status, xhr.responseText);
        }
    });
}


/* =========================================================
   ELIMINAR PROVEEDOR
========================================================= */
function ProcesarEliminarProveedor() {

    const id = document.getElementById('txtIdProveedorEliminar').value;

    if (!id) {
        alert("Ingrese un ID válido");
        return;
    }

    if (!confirm("¿Eliminar proveedor con ID " + id + "?")) {
        return;
    }

    $.ajax({
        type: 'POST',
        url: '/Pulperia/EliminarProveedor',
        dataType: 'json',
        data: {
            IdProveedor: id
        },
        success: function (respuesta) {

            alert(respuesta.Estado);

            if (respuesta.Estado === 'Proveedor eliminado correctamente') {
                document.getElementById('txtIdProveedorEliminar').value = '';
                ProcesarConsultaProveedores();
            }
        },
        error: function (xhr) {
            console.error("Error eliminar:", xhr.status, xhr.responseText);
        }
    });
}
