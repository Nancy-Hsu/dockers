// Models/Order.cs
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;


namespace ManyToManyCodeFirst.Models;
public class Order
{
    // Primary Key
     [Key]
    public short OrderId { get; set; }
    //訂單日期不能空白
    [Required(ErrorMessage = "訂單日期不能空白")]
    [CheckOrderDate]
    public DateTime OrderDate { get; set; }
    //運費需1~1000元的範圍
    [Range(1, 1000, ErrorMessage = "運費需1~1000元的範圍")]
    public float? Freight { get; set; }


    //設定外來鍵屬性
    [ForeignKey("Customer")]
    public int CustomerId { get; set; }
    //設定導覽屬性
    public Customer Customer { get; set; }


    //設定多對多關聯屬性
    public ICollection<OrderProduct> OrderProducts { get; set; }    
    //建構子,使用List集合初始化屬性
    public Order()
    {
        OrderProducts = new List<OrderProduct>();
    }
}
