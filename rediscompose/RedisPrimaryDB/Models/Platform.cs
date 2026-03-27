using System.ComponentModel.DataAnnotations;


namespace RedisPrimaryDB.Models;
public class Platform
{
    //using System.ComponentModel.DataAnnotations;
    [Required]
    public string Id { get; set; } = $"platform:{Guid.NewGuid().ToString()}";
   
    [Required]
    public string Name { get; set; } = String.Empty;
}
