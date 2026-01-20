using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace GelocationPOC.ViewModels
{
    public class LocationDataVM
    {
        public double? Longitude {  get; set; }
        public double? Latitude {  get; set; }
        public string Error { get; set; }
    }
}