using Microsoft.EntityFrameworkCore;


namespace RedisDBCache.Models;
//using Microsoft.EntityFrameworkCore;
public class MyDbContext : DbContext
{
    public MyDbContext(DbContextOptions<MyDbContext> options):base(options)
    {}
    public DbSet<ArticleMatrix>? ArticleMatrices { get; set; }
}
