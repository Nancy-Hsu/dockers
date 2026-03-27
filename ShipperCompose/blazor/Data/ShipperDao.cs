using System.Net;
using System.Text;
using System.Text.Json;




namespace Blazor.Data;
public class ShipperDao
{
    private string urlServer = "";




    public ShipperDao()
    {
        UriWebAPI oUriWebAPI = new UriWebAPI();
        urlServer = oUriWebAPI.UriServer;
    }




    #region 查詢作業
    public async Task<List<ShipperVM>> GetShippersAsync()
    {
        List<ShipperVM> oShippers = new List<ShipperVM>();
        try
        {
            HttpClient client = new HttpClient();
            string sUrl = urlServer + "/api/shipper";




            HttpResponseMessage response = await client.GetAsync(sUrl);
            string jData = await response.Content.ReadAsStringAsync();
            //using System.Text.Json;
            oShippers = JsonSerializer.Deserialize<List<ShipperVM>>(jData);
        }
        catch (Exception ex)
        {
            throw new Exception(ex.Message);
        }
        return oShippers;
    }




    public async Task<ShipperVM> GetShipperAsync(int ShipperID)
    {
        ShipperVM oShipper = new ShipperVM();
        try
        {
            HttpClient client = new HttpClient();
            string sUrl = urlServer + "/api/shipper/" + ShipperID.ToString(); ;




            HttpResponseMessage response = await client.GetAsync(sUrl);
            string jData = await response.Content.ReadAsStringAsync();
            oShipper = JsonSerializer.Deserialize<ShipperVM>(jData);




        }
        catch (Exception ex)
        {
            throw new Exception(ex.Message);
        }
        return oShipper;
    }
    #endregion




    #region 異動作業
    public async Task<string> InsertItemAsync(ShipperVM iShipper)
    {
        string rc = "";
        try
        {
            string sUrl = urlServer + "/api/shipper";
            string jsonData = JsonSerializer.Serialize<ShipperVM>(iShipper);




            HttpClient http = new HttpClient();
            //using System.Text;
            HttpContent content = new StringContent(jsonData, Encoding.UTF8, "application/json");
            HttpResponseMessage response = await http.PostAsync(sUrl, content);
            if (response.IsSuccessStatusCode)
            {
                rc=$"ShipperID:{iShipper.shipperId},新增作業成功";
            }
        }
        catch (Exception ex)
        {
            throw new Exception(ex.Message);
        }
        return rc;
    }




    public async Task<string> UpdateItemAsync(ShipperVM iShipper)
    {
        string rc = "";
        try
        {
            string sUrl = urlServer + "/api/shipper/" + iShipper.shipperId.ToString(); ;
            string jsonData = JsonSerializer.Serialize<ShipperVM>(iShipper);




            HttpClient http = new HttpClient();
            HttpContent content = new StringContent(jsonData, Encoding.UTF8, "application/json");
            HttpResponseMessage response = await http.PutAsync(sUrl, content);
            if (response.IsSuccessStatusCode)
            {
               rc=$"ShipperID:{iShipper.shipperId},修改作業成功";
            }




        }
        catch (Exception ex)
        {
            throw new Exception(ex.Message);
        }
        return rc;
    }




    public async Task<String> DelItemAsync(int ShipperID)
    {
        string rc = "";
        try
        {
            HttpClient client = new HttpClient();
            string sUrl = urlServer + "/api/shipper/" + ShipperID.ToString(); ;




            HttpResponseMessage response = await client.DeleteAsync(sUrl);
            if(response.StatusCode!=HttpStatusCode.OK)
            {
                rc=$"ShipperID:{ShipperID},刪除作業成功";
            }
        }
        catch (Exception ex)
        {
            throw new Exception(ex.Message);
        }
        return rc;
    }
    #endregion
}
