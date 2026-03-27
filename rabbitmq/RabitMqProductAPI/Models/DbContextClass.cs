using Microsoft.EntityFrameworkCore;


namespace RabitMqProductAPI.Models;
//using Microsoft.EntityFrameworkCore;
public class DbContextClass : DbContext
{
    protected readonly IConfiguration Configuration;
    public DbContextClass(IConfiguration configuration)
    {
        Configuration = configuration;
    }
    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(Configuration.GetConnectionString("DefaultConnection"));
    }
    public DbSet<Product> Products{ get; set; }
}
