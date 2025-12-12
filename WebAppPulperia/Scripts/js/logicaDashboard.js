function CerrarSesion() {
    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: '/Pulperia/CerrarSesion',
        data: {},
        success: function (respuesta) {
            console.log(respuesta);

            if (respuesta.Estado === 'OK') {
                window.location.replace('/Pulperia/Login')
            }
            else {
                alert('Error al cerrar sesión. Por favor, inténtelo de nuevo más tarde.');
            }
        },
        error: function (error) {
            console.error('Error:', error);
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {

    let btnVentas = document.getElementById("btnVentas");

    if (btnVentas) {
        btnVentas.addEventListener("click", function () {
            window.location.href = '/Pulperia/Ventas';
        });
    }

});

document.addEventListener("DOMContentLoaded", function () {

    let btnInventario = document.getElementById("btnInventario");

    if (btnInventario) {
        btnInventario.addEventListener("click", function () {
            window.location.href = '/Pulperia/Inventario';
        });
    }

});

document.addEventListener("DOMContentLoaded", function () {

    let btnInventario = document.getElementById("btnCompras");

    if (btnInventario) {
        btnInventario.addEventListener("click", function () {
            window.location.href = '/Pulperia/Compras';
        });
    }

});

document.addEventListener("DOMContentLoaded", function () {

    let btnInventario = document.getElementById("btnProveedores");

    if (btnInventario) {
        btnInventario.addEventListener("click", function () {
            window.location.href = '/Pulperia/Proveedores';
        });
    }

});

