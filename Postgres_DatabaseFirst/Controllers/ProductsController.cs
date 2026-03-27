using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Postgres_DatabaseFirst.Models;
namespace Postgres_DatabaseFirst.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly northwindContext _context;




        public ProductsController(northwindContext context)
        {
            _context = context;
        }




        // GET: /Products
        [HttpGet]
        public async Task<ActionResult<IEnumerable<product>>> GetProducts()
        {
            return await _context.products.ToListAsync();
        }




        // GET: /Products/5
        [HttpGet("{id}")]
        public async Task<ActionResult<product>> GetProduct(short id)
        {
            var product = await _context.products.FindAsync(id);




            if (product == null)
            {
                return NotFound();
            }




            return product;
        }




        // POST: /Products
        [HttpPost]
        public async Task<ActionResult<product>> CreateProduct(product product)
        {
            _context.products.Add(product);
            await _context.SaveChangesAsync();




            return CreatedAtAction(nameof(GetProduct), new { id = product.product_id }, product);
        }




        // PUT: /Products/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateProduct(int id, product product)
        {
            if (id != product.product_id)
            {
                return BadRequest();
            }




            _context.Entry(product).State = EntityState.Modified;




            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ProductExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }




            return NoContent();
        }




        // DELETE: /Products/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProduct(short  id)
        {
            var product = await _context.products.FindAsync(id);
            if (product == null)
            {
                return NotFound();
            }




            _context.products.Remove(product);
            await _context.SaveChangesAsync();




            return NoContent();
        }




        private bool ProductExists(int id)
        {
            return _context.products.Any(e => e.product_id == id);
        }
        //建立一個過濾價格高於指定值產品的方法
        [HttpGet("price/{minPrice}")]
        public async Task<ActionResult<IEnumerable<product>>> GetProductsByPrice(decimal minPrice)
        {
            var products = await _context.products
                .Where(p => p.unit_price > (float?)minPrice)
                .ToListAsync();




            if (products == null || products.Count == 0)
            {
                return NotFound();
            }




            return products;
        }
        //建立一個過濾庫存高於指定值產品的方法
        [HttpGet("stock/{minStock}")]
        public async Task<ActionResult<IEnumerable<product>>> GetProductsByStock(short minStock)
        {
            var products = await _context.products
                .Where(p => p.units_in_stock > minStock)
                .ToListAsync();




            if (products == null || products.Count == 0)
            {
                return NotFound();
            }




            return products;
        }
    }
}  
