using System.Collections;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Sample2.Models;

namespace Sample2.Data;

public class ProductRepository : IProductRepository
{
    private readonly NorthwindContext _context;
    //5.2 建構子,注入IConfiguration以取得連接字串
    private readonly string _con;
    public ProductRepository(NorthwindContext context, IConfiguration configuration)
    {
        _context = context;
        _con = configuration.GetConnectionString("DefaultConnection") ?? string.Empty;
    }
    //GetAllAsync方法,回傳ProductDetail的集合
    //使用include查詢產品結合Category與Supplier資料
    //列出產品編號,產品名稱,類別名稱,供應商名稱,QuantityPerUnit及單價
    public async Task<IEnumerable<ProductDetail>> GetAllAsync()
    {
        return await _context.Products
            .Include(p => p.Category)
            .Include(p => p.Supplier)
            .Select(p => new ProductDetail(
                p.ProductID,
                p.ProductName,
                p.Category != null ? p.Category.CategoryName : null,
                p.Supplier != null ? p.Supplier.CompanyName : null,
                p.QuantityPerUnit,
                p.UnitPrice))
            .ToListAsync();
    }
    /*public async Task<IEnumerable<Product>> GetAllAsync()
    {
        return await _context.Products.ToListAsync();
    }*/

    //GetByIdAsync方法,回傳ProductDetail
    public async Task<ProductDetail?> GetByIdAsync(int id)
    {
        return await _context.Products
            .Include(p => p.Category)
            .Include(p => p.Supplier)
            .Where(p => p.ProductID == id)
            .Select(p => new ProductDetail(
                p.ProductID,
                p.ProductName,
                p.Category != null ? p.Category.CategoryName : null,
                p.Supplier != null ? p.Supplier.CompanyName : null,
                p.QuantityPerUnit,
                p.UnitPrice))
            .FirstOrDefaultAsync();
    }
    /*public async Task<Product?> GetByIdAsync(int id)
    {
        return await _context.Products.FindAsync(id);
    }*/

    //GetByPriceRangeAsync方法,回傳ProductDetail的集合
    public async Task<IEnumerable<ProductDetail>> GetByPriceRangeAsync(decimal minPrice, decimal maxPrice)
    {
        return await _context.Products
            .Include(p => p.Category)
            .Include(p => p.Supplier)
            .Where(p => p.UnitPrice >= minPrice && p.UnitPrice <= maxPrice)
            .Select(p => new ProductDetail(
                p.ProductID,
                p.ProductName,
                p.Category != null ? p.Category.CategoryName : null,
                p.Supplier != null ? p.Supplier.CompanyName : null,
                p.QuantityPerUnit,
                p.UnitPrice))
            .ToListAsync();
    }
    /*public async Task<IEnumerable<Product>> GetByPriceRangeAsync(decimal minPrice, decimal maxPrice)
    {
        return await _context.Products
            .Where(p => p.UnitPrice >= minPrice && p.UnitPrice <= maxPrice)
            .ToListAsync();
    }*/

    //1.4.實作方法GetProductOrdersAggregateAsync,回傳ProductOrdersAggregate的集合
    public async Task<IEnumerable<ProductOrdersAggregate>> GetProductOrdersAggregateAsync()
    {
        return await _context.Products
            .Include(p => p.Category)
            .Include(p => p.Supplier)
            .Select(p => new ProductOrdersAggregate(
                p.ProductID,
                p.ProductName,
                p.Category != null ? p.Category.CategoryName : null,
                p.Supplier != null ? p.Supplier.CompanyName : null,
                p.QuantityPerUnit,
                p.UnitPrice,
                p.Order_Details.Sum(od => od.UnitPrice * od.Quantity),
                p.Order_Details.Count(),
                p.Order_Details.Any() ? p.Order_Details.Average(od => od.UnitPrice) : 0,
                p.Order_Details.Any() ? (decimal)p.Order_Details.Average(od => od.Quantity) : 0M,
                p.Order_Details.Any() ? p.Order_Details.Max(od => od.Quantity) : (short)0,
                p.Order_Details.Any() ? p.Order_Details.Min(od => od.Quantity) : (short)0,
                p.Order_Details.Any() ? p.Order_Details.Max(od => od.UnitPrice) : 0,
                p.Order_Details.Any() ? p.Order_Details.Min(od => od.UnitPrice) : 0
            ))
            .ToListAsync();
    }
    //1.5實作方法GetProductOrdersAggregateByIdAsync,回傳ProductOrdersAggregate,參數為int id
    public async Task<ProductOrdersAggregate?> GetProductOrdersAggregateByIdAsync(int id)
    {
        return await _context.Products
            .Include(p => p.Category)
            .Include(p => p.Supplier)
            .Where(p => p.ProductID == id)
            .Select(p => new ProductOrdersAggregate(
                p.ProductID,
                p.ProductName,
                p.Category != null ? p.Category.CategoryName : null,
                p.Supplier != null ? p.Supplier.CompanyName : null,
                p.QuantityPerUnit,
                p.UnitPrice,
                p.Order_Details.Sum(od => od.UnitPrice * od.Quantity),
                p.Order_Details.Count(),
                p.Order_Details.Any() ? p.Order_Details.Average(od => od.UnitPrice) : 0,
                p.Order_Details.Any() ? (decimal)p.Order_Details.Average(od => od.Quantity) : 0M,
                p.Order_Details.Any() ? p.Order_Details.Max(od => od.Quantity) : (short)0,
                p.Order_Details.Any() ? p.Order_Details.Min(od => od.Quantity) : (short)0,
                p.Order_Details.Any() ? p.Order_Details.Max(od => od.UnitPrice) : 0,
                p.Order_Details.Any() ? p.Order_Details.Min(od => od.UnitPrice) : 0
            ))
            .FirstOrDefaultAsync();
    }

    //2.2實作以產品編號查詢產品訂單及明細,回傳非同步IQueryable
    public async Task<IQueryable> GetProductOrdersByProductIdAsync(int productId)
    {
        var query = from p in _context.Products
                    join od in _context.Order_Details on p.ProductID equals od.ProductID
                    join o in _context.Orders on od.OrderID equals o.OrderID
                    where p.ProductID == productId
                    select new
                    {
                        p.ProductID,
                        p.ProductName,
                        o.OrderID,
                        o.OrderDate,
                        od.Quantity,
                        od.UnitPrice,
                        od.Discount
                    };
        return await Task.FromResult(query);
    }
    //3.2巢狀集合版,實作查詢產品訂單及明細,回傳非同步IQueryable
    public async Task<IQueryable> GetAllProductOrdersAsync()
    {
        var query = from p in _context.Products
                    join c in _context.Categories on p.CategoryID equals c.CategoryID 
                    join s in _context.Suppliers on p.SupplierID equals s.SupplierID
                    where p.ProductID != null
                    select new
                    {
                        p.ProductID,
                        p.ProductName,
                        Category = p.Category != null ? p.Category.CategoryName : null,
                        Supplier = p.Supplier != null ? p.Supplier.CompanyName : null,
                        p.UnitPrice,
                        Orders = p.Order_Details
                                .Join(_context.Orders,
                                  od => od.OrderID,
                                  o => o.OrderID,
                                  (od, o) => new
                                  {
                                      o.OrderID,
                                      o.OrderDate,
                                      od.Quantity,
                                      od.UnitPrice,
                                      od.Discount
                                  })
                            .ToList()

                    };
        return await Task.FromResult(query);
        /*var query = from p in _context.Products
                    select new
                    {
                        p.ProductID,
                        p.ProductName,
                        Orders = from od in _context.Order_Details
                                 join o in _context.Orders on od.OrderID equals o.OrderID
                                 where od.ProductID == p.ProductID
                                 select new
                                 {
                                     o.OrderID,
                                     o.OrderDate,
                                     od.Quantity,
                                     od.UnitPrice,
                                     od.Discount
                                 }
                    };
        return await Task.FromResult(query);*/
    }
    //4.3以產品編號查詢,Database.SqlQueryRaw執行SQL語法產品訂單及明細列,回傳ProductOrderRow的集合
    public async Task<IEnumerable<ProductOrderRow>> GetProductOrderRowsByProductIdAsync(int productId)
    {
        var sql = @"Select p.ProductID,p.ProductName,p.UnitPrice, c.CategoryName as Category,s.CompanyName as Supplier, o.OrderID,o.OrderDate, od.Quantity,od.UnitPrice as SoldPrice from dbo.Products p join dbo.Categories c on p.CategoryID=c.CategoryID join dbo.Suppliers s on p.SupplierID=s.SupplierID join dbo.[Order Details] od on p.ProductID=od.ProductID join dbo.Orders o on o.OrderID=od.OrderID where p.ProductID={0}";
        return await _context.Database.SqlQueryRaw<ProductOrderRow>(sql, productId).ToListAsync();
    }

    //5.3使用ADO.net以產品編號查詢產品訂單及明細列,回傳IEnumerable
    public async Task<IEnumerable> GetProductOrderRowsByProductIdAdoAsync(int productId)
    {
        //var results = new List<ProductOrderRow>();
        var result = new ArrayList();
        using (var connection = new SqlConnection(_con))
        {
            await connection.OpenAsync();
            var sql = @"Select p.ProductID,p.ProductName,p.UnitPrice, c.CategoryName as Category,s.CompanyName as Supplier, o.OrderID,o.OrderDate, od.Quantity,od.UnitPrice as SoldPrice from dbo.Products p join dbo.Categories c on p.CategoryID=c.CategoryID join dbo.Suppliers s on p.SupplierID=s.SupplierID join dbo.[Order Details] od on p.ProductID=od.ProductID join dbo.Orders o on o.OrderID=od.OrderID where p.ProductID=@ProductId";
            using (var command = new SqlCommand(sql, connection))
            {
                command.Parameters.AddWithValue("@ProductId", productId);
                using (var reader = await command.ExecuteReaderAsync())
                {
                    while (await reader.ReadAsync())
                    {
                        //使用匿名物件
                        var row = new
                        {
                            ProductID = reader.GetInt32(0),
                            ProductName = reader.GetString(1),
                            UnitPrice = reader.GetDecimal(2),
                            Category = reader.IsDBNull(3) ? null : reader.GetString(3),
                            Supplier = reader.IsDBNull(4) ? null : reader.GetString(4),
                            OrderID = reader.GetInt32(5),
                            OrderDate = reader.GetDateTime(6),
                            Quantity = reader.GetInt16(7),
                            SoldPrice = reader.GetDecimal(8)
                        };
                        result.Add(row);
                    }
                }

            }
        }
        return result;
    }


    public async Task<Product> AddAsync(Product product)
    {
        _context.Products.Add(product);
        await _context.SaveChangesAsync();
        return product;
    }

    public async Task<bool> UpdateAsync(Product product)
    {
        if (!await ExistsAsync(product.ProductID))
            return false;

        _context.Entry(product).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entity = await _context.Products.FindAsync(id);
        if (entity == null) return false;
        _context.Products.Remove(entity);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> ExistsAsync(int id)
    {
        return await _context.Products.AnyAsync(e => e.ProductID == id);
    }
        public async Task<object?> ReadForUpdateAsync(int id)
    {
        var result = await _context.Products
            .Where(p => p.ProductID == id)
            .Select(p => new
            {
                p.ProductID,
                p.ProductName,
                p.CategoryID,
                p.SupplierID,
                SecurityID = p.QuantityPerUnit,
                p.UnitPrice,
                p.UnitsInStock,
                UnitsOnOrder = p.UnitsOnOrder,
                p.ReorderLevel
            })
            .FirstOrDefaultAsync();


        return result;
    }

}