using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;


namespace BooksApi.Models;
public class BookService
{
    //using MongoDB.Driver;
    private readonly IMongoCollection<Book> _books;
    public BookService(IBookstoreDatabaseSettings settings)
    {
        var client = new MongoClient(settings.ConnectionString);
        var database = client.GetDatabase(settings.DatabaseName);
        _books = database.GetCollection<Book>(settings.BooksCollectionName);
    }
 
    public List<Book> Get() =>
            _books.Find(book => true).ToList();


    public Book Get(Guid id) =>
        _books.Find<Book>(book => book.Id == id).FirstOrDefault();


    public Book Create(Book book)
    {   
        book.Id=Guid.NewGuid();
        _books.InsertOne(book);
        return book;
    }
    public void Update(Guid id, Book bookIn) =>
        _books.ReplaceOne(book => book.Id == id, bookIn);


    public void Remove(Book bookIn) =>
        _books.DeleteOne(book => book.Id == bookIn.Id);


    public void Remove(Guid id) =>
        _books.DeleteOne(book => book.Id == id);


}
