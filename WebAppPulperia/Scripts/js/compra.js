let carrito = [];
let metodoEntrega = "Estandar"; // Estandar | Recojo

// ✅ Productos QUEMADOS por proveedor (IdProveedor real)
const productosPorProveedor = {

    1: [
        { id: 101, nombre: "Arroz Grano de Oro 1kg", precio: 1700 },
        { id: 102, nombre: "Arroz Tío Pelón 1kg", precio: 1650 },
        { id: 103, nombre: "Frijoles Rojos 1kg", precio: 1600 },
        { id: 104, nombre: "Frijoles Negros 1kg", precio: 1550 },
        { id: 105, nombre: "Azúcar Blanca 1kg", precio: 1200 },
        { id: 106, nombre: "Azúcar Morena 1kg", precio: 1250 },
        { id: 107, nombre: "Sal Refinada 500g", precio: 600 },
        { id: 108, nombre: "Harina de Trigo 1kg", precio: 1100 },
        { id: 109, nombre: "Harina de Maíz 1kg", precio: 950 },
        { id: 110, nombre: "Café Molido 250g", precio: 2100 }
    ],

    2: [
        { id: 201, nombre: "Aceite Girasol 1L", precio: 1800 },
        { id: 202, nombre: "Aceite Vegetal 900ml", precio: 1700 },
        { id: 203, nombre: "Atún Sardimar", precio: 900 },
        { id: 204, nombre: "Atún Tesoro del Mar", precio: 850 },
        { id: 205, nombre: "Sardinas en Salsa", precio: 750 },
        { id: 206, nombre: "Maíz Dulce en Lata", precio: 700 },
        { id: 207, nombre: "Frijoles Molidos Lata", precio: 800 },
        { id: 208, nombre: "Salsa de Tomate 400g", precio: 750 },
        { id: 209, nombre: "Puré de Tomate", precio: 850 }
    ],

    3: [
        { id: 301, nombre: "Leche Entera 1L", precio: 950 },
        { id: 302, nombre: "Leche Semi Descremada 1L", precio: 980 },
        { id: 303, nombre: "Queso Turrialba 250g", precio: 2200 },
        { id: 304, nombre: "Queso Mozzarella 200g", precio: 2000 },
        { id: 305, nombre: "Natilla 500g", precio: 1500 },
        { id: 306, nombre: "Mantequilla 250g", precio: 1800 },
        { id: 307, nombre: "Yogurt Natural 1L", precio: 1700 }
    ],

    4: [
        { id: 401, nombre: "Gaseosa Coca-Cola 2.5L", precio: 2200 },
        { id: 402, nombre: "Gaseosa Pepsi 2.5L", precio: 2100 },
        { id: 403, nombre: "Gaseosa Fanta 2.5L", precio: 2150 },
        { id: 404, nombre: "Refresco Tropical 1L", precio: 900 },
        { id: 405, nombre: "Jugo Del Monte 1L", precio: 1200 },
        { id: 406, nombre: "Agua 600ml", precio: 600 }
    ],

    5: [
        { id: 501, nombre: "Papas Lays Clásicas", precio: 850 },
        { id: 502, nombre: "Papas Tosty", precio: 800 },
        { id: 503, nombre: "Platanitos Salados", precio: 700 },
        { id: 504, nombre: "Galletas Oreo", precio: 950 },
        { id: 505, nombre: "Galletas María", precio: 850 },
        { id: 506, nombre: "Chocolate Gallito", precio: 600 },
        { id: 507, nombre: "Chicles Trident", precio: 500 }
    ],

    6: [
        { id: 601, nombre: "Detergente en Polvo 1kg", precio: 1800 },
        { id: 602, nombre: "Detergente Líquido 1L", precio: 2000 },
        { id: 603, nombre: "Cloro 1L", precio: 850 },
        { id: 604, nombre: "Desinfectante Multiuso", precio: 1200 },
        { id: 605, nombre: "Esponjas de Cocina", precio: 500 },
        { id: 606, nombre: "Papel Higiénico (4 rollos)", precio: 1600 }
    ]
};

function colones(n) {
    const num = Number(n) || 0;
    return "₡" + num.toLocaleString("es-CR");
}

function calcularEnvio() {
    return metodoEntrega === "Estandar" ? 1900 : 0;
}

function setMetodo(m) {
    metodoEntrega = m;
    $("#btnEstandar").toggleClass("nc-toggle-active", m === "Estandar");
    $("#btnRecojo").toggleClass("nc-toggle-active", m === "Recojo");
    actualizarResumen();
}

// ✅ Carga proveedores desde tu controller
function cargarProveedores() {
    $.ajax({
        type: "GET",
        url: "/Pulperia/ConsultarProveedores",
        dataType: "json",
        success: function (resp) {
            const ddl = $("#ddlProveedor");
            ddl.empty().append(`<option value="">Selecciona un proveedor</option>`);

            (resp?.data || []).forEach(p => {
                ddl.append(`<option value="${p.IdProveedor}">${p.Nombre}</option>`);
            });

            // 🔥 Al cambiar proveedor => carga sus productos "quemados"
            ddl.off("change").on("change", function () {
                cargarProductosQuemados($(this).val());
            });
        },
        error: function (xhr) {
            console.error("Error proveedores:", xhr.status, xhr.responseText);
            $("#ddlProveedor").html(`<option value="">Error cargando proveedores</option>`);
        }
    });
}

// ✅ Mete productos al combo según proveedor
function cargarProductosQuemados(idProveedor) {
    const ddl = $("#ddlProducto");
    ddl.empty();

    if (!idProveedor) {
        ddl.append(`<option value="">Seleccione un proveedor primero</option>`);
        return;
    }

    const lista = productosPorProveedor[idProveedor] || [];
    if (lista.length === 0) {
        ddl.append(`<option value="">Este proveedor no tiene productos asignados</option>`);
        return;
    }

    ddl.append(`<option value="">Selecciona un producto</option>`);
    lista.forEach(p => {
        ddl.append(`<option value="${p.id}" data-precio="${p.precio}">${p.nombre}</option>`);
    });
}

function agregarAlCarrito() {
    const provId = $("#ddlProveedor").val();
    const provNombre = $("#ddlProveedor option:selected").text();

    if (!provId) {
        alert("Selecciona un proveedor.");
        return;
    }

    const prodId = $("#ddlProducto").val();
    const prodNombre = $("#ddlProducto option:selected").text();
    const precio = Number($("#ddlProducto option:selected").data("precio"));

    if (!prodId) {
        alert("Selecciona un producto.");
        return;
    }

    const cantidad = Number($("#txtCantidad").val());
    if (!cantidad || cantidad < 1) {
        alert("Cantidad inválida.");
        return;
    }

    const existente = carrito.find(x => x.proveedorId == provId && x.productoId == prodId);
    if (existente) {
        existente.cantidad += cantidad;
    } else {
        carrito.push({
            proveedorId: provId,
            proveedorNombre: provNombre,
            productoId: prodId,
            productoNombre: prodNombre,
            precio: precio || 0,
            cantidad: cantidad
        });
    }

    $("#txtCantidad").val(1);
    renderCarrito();
}

function renderCarrito() {
    const tb = $("#tbCarrito");
    tb.empty();

    if (carrito.length === 0) {
        tb.append(`<tr><td colspan="6" class="nc-empty">Aún no hay productos en el carrito.</td></tr>`);
        actualizarResumen();
        return;
    }

    carrito.forEach((item, idx) => {
        const total = item.cantidad * item.precio;

        tb.append(`
      <tr>
        <td>${item.productoNombre}</td>
        <td>${item.proveedorNombre}</td>
        <td class="nc-th-center">
          <div class="nc-qty">
            <button type="button" data-act="menos" data-idx="${idx}">−</button>
            <strong>${item.cantidad}</strong>
            <button type="button" data-act="mas" data-idx="${idx}">+</button>
          </div>
        </td>
        <td class="nc-th-right">${colones(item.precio)}</td>
        <td class="nc-th-right"><strong>${colones(total)}</strong></td>
        <td class="nc-th-center">
          <button type="button" class="nc-trash" data-act="del" data-idx="${idx}">🗑</button>
        </td>
      </tr>
    `);
    });

    actualizarResumen();
}

function actualizarResumen() {
    const subtotal = carrito.reduce((acc, x) => acc + (x.cantidad * x.precio), 0);
    const envio = calcularEnvio();
    const total = subtotal + envio;

    $("#lbSubtotal").text(colones(subtotal));
    $("#lbEnvio").text(colones(envio));
    $("#lbTotal").text(colones(total));
}

function wireEvents() {
    $("#btnEstandar").on("click", () => setMetodo("Estandar"));
    $("#btnRecojo").on("click", () => setMetodo("Recojo"));
    $("#btnAgregar").on("click", agregarAlCarrito);

    $("#tbCarrito").on("click", "button", function () {
        const act = $(this).data("act");
        const idx = Number($(this).data("idx"));
        if (Number.isNaN(idx)) return;

        if (act === "del") carrito.splice(idx, 1);
        if (act === "mas") carrito[idx].cantidad += 1;
        if (act === "menos") {
            carrito[idx].cantidad -= 1;
            if (carrito[idx].cantidad <= 0) carrito.splice(idx, 1);
        }
        renderCarrito();
    });

    $("#btnGuardar").on("click", function () {
        const payload = {
            MetodoEntrega: metodoEntrega,
            Fecha: $("#dtFecha").val(),
            Hora: $("#tmHora").val(),
            Items: carrito
        };
        console.log("Payload compra:", payload);
        alert("Compra lista (revisá consola).");
    });
}

document.addEventListener("DOMContentLoaded", function () {
    // fecha default: hoy
    const hoy = new Date();
    const yyyy = hoy.getFullYear();
    const mm = String(hoy.getMonth() + 1).padStart(2, "0");
    const dd = String(hoy.getDate()).padStart(2, "0");
    $("#dtFecha").val(`${yyyy}-${mm}-${dd}`);

    setMetodo("Estandar");
    wireEvents();
    cargarProveedores();
    renderCarrito();
});
async function generarPdfCompra() {
    if (!carrito || carrito.length === 0) {
        alert("Agrega productos al carrito primero.");
        return;
    }

    const proveedorSeleccionado = $("#ddlProveedor option:selected").text();
    const metodo = metodoEntrega;
    const fecha = $("#dtFecha").val();
    const hora = $("#tmHora").val();

    const subtotal = carrito.reduce((acc, x) => acc + (x.cantidad * x.precio), 0);
    const envio = (metodoEntrega === "Estandar") ? 1900 : 0;
    const total = subtotal + envio;

    // jsPDF (UMD)
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Encabezado
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Resumen de Compra", 14, 16);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Proveedor: ${proveedorSeleccionado || "N/A"}`, 14, 26);
    doc.text(`Método de entrega: ${metodo}`, 14, 32);
    doc.text(`Fecha esperada: ${fecha || "N/A"}   Hora: ${hora || "N/A"}`, 14, 38);

    // Tabla
    const rows = carrito.map(x => ([
        x.productoNombre,
        x.proveedorNombre,
        String(x.cantidad),
        colones(x.precio),
        colones(x.cantidad * x.precio)
    ]));

    doc.autoTable({
        startY: 46,
        head: [["Producto", "Proveedor", "Cantidad", "Precio Unit.", "Total"]],
        body: rows,
        styles: { fontSize: 10 },
        headStyles: { fillColor: [240, 240, 240], textColor: 20 },
        columnStyles: {
            2: { halign: "right" },
            3: { halign: "right" },
            4: { halign: "right" }
        }
    });

    // Totales
    const y = doc.lastAutoTable.finalY + 10;
    doc.setFont("helvetica", "normal");
    doc.text(`Subtotal: ${colones(subtotal)}`, 140, y);
    doc.text(`Envío: ${colones(envio)}`, 140, y + 6);

    doc.setFont("helvetica", "bold");
    doc.text(`Total a pagar: ${colones(total)}`, 140, y + 14);

    // Abrir en nueva pestaña (o descargar)
    const nombre = `Compra_${new Date().toISOString().slice(0, 10)}.pdf`;

    // Opción A: abrir en otra pestaña
    doc.output("dataurlnewwindow");

    // Opción B: descargar (si preferís descargar, descomentá esta línea y comentá la de arriba)
    // doc.save(nombre);
}

$(document).ready(function () {
    $("#btnGuardar").off("click").on("click", generarPdfCompra);
});
