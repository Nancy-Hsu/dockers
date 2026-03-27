// Models/Customer_GetDto.cs
namespace ManyToManyCodeFirst.Models;
public class Customer_GetDto
{


    public int CustomerId { get; set; }
    public Guid CustomerGuid { get; set; }
    public string CompanyName { get; set; }
    public string LoginName { get; set; }
    public string SecurityID { get; set; }
    public string Email { get; set; }  
       
}
