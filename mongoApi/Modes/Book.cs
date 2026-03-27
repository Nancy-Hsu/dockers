using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;


namespace BooksApi.Models;
public class Book
{
    //using MongoDB.Bson;
    //using MongoDB.Bson.Serialization.Attributes;
    [BsonId]
    [BsonRepresentation(BsonType.String)]
    public Guid Id { get; set; }


    [BsonElement("Name")]
    public string BookName { get; set; }


    public decimal Price { get; set; }


    public string Category { get; set; }


    public string Author { get; set; }
}
