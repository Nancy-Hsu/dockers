// Program.cs
using ManyToManyCodeFirst.Models;
using Microsoft.EntityFrameworkCore;


var builder = WebApplication.CreateBuilder(args);


// Add services to the container.
//取出連接字串從appsettings.json讀取
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
//註冊DbContext並指定使用MySQL資料庫
builder.Services.AddDbContext<OrderContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString)));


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


//自動建立資料庫及種子資料
using (var scope = app.Services.CreateScope())
{
    var services = scope.ServiceProvider;
    var context = services.GetRequiredService<OrderContext>();
    context.Database.EnsureCreated();
    SeedData.Initialize(context);
}


app.UseHttpsRedirection();


app.UseAuthorization();


app.MapControllers();


app.Run();


