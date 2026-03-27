using Microsoft.AspNetCore.Mvc;
using Sample2.Data;
using Sample2.Dtos;
using Sample2.Models;
using System.Linq;
using System.Text.RegularExpressions;

namespace Sample2.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ProductsController : ControllerBase
{
    private readonly IProductRepository _repository;

    public ProductsController(IProductRepository repository)
    {
        _repository = repository;
    }

    // helper: map entity -> read DTO (matches current ProductReadDto)
    private static ProductReadDto ToReadDto(ProductDetail p) => new ProductReadDto
    {
        ProductID = p.ProductID,
        //ProductReadDto的ProductNam最後兩碼使用Regular Expression遮照,使用**
        //ProductName = Regex.Replace(p.ProductName, ".{2}$", "**"),
        ProductName = p.ProductName,

        //SupplierName對應到Entity的Supplier欄位
        Supplier = p.Supplier,
        //CategoryName對應到Entity的Category欄位
        Category = p.Category,
        //SupplierID = p.SupplierID,
        //CategoryID = p.CategoryID,


        //以DTO的SecurityID欄位對應到Entity的QuantityPerUnit欄位
        //SecurityID = p.QuantityPerUnit,
        //使用正則表達式取代QuantityPerUnit欄位中第4 - 7個字元改成為 *
        SecurityID = Regex.Replace(p.QuantityPerUnit ?? string.Empty, "^(.{3})(.{4})(.*)$", "$1****$3"),
        UnitPrice = p.UnitPrice
    };

    // GET: api/Products
    [HttpGet]
    public async Task<ActionResult<IEnumerable<ProductReadDto>>> GetProducts()
    {
        var products = (await _repository.GetAllAsync()).Select(ToReadDto);
        return Ok(products);
    }

    // GET: api/Products/5
    [HttpGet("{id:int:min(1):max(1000)}")]
    public async Task<ActionResult<ProductReadDto>> GetProduct([FromRoute]int id)
    {
        var product = await _repository.GetByIdAsync(id);
        if (product == null) return NotFound();
        return Ok(ToReadDto(product));

    }

    // PUT: api/Products/5
    [HttpPut("{id:int:min(1):max(1000)}")]
    public async Task<IActionResult> PutProduct([FromRoute]int id, [FromBody] ProductUpdateDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var product = new Product
        {
            ProductID = id,
            ProductName = dto.ProductName,
            SupplierID = dto.SupplierID,
            CategoryID = dto.CategoryID,
            //以DTO的SecurityID欄位對應到Entity的QuantityPerUnit欄位 
            QuantityPerUnit = dto.SecurityID,
            UnitPrice = dto.UnitPrice,
            UnitsInStock = dto.UnitsInStock,
            UnitsOnOrder = dto.UnitsOnOrder,
            ReorderLevel = dto.ReorderLevel,
            Discontinued = dto.Discontinued
        };

        var updated = await _repository.UpdateAsync(product);
        if (!updated) return NotFound();

        return NoContent();
    }

    // POST: api/Products
    [HttpPost]
    public async Task<ActionResult<ProductReadDto>> PostProduct([FromBody] ProductCreateDto dto)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var product = new Product
        {
            ProductName = dto.ProductName,
            SupplierID = dto.SupplierID,
            CategoryID = dto.CategoryID,
            QuantityPerUnit = dto.SecurityID,
            //以DTO的SecurityID欄位對應到Entity的QuantityPerUnit欄位 
            UnitPrice = dto.UnitPrice,
            UnitsInStock = dto.UnitsInStock,
            UnitsOnOrder = dto.UnitsOnOrder,
            ReorderLevel = dto.ReorderLevel,
            Discontinued = dto.Discontinued
        };

        var created = await _repository.AddAsync(product);
        //var readDto = ToReadDto(created);
        //return CreatedAtAction(nameof(GetProduct), new { id = created.ProductID }, readDto);
        return CreatedAtAction(
            nameof(GetProduct),
            new { id = created.ProductID },
            ToReadDto(await _repository.GetByIdAsync(created.ProductID))
        );
    }

    // DELETE: api/Products/5
    [HttpDelete("{id:int:min(1):max(1000)}")]
    public async Task<IActionResult> DeleteProduct([FromRoute] int id)
    {
        var deleted = await _repository.DeleteAsync(id);
        if (!deleted) return NotFound();
        return NoContent();
    }

    // GET: api/Products/ByPrice?minPrice=10&maxPrice=50
    [HttpGet("ByPrice/{minPrice:int:min(1):max(100000)}/{maxPrice:int:min(1):max(100000)}")]
    public async Task<ActionResult> GetProductsByPrice([FromRoute]decimal minPrice,[FromRoute] decimal maxPrice)
    {
        //var products = (await _repository.GetByPriceRangeAsync(minPrice, maxPrice)).Select(ToReadDto);
        var products = (await _repository.GetByPriceRangeAsync(minPrice, maxPrice)).ToList();
        return Ok(products);
    }
    //1.6 使用範例: api/Products/Aggregates
    [HttpGet("Aggregates")]
    public async Task<ActionResult<ProductOrdersAggregate>> GetProductOrdersAggregates()
    {
        var aggregates = await _repository.GetProductOrdersAggregateAsync();
        return Ok(aggregates);
    }

    //1.7 使用範例: api/Products/Aggregates/5
    [HttpGet("Aggregates/{id:int:min(1):max(1000)}")]
    public async Task<ActionResult<ProductOrdersAggregate>> GetProductOrdersAggregateById([FromRoute] int id)
    {
        var aggregate = await _repository.GetProductOrdersAggregateByIdAsync(id);
        if (aggregate == null) return NotFound();
        return Ok(aggregate);
    }
    //2.3 使用範例: api/Products/ProductOrders/5
    [HttpGet("ProductOrders/{productId:int:min(1):max(1000)}")]
    public async Task<ActionResult> GetProductOrdersByProductId([FromRoute] int productId)
    {
        var result = await _repository.GetProductOrdersByProductIdAsync(productId);
        return Ok(result);
    }

    //3.3 使用範例: api/Products/ProductOrders
    [HttpGet("ProductOrders")]
    public async Task<ActionResult> GetAllProductOrders()
    {
        var result = await _repository.GetAllProductOrdersAsync();
        return Ok(result);
    }

    //4.4 使用範例: api/Products/ProductOrderRows/5
    [HttpGet("ProductOrderRows/{productId:int:min(1):max(1000)}")]
    public async Task<ActionResult<ProductOrderRow>> GetProductOrderRowsByProductId([FromRoute] int productId)
    {
        var result = await _repository.GetProductOrderRowsByProductIdAsync(productId);
        return Ok(result);
    }
    //5.3 使用範例: api/Products/ProductOrderRowsAdo/5
    [HttpGet("ProductOrderRowsAdo/{productId:int:min(1):max(1000)}")]
    public async Task<ActionResult> GetProductOrderRowsByProductIdAdo([FromRoute] int productId)
    {
        var result = await _repository.GetProductOrderRowsByProductIdAdoAsync(productId);
        return Ok(result);
    }
    // Call GetByIdForUpdateAsync Method
    [HttpGet("ForUpdate/{id:int:min(1):max(1000)}")]
    public async Task<ActionResult> GetProductOrderRowsForUpdate([FromRoute] int id)
    {
        var result = await _repository.ReadForUpdateAsync(id);
        if (result == null) return NotFound();
        return Ok(result);
    }


}
