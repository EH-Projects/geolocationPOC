using Microsoft.Owin;
using Owin;

[assembly: OwinStartupAttribute(typeof(GelocationPOC.Startup))]
namespace GelocationPOC
{
    public partial class Startup
    {
        public void Configuration(IAppBuilder app)
        {
            ConfigureAuth(app);
        }
    }
}
