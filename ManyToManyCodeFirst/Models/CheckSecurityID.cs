// Models/CheckSecurityID.cs
//建立CheckSecurityIDAttribute Class繼承ValidationAttribute
using System.ComponentModel.DataAnnotations;
namespace ManyToManyCodeFirst.Models;
public class CheckSecurityIDAttribute : ValidationAttribute
{
    //建構子自訂錯誤訊息
    public CheckSecurityIDAttribute()
    {
        ErrorMessage = "身份證字號格式不正確";
    }
    //覆寫IsValid方法來實作自訂驗證邏輯
    protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
    {
        string? securityID = value as string;
        if (securityID != null)
        {
            if (ValidateTaiwanID(securityID))
            {
                return ValidationResult.Success;
            }
        }
        return new ValidationResult(ErrorMessage);
    }
    //自訂台灣身份證字號驗證邏輯方法          
    private bool ValidateTaiwanID(string id)
    {
        // 台灣身份證字號驗證邏輯
        // 第一個字母轉換成數字
        string letters = "ABCDEFGHJKLMNPQRSTUVXYWZIO";
        int firstCharValue = letters.IndexOf(id[0]) + 10;
        int sum = (firstCharValue / 10) + (firstCharValue % 10 * 9);
        // 計算後續數字的加權和
        for (int i = 1; i < 9; i++)
        {
            sum += (id[i] - '0') * (9 - i);
        }
        // 計算檢查碼
        int checkDigit = (10 - (sum % 10)) % 10;
        return checkDigit == (id[9] - '0');
    }


}
