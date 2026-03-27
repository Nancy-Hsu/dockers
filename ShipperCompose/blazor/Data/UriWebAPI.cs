namespace Blazor.Data;
public class UriWebAPI
{
    private readonly string _uriServer = "http://host.docker.internal:8080";
    public string UriServer => _uriServer;
}
