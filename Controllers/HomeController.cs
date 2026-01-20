using GelocationPOC.ViewModels;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace GelocationPOC.Controllers
{
    public class HomeController : Controller
    {
        public ActionResult Index()
        {
            return View();
        }

        public ActionResult About()
        {
            ViewBag.Message = "Your application description page.";

            return View();
        }

        public ActionResult Contact()
        {
            ViewBag.Message = "Your contact page.";

            return View();
        }
        public ActionResult Location()
        {
            return PartialView("_Location", new LocationDataVM());
        }

        [HttpPost]
        public ActionResult Location(LocationDataVM data)
        {
            return PartialView("_Location",data);
        }
    }
}