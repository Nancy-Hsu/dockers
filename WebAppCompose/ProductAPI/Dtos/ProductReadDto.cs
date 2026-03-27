using System.ComponentModel.DataAnnotations.Schema;

namespace Sample2.Dtos;

public class ProductReadDto
{

    public int ProductID { get; set; }
    
    public string ProductName { get; set; } = null!;

    //ProductDetail供應商名稱
    public string? Supplier { get; set; }
    //public int? SupplierID { get; set; }

    //ProductDetail類別名稱
    public string? Category { get; set; }
    //public int? CategoryID { get; set; }

    public string? SecurityID { get; set; }

    [Column(TypeName = "money")]
    public decimal? UnitPrice { get; set; }

}