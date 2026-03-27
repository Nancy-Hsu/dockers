using System.Collections;
using System.Collections.Generic;
using System.Threading.Tasks;
using Sample2.Models;

namespace Sample2.Data;

public interface IProductRepository
{
    //GetAllAsync回傳ProductDetail的集合
    Task<IEnumerable<ProductDetail>> GetAllAsync();
    //Task<IEnumerable<Product>> GetAllAsync();
 
    //Task<Product?> GetByIdAsync(int id);
    //GetByIdAsync回傳ProductDetail
    Task<ProductDetail?> GetByIdAsync(int id);

    //Task<IEnumerable<Product>> GetByPriceRangeAsync(decimal minPrice, decimal maxPrice);
    //GetByPriceRangeAsync回傳ProductDetail的集合
    Task<IEnumerable<ProductDetail>> GetByPriceRangeAsync(decimal minPrice, decimal maxPrice);

    //1.2 建立方法GetProductOrdersAggregateAsync,回傳ProductOrdersAggregate的集合
    Task<IEnumerable<ProductOrdersAggregate>> GetProductOrdersAggregateAsync();
    //1.3 建立方法GetProductOrdersAggregateByIdAsync,回傳ProductOrdersAggregate,參數為int id
    Task<ProductOrdersAggregate?> GetProductOrdersAggregateByIdAsync(int id);

    //2.1以產品編號查詢產品訂單及明細,回傳非同步IQueryable
    Task<IQueryable> GetProductOrdersByProductIdAsync(int productId);

    //3.1查詢產品訂單及明細,回傳非同步IQueryable
    Task<IQueryable> GetAllProductOrdersAsync();

    //4.2以產品編號查詢產品訂單及明細列,回傳ProductOrderRow的集合
    Task<IEnumerable<ProductOrderRow>> GetProductOrderRowsByProductIdAsync(int productId);

    //5.1使用ADO.net以產品編號查詢產品訂單及明細列,回傳IEnumerable
    Task<IEnumerable> GetProductOrderRowsByProductIdAdoAsync(int productId);

    Task<Product> AddAsync(Product product);
    Task<bool> UpdateAsync(Product product);
    Task<bool> DeleteAsync(int id);
    Task<bool> ExistsAsync(int id);
    Task<object?> ReadForUpdateAsync(int id);
}

//建立record,取名ProductDetail,包含 ProductID,ProductName,Category,Supplier,QuantityPerUnit,UnitPrice
public record ProductDetail(int ProductID, string ProductName, string? Category, string? Supplier, string? QuantityPerUnit, decimal? UnitPrice);
/*public record ProductDetail
{
    public int ProductID { get; init; }
    public string ProductName { get; init; } = null!;
    public string? Category { get; init; }
    public string? Supplier { get; init; }
    public string? QuantityPerUnit { get; init; }
    public decimal? UnitPrice { get; init; }
}
*/
//1.1 建立record,取名ProductOrdersAggregate,包含 ProductID,ProductName,Category,Supplier,QuantityPerUnit,UnitPrice,TotalOrders,OrderCount,AverageOrderPrice,AverageOrderQuantity,MaxOrderQuantity,MinOrderQuantity,MaxOrderPrice,MinOrderPrice
public record ProductOrdersAggregate(int ProductID, string ProductName, string? Category, string? Supplier, string? QuantityPerUnit, decimal? UnitPrice,
    decimal TotalOrders, int OrderCount, decimal AverageOrderPrice, decimal AverageOrderQuantity,
    short MaxOrderQuantity, short MinOrderQuantity, decimal MaxOrderPrice, decimal MinOrderPrice);

//4.1 建立record,取名ProductOrderRow,包含 ProductID,ProductName,UnitPrice,Category,Supplier,OrderID,OrderDate,Quantity,SoldPrice
public record ProductOrderRow(
    int ProductID,
    string ProductName,
    decimal? UnitPrice,
    string? Category,
    string? Supplier,
    int OrderID,
    DateTime? OrderDate,
    short Quantity,
    decimal SoldPrice);
