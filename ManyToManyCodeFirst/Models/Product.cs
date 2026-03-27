// Models/Product.cs
using System.ComponentModel.DataAnnotations;


namespace ManyToManyCodeFirst.Models;
public class Product
{
    // Primary Key
    [Key]  
    public short ProductId { get; set; }
    //產品名稱不能空白
    [Required(ErrorMessage = "產品名稱不能空白")]
    //長度需3到50個字元
    [StringLength(50, MinimumLength = 3, ErrorMessage = "產品名稱長度需3到50個字元")]
    public string ProductName { get; set; }
    //單價不可空白
    [Required(ErrorMessage = "單價不可空白")]
    //單價需1~100000元的範圍
    [Range(1, 100000, ErrorMessage = "單價需1~100000元的範圍")]
    public float UnitPrice { get; set; }


   
    //設定多對多關聯屬性
    public ICollection<OrderProduct> OrderProducts { get; set; }
    //建構子,使用List集合初始化屬性
    public Product()
    {
        OrderProducts = new List<OrderProduct>();
    }  
}
