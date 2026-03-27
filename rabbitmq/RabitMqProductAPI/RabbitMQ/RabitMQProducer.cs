using System.Text;
using Newtonsoft.Json;
using RabbitMQ.Client;




namespace RabitMqProductAPI.RabbitMQ;
public class RabitMQProducer : IRabitMQProducer
{
    public async void SendProductMessage<T>(T message)
    {
        //using RabbitMQ.Client;
        var factory = new ConnectionFactory
        {
            HostName = "host.docker.internal"
        };
        var connection = await factory.CreateConnectionAsync();
        using (var channel = await connection.CreateChannelAsync())
        {
            //declare the queue after mentioning name and a few property related to that
            await channel.QueueDeclareAsync("product", exclusive: false);
            //Serialize the message
            //using Newtonsoft.Json;
            var json = JsonConvert.SerializeObject(message);
            //using System.Text;
            var body = Encoding.UTF8.GetBytes(json);
            //put the data on to the product queue
           await channel.BasicPublishAsync(exchange: "", routingKey: "product", body: body);
        }
    }
}
