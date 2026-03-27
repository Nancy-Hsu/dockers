// Models/Customer.cs
using System.ComponentModel.DataAnnotations;


namespace ManyToManyCodeFirst.Models;
public class Customer
{
    // Primary Key
    [Key]
    public int CustomerId { get; set; }
    //公司名稱不能空白
    [Required(ErrorMessage = "公司名稱不能空白")]
    //長度需3到50個字元
    [StringLength(50, MinimumLength = 3, ErrorMessage = "公司名稱長度需3到50個字元")]
    public string CompanyName { get; set; }
    //登入名稱不能空白
    [Required(ErrorMessage = "登入名稱不能空白")]
    //長度需8到20個字元
    [StringLength(20, MinimumLength = 8, ErrorMessage = "登入名稱長度需8到20個字元")]
    public string LoginName { get; set; }
    //身份證字號不能空白
    [Required(ErrorMessage = "身份證字號不能空白")]
    //長度需10個字元
    [StringLength(10, MinimumLength = 10, ErrorMessage = "身份證字號長度需10個字元")]
    //RegularExpression屬性用來驗證輸入格式
    [RegularExpression("^[A-Z][12][0-9]{8}$", ErrorMessage = "身份證字號格式不正確")]
    [CheckSecurityID]
    public string SecurityID { get; set; }
    //Email不能空白
    [Required(ErrorMessage = "Email不能空白")]
    //EmailAddress屬性用來驗證Email格式
    [EmailAddress(ErrorMessage = "Email格式不正確")]
    public string Email { get; set; }
   
    //設定1對多關聯屬性
    public ICollection<Order> Orders { get; set; }
    //建構子,使用List集合初始化屬性
    public Customer()
    {
        Orders = new List<Order>();
    }  
   
}
