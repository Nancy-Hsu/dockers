// Models/CheckOrderDate.cs
//繼承ValidationAttribute
using System.ComponentModel.DataAnnotations;
namespace ManyToManyCodeFirst.Models;
public class CheckOrderDateAttribute : ValidationAttribute
{
    protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
    {
        if (value is DateTime orderDate)
        {
            //訂購日期需一年內,且不能大於今天
            DateTime today = DateTime.Today;
            if (orderDate < today.AddYears(-1) || orderDate > today)
            {
                return new ValidationResult("訂購日期需一年內,且不能大於今天");
            }
           
        }
        return ValidationResult.Success;
    }
}
