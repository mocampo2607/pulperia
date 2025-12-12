document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.querySelector(".venta-search-add input");
    const addProductBtn = document.querySelector(".venta-add-btn");
    const payBtn = document.querySelector(".venta-pay-btn");
    const invoiceBtn = document.querySelector(".venta-invoice-btn");

    const tbody = document.querySelector(".venta-table tbody");
    const totalItemsText = document.querySelector(".venta-bottom-info span:first-child");
    const totalAmountText = document.querySelector(".venta-bottom-info span strong");
    const bigTotal = document.querySelector(".venta-total-box h2");

    // ---------------------------------------------------
    // FUNCIONES AUXILIARES
    // ---------------------------------------------------

    // Convierte "₡2.500" a 2500
    function parseCurrency(str) {
        if (!str) return 0;
        return Number(str.replace(/[^\d]/g, ""));
    }

    // Convierte 2500 a "₡2.500"
    function toCRC(num) {
        return "₡" + Math.round(num).toLocaleString("es-CR");
    }

    // ---------------------------------------------------
    // RECALCULAR TOTALES
    // ---------------------------------------------------
    function recalcTotals() {
        let totalItems = 0;
        let totalAmount = 0;

        tbody.querySelectorAll("tr").forEach(row => {
            const qty = Number(row.querySelector(".venta-qty span").textContent);
            const price = parseCurrency(row.children[2].textContent);

            const subtotal = qty * price;
            row.children[3].textContent = toCRC(subtotal);

            totalItems += qty;
            totalAmount += subtotal;
        });

        totalItemsText.textContent = `Total Artículos: ${totalItems}`;
        totalAmountText.textContent = toCRC(totalAmount);
        bigTotal.textContent = toCRC(totalAmount);
    }

    // -----------------------------------------------------
    // ➕➖ CONTROL DE CANTIDADES
    // -----------------------------------------------------
    tbody.addEventListener("click", e => {
        if (e.target.tagName === "BUTTON") {
            const btn = e.target;
            const qtySpan = btn.parentElement.querySelector("span");
            let qty = Number(qtySpan.textContent);

            if (btn.textContent === "+") qty++;
            else if (btn.textContent === "-" && qty > 1) qty--;

            qtySpan.textContent = qty;
            recalcTotals();
        }
    });

    // -----------------------------------------------------
    // ❌ ELIMINAR PRODUCTO
    // -----------------------------------------------------
    tbody.addEventListener("click", e => {
        if (e.target.classList.contains("venta-delete")) {
            e.target.closest("tr").remove();
            recalcTotals();
        }
    });

    // -----------------------------------------------------
    // 🔍 BUSCAR PRODUCTO
    // -----------------------------------------------------
    searchInput.addEventListener("input", () => {
        const term = searchInput.value.toLowerCase();

        tbody.querySelectorAll("tr").forEach(row => {
            const product = row.children[0].textContent.toLowerCase();
            row.style.display = product.includes(term) ? "" : "none";
        });
    });

    // =====================================================
    //           MODAL PARA CREAR PRODUCTOS
    // =====================================================

    const modal = document.getElementById("modalCrearProducto");
    const btnCerrarModal = document.getElementById("btnCerrarModal");
    const btnGuardarProducto = document.getElementById("btnGuardarProducto");

    const inputNombre = document.getElementById("nuevoNombre");
    const inputPrecio = document.getElementById("nuevoPrecio");
    const inputCantidad = document.getElementById("nuevoCantidad");

    addProductBtn.addEventListener("click", () => {
        modal.style.display = "flex";
    });

    btnCerrarModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    modal.addEventListener("click", e => {
        if (e.target === modal) modal.style.display = "none";
    });

    btnGuardarProducto.addEventListener("click", () => {
        const nombre = inputNombre.value.trim();
        const precio = Number(inputPrecio.value);
        const cantidad = Number(inputCantidad.value);

        if (nombre === "" || precio <= 0 || cantidad <= 0) {
            alert("Completa todos los campos correctamente.");
            return;
        }

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${nombre}</td>
            <td>
                <div class="venta-qty">
                    <button>-</button>
                    <span>${cantidad}</span>
                    <button>+</button>
                </div>
            </td>
            <td>${toCRC(precio)}</td>
            <td>${toCRC(precio * cantidad)}</td>
            <td><i class="venta-delete">Borrar</i></td>
        `;

        tbody.appendChild(tr);

        inputNombre.value = "";
        inputPrecio.value = "";
        inputCantidad.value = 1;

        modal.style.display = "none";

        recalcTotals();
    });

    // -----------------------------------------------------
    // 💵 Pagar
    // -----------------------------------------------------
    payBtn.addEventListener("click", () => {
        alert("Pago registrado por " + bigTotal.textContent);
    });

    // -----------------------------------------------------
    // 🧾 GENERAR FACTURA (PDF)
    // -----------------------------------------------------
    invoiceBtn.addEventListener("click", () => {
        if (!window.jspdf || !window.jspdf.jsPDF) {
            alert("⚠ ERROR: No se encontró jsPDF.\nAgrega esta línea antes del JS:");
            alert(`<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>`);
            return;
        }

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        let y = 20;

        doc.setFontSize(18);
        doc.text("Factura de Venta", 105, y, { align: "center" });
        y += 12;

        doc.setFontSize(12);
        doc.text("Fecha: " + new Date().toLocaleString(), 20, y);
        y += 10;

        doc.setFontSize(13);
        doc.text("Producto", 20, y);
        doc.text("Cant.", 90, y);
        doc.text("Precio", 120, y);
        doc.text("Subtotal", 160, y);
        y += 8;

        tbody.querySelectorAll("tr").forEach(row => {
            const producto = row.children[0].textContent.trim();
            const cantidad = row.querySelector(".venta-qty span").textContent;
            const precio = row.children[2].textContent;
            const subtotal = row.children[3].textContent;

            doc.setFontSize(11);
            doc.text(producto, 20, y);
            doc.text(String(cantidad), 95, y);
            doc.text(precio, 120, y);
            doc.text(subtotal, 160, y);

            y += 7;
        });

        y += 10;
        doc.setFontSize(14);
        doc.text("TOTAL A PAGAR: " + bigTotal.textContent, 20, y);

        doc.save("Factura.pdf");
    });

});
