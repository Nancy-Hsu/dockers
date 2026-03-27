using System.ComponentModel.DataAnnotations;

namespace Sample2.Dtos;

public class ProductCreateDto
{
    [Required]
    //產品名稱需要8到40個字元,錯誤訊息:產品名稱長度必須介於8到40個字元之間
    [StringLength(40, MinimumLength = 8, ErrorMessage = "產品名稱長度必須介於8到40個字元之間")]
    public string ProductName { get; set; } = null!;

    public int? SupplierID { get; set; }

    public int? CategoryID { get; set; }

    //不可為空,顯示錯誤訊息為"身份證格式不可為空"
    [Required(ErrorMessage = "身份證格式不可為空")]
    //使用正則表達式驗證欄位,第一個字母必須是大寫字母,第二碼為1或2,再接8碼數字,顯示錯誤訊息為"身份證格式不正確"
    [RegularExpression("^[A-Z][12][0-9]{8}$", ErrorMessage = "身份證格式不正確")]
    //使用自訂的CheckSecurityIdAttribute驗證身份證字號
    [CheckSecurityId]
    public string? SecurityID { get; set; }

    //UnitPrice欄位必須大於1,小於100000,顯示錯誤訊息為"單價必須介於1到100000之間"
    [Range(1, 100000, ErrorMessage = "單價必須介於1到100000之間")]
    public decimal? UnitPrice { get; set; }

    //UnitsInStock欄位必須大於等於0,小於等於32767,顯示錯誤訊息為"庫存量必需大於等於0"
    [Range(0, 32767, ErrorMessage = "庫存量必需大於等於0")]
    public short? UnitsInStock { get; set; }
    //UnitsOnOrder欄位必須大於等於0,小於等於32767,顯示錯誤訊息為"訂購量必需大於等於0"
    [Range(0, 32767, ErrorMessage = "訂購量必需大於等於0")]
    public short? UnitsOnOrder { get; set; }
    //ReorderLevel欄位必須大於等於1,小於等於32767,顯示錯誤訊息為"補貨量必需大於等於1"
    [Range(1, 32767, ErrorMessage = "補貨量必需大於等於1")]
    public short? ReorderLevel { get; set; }

    public bool Discontinued { get; set; }
}