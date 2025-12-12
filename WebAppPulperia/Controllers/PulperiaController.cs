using System;
using System.Collections.Generic;
using System.Data.Entity.Core.Objects;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using WebAppPulperia.Models;

namespace WebAppPulperia.Controllers
{
    // Metodos de interfaz 
    public class PulperiaController : Controller
    {
        public ActionResult Login()
        {
            return View();
        }

        public ActionResult Dashboard()
        {
            return View();
        }

        public ActionResult Ventas()
        {
            return View();
        }

        public ActionResult Inventario()
        {
            return View();
        }

        public ActionResult Compras()
        {
            return View();
        }

        public ActionResult Proveedores()
        {
            return View();
        }




        // Metodos de comunicacion JSON 

        public JsonResult VerificarUsuario(string usuario, string password)
        {
            string userPrueba = "Admin";
            string passPrueba = "123";

            int resultadoSimulado = 0;

            if (usuario == userPrueba && password == passPrueba)
            {
                resultadoSimulado = 1;
            }

            if (resultadoSimulado == 1)
            {
                Session["AUTENTICADO"] = "SI";
                Session["USUARIO"] = usuario;   // <<--- Guardar nombre del usuario
                return Json(new { Estado = "OK" });
            }
            else
            {
                Session["AUTENTICADO"] = "NO";
                Session["USUARIO"] = null;
                return Json(new { Estado = "FALLIDO" });
            }
        }

        public JsonResult ConsultarProductos() 
        {
            DBPULPERIAEntities conexion = new DBPULPERIAEntities();
            var dataSetProductos = conexion.pr_ConsultarProductos();
            return Json(new { data = dataSetProductos }, JsonRequestBehavior.AllowGet);

        }

        [HttpPost]
        public JsonResult CrearProducto(int IdProveedor, string Nombre, decimal PrecioVenta, int Stock)
        {
            DBPULPERIAEntities conexion = new DBPULPERIAEntities();
            ObjectParameter Resultado = new ObjectParameter("Resultado", typeof(int));

            // Ejecutar SP tal como el ejemplo
            conexion.pr_InsertarProducto(IdProveedor, Nombre, PrecioVenta, Stock, Resultado);

            if ((int)Resultado.Value > 0)
            {
                return Json(new { Estado = "Producto insertado correctamente" });
            }
            else
            {
                return Json(new { Estado = "Error al insertar el producto" });
            }
        }

        [HttpPost]
        public JsonResult EliminarProducto(int idProducto)
        {
            DBPULPERIAEntities conexion = new DBPULPERIAEntities();
            ObjectParameter Resultado = new ObjectParameter("Resultado", typeof(int));

            conexion.pr_EliminarProducto(idProducto, Resultado);

            if ((int)Resultado.Value == 1)
            {
                return Json(new { Estado = "Producto eliminado correctamente" });
            }
            else
            {
                return Json(new { Estado = "Error al eliminar el producto" });
            }
        }

        /* =========================================================
       LISTAR PROVEEDORES
       ========================================================= */

        [HttpGet]
        public JsonResult ConsultarProveedores()
        {
            DBPULPERIAEntities conexion = new DBPULPERIAEntities();

            var lista = conexion.pr_ConsultarProveedores()
                .Select(x => new
                {
                    IdProveedor = x.TPR_Id_Proveedor,
                    Nombre = x.TPR_Nombre,
                    Contacto = x.TPR_Contacto,
                    Telefono = x.TPR_Telefono
                }).ToList();

            return Json(new { data = lista }, JsonRequestBehavior.AllowGet);
        }


        /* =========================================================
           CREAR PROVEEDOR
           ========================================================= */
        [HttpPost]
        public JsonResult CrearProveedor(string Nombre, string Contacto, string Telefono)
        {
            DBPULPERIAEntities conexion = new DBPULPERIAEntities();
            ObjectParameter Resultado = new ObjectParameter("Resultado", typeof(int));

            // Ejecutar SP
            conexion.pr_InsertarProveedor(Nombre, Contacto, Telefono, Resultado);

            if ((int)Resultado.Value > 0)
            {
                return Json(new { Estado = "Proveedor insertado correctamente" });
            }
            else
            {
                return Json(new { Estado = "Error al insertar el proveedor" });
            }
        }

        /* =========================================================
           ELIMINAR PROVEEDOR
           ========================================================= */
        [HttpPost]
        public JsonResult EliminarProveedor(int idProveedor)
        {
            DBPULPERIAEntities conexion = new DBPULPERIAEntities();
            ObjectParameter Resultado = new ObjectParameter("Resultado", typeof(int));

            // Ejecutar SP
            conexion.pr_EliminarProveedor(idProveedor, Resultado);

            if ((int)Resultado.Value == 1)
            {
                return Json(new { Estado = "Proveedor eliminado correctamente" });
            }
            else
            {
                return Json(new { Estado = "Error al eliminar el proveedor" });
            }
        }


        public JsonResult CerrarSesion()
        {
            Session.Abandon();
            return Json(new { Estado = "OK" });
        }

    }

}