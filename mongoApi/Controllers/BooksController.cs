using BooksApi.Models;
using Microsoft.AspNetCore.Mvc;


namespace BooksApi.Controllers;
//using Microsoft.AspNetCore.Mvc;
[Route("api/[controller]")]
[ApiController]
public class BooksController : ControllerBase
{
    //using BooksApi.Models;
    private readonly BookService _bookService;
    public BooksController(BookService bookService)
    {
        _bookService = bookService;
    }
   
    [HttpGet]
    public ActionResult<List<Book>> Get() =>
        _bookService.Get();


    //API Route Constraints
    //https://learn.microsoft.com/zh-tw/aspnet/core/fundamentals/routing?view=aspnetcore-7.0#route-constraints
    [HttpGet("{id:guid}", Name = "GetBook")]
    public ActionResult<Book> Get([FromRoute]Guid id)
    {
        var book = _bookService.Get(id);
        if (book == null)
        {
            return NotFound();
        }
        return book;
    }


    [HttpPost]
    public ActionResult<Book> Create([FromBody]Book book)
    {
        _bookService.Create(book);
        return CreatedAtRoute("GetBook", new { id = book.Id }, book);
    }




    [HttpPut("{id:guid}")]
    public IActionResult Update([FromRoute]Guid id, [FromBody]Book bookIn)
    {
        var book = _bookService.Get(id);
        if (book == null)
        {
            return NotFound();
        }
        _bookService.Update(id, bookIn);


        return NoContent();
    }
    [HttpDelete("{id:guid}")]
    public IActionResult Delete([FromRoute]Guid id)
    {
        var book = _bookService.Get(id);


        if (book == null)
        {
            return NotFound();
        }
        _bookService.Remove(id);


        return NoContent();
    }
}
