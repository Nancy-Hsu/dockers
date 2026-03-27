using Ocelot.DependencyInjection;
using Ocelot.Middleware;


var builder = WebApplication.CreateBuilder(args);
//DI 注入 ocelot.json 配置文件
builder.Configuration.AddJsonFile("ocelot.json", optional: false, reloadOnChange: true);
builder.Services.AddOcelot();


builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();


var app = builder.Build();


if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}




// 允許的前端來源
string[] allowedOrigins = ["http://localhost:8081", "http://localhost:8082", "http://localhost:8083"];


// CORS 中介軟體：使用 OnStarting 確保標頭在 Ocelot 代理後仍然存在
app.Use(async (context, next) =>
{
    var origin = context.Request.Headers.Origin.ToString();
    if (!string.IsNullOrEmpty(origin) && allowedOrigins.Contains(origin))
    {
        context.Response.OnStarting(() =>
        {
            context.Response.Headers["Access-Control-Allow-Origin"] = origin;
            context.Response.Headers["Access-Control-Allow-Headers"] = "Content-Type,Authorization,x-security-id";
            context.Response.Headers["Access-Control-Allow-Methods"] = "GET,POST,PUT,DELETE,OPTIONS";
            return Task.CompletedTask;
        });
    }


    // 處理 CORS 預檢請求
    if (HttpMethods.IsOptions(context.Request.Method))
    {
        context.Response.StatusCode = 204;
        return;
    }


    // 在 Ocelot 處理前，自動補上 X-Forwarded-For（用於 Rate Limiting 識別客戶端）
    if (!context.Request.Headers.ContainsKey("X-Forwarded-For"))
    {
        var ip = context.Connection.RemoteIpAddress?.ToString() ?? "unknown";
        context.Request.Headers["X-Forwarded-For"] = ip;
    }


    await next();
});
// 啟用 OCELot 中介軟體
app.UseOcelot().Wait();


//app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();


app.Run();
