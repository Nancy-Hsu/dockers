// Models/OrderProduct.cs
//Junction table for Many-to-Many relationship between Order and Product
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;
namespace ManyToManyCodeFirst.Models;


[PrimaryKey("OrderId", "ProductId")]
[Table("Order_Details")]
public class OrderProduct
{
    // Composite Primary Key
    [Key, Column(Order = 0)]
    [ForeignKey("Order")]
    public short OrderId { get; set; }
    [Key, Column(Order = 1)]
    [ForeignKey("Product")]
    public short ProductId { get; set; }
   
    //多對多行為屬性
    //訂購數量需1~100的範圍內
    [Range(1, 100, ErrorMessage = "訂購數量需1~100的範圍內")]
    public int Quantity { get; set; }
    //售價需1~100000元的範圍
    [Range(1, 100000, ErrorMessage = "售價需1~100000元的範圍")]
    public float UnitPrice { get; set; }
    //折扣需0~1的範圍
    [Range(0, 1, ErrorMessage = "折扣需0~1的範圍")]
    public float Discount { get; set; }


    //設定導覽屬性
    public Order? Order { get; set; }
    public Product? Product { get; set; }
}


