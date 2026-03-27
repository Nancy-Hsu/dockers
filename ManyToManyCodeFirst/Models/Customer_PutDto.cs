// Models/Customer_PutDto.cs
//建立Customers PUT Dto類別
using System.ComponentModel.DataAnnotations;
using System.Runtime.InteropServices;
namespace ManyToManyCodeFirst.Models;
public class Customer_PutDto
{
    //不能空值
    [Required(ErrorMessage = "{0}不可空白")]
    public Guid CustomerGuid { get; set; }


    //不能空值
    [Required(ErrorMessage = "{0}不可空白")]
    //長度需3到50個字元
    [StringLength(50, MinimumLength = 3)]
    public string CompanyName { get; set; }
   
    //不能空值
    [Required(ErrorMessage = "{0}不可空白")]
    //長度需8到20個字元
    [StringLength(20, MinimumLength = 8)]
    public string LoginName { get; set; }
   
    //不能空值
    [Required(ErrorMessage = "身份證不可空白")]
    //長度需10字元
    [StringLength(10, MinimumLength = 10),
     RegularExpression(@"^[A-Za-z][12]\d{8}$", ErrorMessage = "身份證格式不正確")]
     [CheckSecurityID]
    public string SecurityID { get; set; }
   
     //不能空值
    [Required(ErrorMessage = "{0}不可空白")]
    [EmailAddress]
    public string Email { get; set; }
}
