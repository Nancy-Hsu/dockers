// Models/SeedData.cs
//1.生成初始值類別
namespace ManyToManyCodeFirst.Models;
public static class SeedData
{
    public static void Initialize(OrderContext context)
    {
        //2.確保資料庫已建立
        context.Database.EnsureCreated();


        //3.檢查是否已有初始資料
        if (!context.Customers.Any())
        {
            //4.新增三筆客戶資料
            var customers = new Customer[]
            {
                new Customer{CompanyName="Alpha Co.",LoginName="alpha",SecurityID="A123456788",Email="alpha@alphaco.com"},
                new Customer{CompanyName="Beta LLC",LoginName="beta",SecurityID="B123456789",Email="beta@betallc.com"},
                new Customer{CompanyName="Gamma Inc.",LoginName="gamma",SecurityID="C123456789",Email="gamma@gammainc.com"}
            };


            context.Customers.AddRange(customers);
            context.SaveChanges();
        }
        //5.檢查是否已有產品資料
        if (!context.Products.Any())
        {
            //6.新增三筆產品資料
            var products = new Product[]
            {
                new Product{ProductName="Laptop",UnitPrice=1200.00f},
                new Product{ProductName="Smartphone",UnitPrice=800.00f},
                new Product{ProductName="Tablet",UnitPrice=500.00f}
            };
            context.Products.AddRange(products);
            context.SaveChanges();
        }  
        //7.檢查是否已有訂單資料
        if (!context.Orders.Any())
        {
            //8.新增5筆訂單資料
            var orders = new Order[]
            {
                new Order{CustomerId=1,OrderDate=DateTime.Now},
                new Order{CustomerId=2,OrderDate=DateTime.Now},
                new Order{CustomerId=3,OrderDate=DateTime.Now},
                new Order{CustomerId=1,OrderDate=DateTime.Now},
                new Order{CustomerId=2,OrderDate=DateTime.Now}
            };
            context.Orders.AddRange(orders);
            context.SaveChanges();
        }
        //9.檢查是否已有訂單產品資料
        if (!context.OrderProducts.Any())
        {
            //10.新增7筆訂單產品資料
            var orderProducts = new OrderProduct[]
            {
                new OrderProduct{OrderId=1,ProductId=1,UnitPrice=1200.00f,Quantity=1},
                new OrderProduct{OrderId=1,ProductId=2,UnitPrice=800.00f,Quantity=1},
                new OrderProduct{OrderId=2,ProductId=2,UnitPrice=800.00f,Quantity=1},
                new OrderProduct{OrderId=2,ProductId=3,UnitPrice=500.00f,Quantity=1},
                new OrderProduct{OrderId=3,ProductId=1,UnitPrice=1200.00f,Quantity=1},
                new OrderProduct{OrderId=4,ProductId=3,UnitPrice=500.00f,Quantity=1},
                new OrderProduct{OrderId=5,ProductId=1,UnitPrice=1200.00f,Quantity=1}
            };
            context.OrderProducts.AddRange(orderProducts);
            context.SaveChanges();
        }

               //11.檢查是否已有CustomerGUID資料
        if (!context.CustomerGUIDs.Any())
        {
            //12.新增三筆CustomerGUID初始資料
            var customerGUIDs = new CustomerGUID[]
            {
                new CustomerGUID{CustomerId=1,CustomerGuid=Guid.NewGuid()},
                new CustomerGUID{CustomerId=2,CustomerGuid=Guid.NewGuid()},
                new CustomerGUID{CustomerId=3,CustomerGuid=Guid.NewGuid()}
            };
            context.CustomerGUIDs.AddRange(customerGUIDs);
            context.SaveChanges();
        }

       
    }
}
