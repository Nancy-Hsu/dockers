// Models/OrderContext.cs
//生成DbContext及DBSet
using Microsoft.EntityFrameworkCore;
using ManyToManyCodeFirst.Models;
namespace ManyToManyCodeFirst.Models;
public class OrderContext : DbContext
{
    public OrderContext(DbContextOptions<OrderContext> options) : base(options)
    {
    }
    public DbSet<Customer> Customers { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<Product> Products { get; set; }
    public DbSet<OrderProduct> OrderProducts { get; set; }

        //新增CustomerGUID的DbSet
    public DbSet<CustomerGUID> CustomerGUIDs { get; set; }
    
}
