//Customer唯一識別碼類別
using System.ComponentModel.DataAnnotations;


namespace ManyToManyCodeFirst.Models;
public class CustomerGUID


{
    [Key]
    public int CustomerId { get; set; }
    //Customer唯一識別碼,自動產生GUID  
    public Guid CustomerGuid { get; set; } = Guid.NewGuid();
}
