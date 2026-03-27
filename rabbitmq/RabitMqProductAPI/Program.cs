using System.Text;
using RabbitMQ.Client;
using RabbitMQ.Client.Events;
//using RabbitMQ.Client;
var factory = new ConnectionFactory
{
    HostName = "host.docker.internal"
};
var connection = await factory.CreateConnectionAsync();
using (var channel = await connection.CreateChannelAsync())
{
     await channel.QueueDeclareAsync("product", exclusive: false);
     //Set Event object which listen message from chanel which is sent by producer
    //using RabbitMQ.Client.Events;
    var consumer =  new AsyncEventingBasicConsumer(channel);
    consumer.ReceivedAsync  += async (model, eventArgs) =>
    {
        var body = eventArgs.Body.ToArray();
        //using System.Text;
        var message = Encoding.UTF8.GetString(body);
        Console.WriteLine($"Product message received: {message}");
        await Task.Yield();
    };
    //read the message
    await channel.BasicConsumeAsync(queue: "product", autoAck: true, consumer: consumer);
    Console.ReadKey();
}
