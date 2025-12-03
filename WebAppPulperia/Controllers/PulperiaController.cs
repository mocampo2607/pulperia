using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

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


        public JsonResult CerrarSesion()
        {
            Session.Abandon();
            return Json(new { Estado = "OK" });
        }

    }

}