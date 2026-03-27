using System.Globalization;
using System.Xml.Linq;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Caching.Distributed;
using RedisDBCache.Models;
using System.Net;
using HtmlAgilityPack;
using System.Text;
using System.Text.Json;


namespace RedisDBCache.Controllers;
//using Microsoft.AspNetCore.Mvc;
[Route("api/[controller]")]
[ApiController]
public class AnalyticsController : ControllerBase
{
    //using System.Globalization;
    readonly CultureInfo culture = new("en-US");
    //using RedisDBCache.Models;
    private readonly MyDbContext _dbContext;
    private readonly IConfiguration _configuration;


    //using Microsoft.Extensions.Caching.Distributed;
    private readonly IDistributedCache _cache;  
    private static readonly object _lockObj = new();
    public AnalyticsController(MyDbContext context, IConfiguration configuration, IDistributedCache cache)
    {
        _dbContext = context;
        _configuration = configuration;
        _cache = cache;
    }
   
    [HttpPost]
    //POST api/Analytics/CreatePosts/{authorId}
    [Route("CreatePosts/{authorId}")]
    public async Task<bool> CreatePosts(string authorId)
    {
        try
        {
            //https://www.c-sharpcorner.com/members/sarath-lal7/rss
            //using System.Xml.Linq;
            XDocument doc = XDocument.Load("https://www.c-sharpcorner.com/members/" + authorId + "/rss");
            if (doc == null)
            {
                return false;
            }
            var entries = from item in doc.Root.Descendants().First(i => i.Name.LocalName == "channel").Elements().Where(i => i.Name.LocalName == "item")
            select new Feed
            {
                Content = item.Elements().First(i => i.Name.LocalName == "description").Value,
                Link = (item.Elements().First(i => i.Name.LocalName == "link").Value).StartsWith("/") ? "https://www.c-sharpcorner.com" + item.Elements().First(i => i.Name.LocalName == "link").Value : item.Elements().First(i => i.Name.LocalName == "link").Value,
                PubDate = Convert.ToDateTime(item.Elements().First(i => i.Name.LocalName == "pubDate").Value, culture),
                Title = item.Elements().First(i => i.Name.LocalName == "title").Value,
                FeedType = (item.Elements().First(i => i.Name.LocalName == "link").Value).ToLowerInvariant().Contains("blog") ? "Blog" : (item.Elements().First(i => i.Name.LocalName == "link").Value).ToLowerInvariant().Contains("news") ? "News" : "Article",
                Author = item.Elements().First(i => i.Name.LocalName == "author").Value
            };




            List<Feed> feeds = entries.OrderByDescending(o => o.PubDate).ToList();
            string urlAddress = string.Empty;
            List<ArticleMatrix> articleMatrices = new();
            _ = int.TryParse(_configuration["ParallelTasksCount"], out int parallelTasksCount);




            Parallel.ForEach(feeds, new ParallelOptions { MaxDegreeOfParallelism = parallelTasksCount }, feed =>
            {
                urlAddress = feed.Link;




                var httpClient = new HttpClient
                {
                    BaseAddress = new Uri(urlAddress)
                };
                var result = httpClient.GetAsync("").Result;




                string strData = "";
                //using System.Net;
                if (result.StatusCode == HttpStatusCode.OK)
                {
                    strData = result.Content.ReadAsStringAsync().Result;
                    //using HtmlAgilityPack;
                    HtmlDocument htmlDocument = new();
                    htmlDocument.LoadHtml(strData);




                    ArticleMatrix articleMatrix = new()
                    {
                        AuthorId = authorId,
                        Author = feed.Author,
                        Type = feed.FeedType,
                        Link = feed.Link,
                        Title = feed.Title,
                        PubDate = feed.PubDate
                    };




                    string category = "Videos";
                    if (htmlDocument.GetElementbyId("ImgCategory") != null)
                    {
                        category = htmlDocument.GetElementbyId("ImgCategory").GetAttributeValue("title", "");
                    }




                    articleMatrix.Category = category;




                    var view = htmlDocument.DocumentNode.SelectSingleNode("//span[@id='ViewCounts']");
                    if (view != null)
                    {
                        articleMatrix.Views = view.InnerText;




                        if (articleMatrix.Views.Contains('m'))
                        {
                            articleMatrix.ViewsCount = decimal.Parse(articleMatrix.Views[0..^1]) * 1000000;
                        }
                        else if (articleMatrix.Views.Contains('k'))
                        {
                            articleMatrix.ViewsCount = decimal.Parse(articleMatrix.Views[0..^1]) * 1000;
                        }
                        else
                        {
                            _ = decimal.TryParse(articleMatrix.Views, out decimal viewCount);
                            articleMatrix.ViewsCount = viewCount;
                        }
                    }
                    else
                    {
                        var newsView = htmlDocument.DocumentNode.SelectSingleNode("//span[@id='spanNewsViews']");
                        if (newsView != null)
                        {
                            articleMatrix.Views = newsView.InnerText;




                            if (articleMatrix.Views.Contains('m'))
                            {
                                articleMatrix.ViewsCount = decimal.Parse(articleMatrix.Views[0..^1]) * 1000000;
                            }
                            else if (articleMatrix.Views.Contains('k'))
                            {
                                articleMatrix.ViewsCount = decimal.Parse(articleMatrix.Views[0..^1]) * 1000;
                            }
                            else
                            {
                                _ = decimal.TryParse(articleMatrix.Views, out decimal viewCount);
                                articleMatrix.ViewsCount = viewCount;
                            }
                        }
                        else
                        {
                            articleMatrix.ViewsCount = 0;
                        }
                    }
                    var like = htmlDocument.DocumentNode.SelectSingleNode("//span[@id='LabelLikeCount']");
                    if (like != null)
                    {
                        _ = int.TryParse(like.InnerText, out int likes);
                        articleMatrix.Likes = likes;
                    }




                    lock (_lockObj)
                    {
                        articleMatrices.Add(articleMatrix);
                    }
                }
            });




            _dbContext.ArticleMatrices.RemoveRange(_dbContext.ArticleMatrices.Where(x => x.AuthorId == authorId));




            foreach (ArticleMatrix articleMatrix in articleMatrices)
            {
                if (articleMatrix.Category == "Videos")
                {
                    articleMatrix.Type = "Video";
                }
                articleMatrix.Category = articleMatrix.Category.Replace("&amp;", "&");
                await _dbContext.ArticleMatrices.AddAsync(articleMatrix);
            }




            await _dbContext.SaveChangesAsync();
            //Refresh Cache
            await _cache.RemoveAsync(authorId);
            return true;
        }
        catch
        {
            return false;
        }
    }


    [HttpGet]
    //POST api/Analytics/GetAll/{authorId}/{enableCache}
    [Route("GetAll/{authorId}/{enableCache}")]
    public async Task<List<ArticleMatrix>> GetAll(string authorId, bool enableCache)
    {
        if (!enableCache)
        {
            return _dbContext.ArticleMatrices.Where(x => x.AuthorId == authorId).OrderByDescending(x => x.PubDate).ToList();
        }
        string cacheKey = authorId;


        // Trying to get data from the Redis cache
        byte[] cachedData = await _cache.GetAsync(cacheKey);
        List<ArticleMatrix> articleMatrices = new();
        if (cachedData != null)
        {
            //如果資料存放在快取, encode快取資料並且deserialize反序列化.
            //using System.Text;
            var cachedDataString = Encoding.UTF8.GetString(cachedData);
            //using System.Text.Json;
            articleMatrices = JsonSerializer.Deserialize<List<ArticleMatrix>>(cachedDataString);
        }
        else
        {
            //如果資料不在快取, 改從資料庫提取資料
            articleMatrices = _dbContext.ArticleMatrices
                             .Where(x => x.AuthorId == authorId)
                             .OrderByDescending(x => x.PubDate)
                             .ToList();




            //序列化並且encode
            string cachedDataString = JsonSerializer.Serialize(articleMatrices);
            var dataToCache = Encoding.UTF8.GetBytes(cachedDataString);




            // 設定快取到期條件選項
            DistributedCacheEntryOptions options = new DistributedCacheEntryOptions()
                .SetAbsoluteExpiration(DateTime.Now.AddMinutes(30))
                .SetSlidingExpiration(TimeSpan.FromMinutes(5));


            //將資料放入快取
            await _cache.SetAsync(cacheKey, dataToCache, options);
        }
        return articleMatrices;
    }
}
