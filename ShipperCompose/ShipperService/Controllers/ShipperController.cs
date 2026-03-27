using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ShipperService.Data;
using ShipperService.Models;


namespace ShipperService.Controllers;


[ApiController]
[Route("api/[controller]")]
public class ShipperController : ControllerBase
{
    private readonly NorthwindContext _context;
    private readonly ILogger<ShipperController> _logger;


    public ShipperController(NorthwindContext context, ILogger<ShipperController> logger)
    {
        _context = context;
        _logger = logger;
    }


    // GET: api/Shipper
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Shipper>>> GetAll()
    {
        return await _context.Shippers.ToListAsync();
    }


    // GET: api/Shipper/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Shipper>> GetById(int id)
    {
        var shipper = await _context.Shippers.FindAsync(id);
        if (shipper == null)
        {
            return NotFound(new { message = $"Shipper ID {id} 不存在" });
        }
        return shipper;
    }


    // POST: api/Shipper
    [HttpPost]
    public async Task<ActionResult<Shipper>> Create(Shipper shipper)
    {
        _context.Shippers.Add(shipper);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = shipper.ShipperId }, shipper);
    }


    // PUT: api/Shipper/5
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, Shipper shipper)
    {
        if (id != shipper.ShipperId)
        {
            return BadRequest(new { message = "ID 不符合" });
        }


        //_context.Entry(shipper).State = EntityState.Modified;
        _context.Shippers.Update(shipper);
        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!_context.Shippers.Any(e => e.ShipperId == id))
            {
                return NotFound(new { message = $"Shipper ID {id} 不存在" });
            }
            throw;
        }


        return NoContent();
    }


    // DELETE: api/Shipper/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var shipper = await _context.Shippers.FindAsync(id);
        if (shipper == null)
        {
            return NotFound(new { message = $"Shipper ID {id} 不存在" });
        }


        _context.Shippers.Remove(shipper);
        await _context.SaveChangesAsync();


        return NoContent();
    }
}
