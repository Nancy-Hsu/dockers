using Microsoft.EntityFrameworkCore;
using ShipperService.Data;


var builder = WebApplication.CreateBuilder(args);


// Add services to the container.
//4.DI注入NorthwindContext,使用DefaultConnection
builder.Services.AddDbContext<NorthwindContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));


// DI注入CORS策略
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
    //加入其他CORS策略,允許特定來源
     options.AddPolicy("AllowSpecificOrigin", policy =>
    {
        policy.WithOrigins("http://host.docker.internal:8082", "http://localhost:8082") //允許特定來源
              .AllowAnyMethod()
              .AllowAnyHeader();

});

});




builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


var app = builder.Build();


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
//使用CORS中間件,啟用AllowAllOrigins策略
//app.UseCors("AllowAll");
//使用特定CORS策略,允許特定來源
app.UseCors("AllowSpecificOrigin");


//關閉HTTPS重定向
//app.UseHttpsRedirection();


app.UseAuthorization();


app.MapControllers();


app.Run();
