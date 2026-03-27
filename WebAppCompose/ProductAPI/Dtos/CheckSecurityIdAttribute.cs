using System.ComponentModel.DataAnnotations;

namespace Sample2.Dtos
{
    //繼承ValidationAttribute
    public class CheckSecurityIdAttribute: ValidationAttribute
    {
        //建立建構子,並設定預設錯誤訊息:"這不是合法的身份證字號"

        public CheckSecurityIdAttribute()
        {
            ErrorMessage = "這不是合法的身份證字號";
        }
        //覆寫IsValid方法
        protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
        {
            if (value == null)
            {
                return new ValidationResult("身份證格式不可為空");
            }
            var securityID = value.ToString();
            //使用正則表達式驗證SecurityID欄位,第一個字母必須是大寫字母,第二碼為1或2,再接8碼數字
            var regex = new System.Text.RegularExpressions.Regex("^[A-Z][1-2][0-9]{8}$");
            if (!regex.IsMatch(securityID!))
            {
                return new ValidationResult(ErrorMessage);
            }
            //呼叫自訂的台灣身份證字號驗證邏輯
            if (!IsValidTaiwanID(securityID!))
            {
                return new ValidationResult(ErrorMessage);
            }
            return ValidationResult.Success;
        }


        //自訂台灣身份證字號驗證邏輯方法           
        private bool IsValidTaiwanID(string id)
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

}
