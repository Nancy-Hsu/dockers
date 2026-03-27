// Controllers/CustomerController.cs
//建立Customers Controller,生成CRUD方法
using Microsoft.AspNetCore.Mvc;
using ManyToManyCodeFirst.Models;
using Microsoft.EntityFrameworkCore;
namespace ManyToManyCodeFirst.Controllers;
[Route("api/[controller]")]
[ApiController]
public class CustomerController : ControllerBase
{
    private readonly OrderContext _context;
    public CustomerController(OrderContext context)
    {
        _context = context;
    }
    // GET: api/Customer
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Customer_GetDto>>> GetCustomers()
    {
        //LINQ to join Customer and CustomerGUID tables
        var customers = await (from c in _context.Customers
                              join cg in _context.CustomerGUIDs
                              on c.CustomerId equals cg.CustomerId
                              select new Customer_GetDto
                              {
                                  CustomerId = c.CustomerId,
                                  CustomerGuid = cg.CustomerGuid,
                                  CompanyName = c.CompanyName,
                                  LoginName = c.LoginName,
                                  SecurityID = c.SecurityID,
                                  Email = c.Email
                              }).ToListAsync();
        return customers;
    }
    // GET: api/Customer/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Customer_GetDto>> GetCustomer(short id)
    {
        //LINQ to join Customer and CustomerGUID tables
        var customer = await (from c in _context.Customers
                              join cg in _context.CustomerGUIDs
                              on c.CustomerId equals cg.CustomerId
                              where c.CustomerId == id
                              select new Customer_GetDto
                              {
                                  CustomerId = c.CustomerId,
                                  CustomerGuid = cg.CustomerGuid,
                                  CompanyName = c.CompanyName,
                                  LoginName = c.LoginName,
                                  SecurityID = c.SecurityID,
                                  Email = c.Email
                              }).FirstOrDefaultAsync();
       
        return customer;
    }
    // POST: api/Customer
    [HttpPost]
    public async Task<ActionResult<Customer>> PostCustomer(Customer_PostDto customer)
    {
        //Mapping DTO to Entity
        Customer newCustomer = new Customer
        {
            CompanyName = customer.CompanyName,
            LoginName = customer.LoginName,
            SecurityID = customer.SecurityID,
            Email = customer.Email
        };
        _context.Customers.Add(newCustomer);
       
        await _context.SaveChangesAsync();
        //新增CustomerGUID資料
        var customerGuid = new CustomerGUID
        {
            CustomerId = newCustomer.CustomerId
        };
        _context.CustomerGUIDs.Add(customerGuid);
        await _context.SaveChangesAsync();
       
        return CreatedAtAction("GetCustomer", new { id = newCustomer.CustomerId }, newCustomer);
    }
         
    // PUT: api/Customer/5
    [HttpPut("{id}")]
    public async Task<IActionResult> PutCustomer(Guid id, Customer_PutDto customer)
    {
         var cust = await _context.CustomerGUIDs
            .Where(c => c.CustomerGuid == id)
            .FirstOrDefaultAsync();


        if (cust == null || cust.CustomerId == 0)
        {
            return NotFound();
        }
       
         var customerEntity = await _context.Customers.FindAsync(cust.CustomerId);
        if (customerEntity == null)
        {
            return NotFound();
        }


        // Update the tracked entity directly
        customerEntity.CompanyName = customer.CompanyName;
        customerEntity.LoginName  = customer.LoginName;
        customerEntity.SecurityID = customer.SecurityID;
        customerEntity.Email      = customer.Email;


        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!CustomerExists(customerEntity.CustomerId))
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
    // DELETE: api/Customer/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteCustomer(Guid id)
    {
        var cust = await _context.CustomerGUIDs
            .Where(c => c.CustomerGuid == id)
            .FirstOrDefaultAsync();


        if (cust == null || cust.CustomerId == 0)
        {
            return NotFound();
        }
        var customer = await _context.Customers.FindAsync(cust.CustomerId);
        if (customer == null)
        {
            return NotFound();
        }
        _context.Customers.Remove(customer);
        await _context.SaveChangesAsync();
        return NoContent();
    }
    private bool CustomerExists(int id)
    {
        return _context.Customers.Any(e => e.CustomerId == id);
    }  
    //顯示所有CustomerGuids
    [HttpGet("CustomerGUIDs")]
    public async Task<ActionResult<IEnumerable<CustomerGUID>>> GetCustomerGUIDs()
    {
        return await _context.CustomerGUIDs.ToListAsync();
    }


}  
