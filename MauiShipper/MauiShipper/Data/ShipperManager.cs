using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;


namespace MauiShipper.Data
{
    //需透過Manage NutGet Packages for Solution...
    //Browse and Install
    //1.Newtonsoft.Json
    //2.System.Net.Http


    public class ShipperManager
    {
        //可使用Android模擬器的本機Localhost是http://10.0.2.2
        const string Url = "http://10.0.2.2:8080/api/shipper";
        //Windows使用的本機Localhost是http://127.0.0.1
        //const string Url = "http://127.0.0.1:8080/api/shipper";
        //或使用實體手機測試,使用IP(使用IpConfig取得)
        //const string Url = "http://10.0.1.200/api/shippers";
        //using System.Threading.Tasks;
        //using System.Net.Http;
        private async Task<HttpClient> GetClient()
        {
            HttpClient client = new HttpClient();
            client.DefaultRequestHeaders.Add("Accept", "application/json");
            return client;
        }


        public async Task<IEnumerable<Shipper>> GetAll()
        {


            // TODO: use GET to retrieve shippers
            HttpClient client = await GetClient();
            //Get查詢作業
            string result = await client.GetStringAsync(Url);
            //using Newtonsoft.Json;
            return JsonConvert.DeserializeObject<IEnumerable<Shipper>>(result);
        }
        public async Task<Shipper> GetShipperByID(int shipperid)
        {
            // TODO: use DELETE to delete a book
            HttpClient client = await GetClient();
            //查詢作業
            string result = await client.GetStringAsync(Url + "/" + shipperid);
            return JsonConvert.DeserializeObject<Shipper>(result);
        }
        public async Task<Shipper> Add(string companyName, string phone)
        {


            Shipper shipper = new Shipper()
            {
                ShipperId = 0,
                CompanyName = companyName,
                Phone = phone,


            };


            HttpClient client = await GetClient();
            //Post新增作業
            var response = await client.PostAsync(Url,
                new StringContent(
                    JsonConvert.SerializeObject(shipper),
                    Encoding.UTF8, "application/json"));
            Shipper newData = null;
            if (response.IsSuccessStatusCode)
            {
                newData = JsonConvert.DeserializeObject<Shipper>(
                await response.Content.ReadAsStringAsync());
            }
            return newData;


        }


        public async Task<HttpResponseMessage> Update(Shipper shipper)
        {
            // TODO: use PUT to update shipper
            HttpClient client = await GetClient();
            //Put修改作業


            var response = await client.PutAsync(Url + "/" + shipper.ShipperId,
                new StringContent(
                    JsonConvert.SerializeObject(shipper),
                    Encoding.UTF8, "application/json"));


            return response;




        }


        public async Task<HttpResponseMessage> Delete(int shipperid)
        {
            // TODO: use DELETE to delete a book
            HttpClient client = await GetClient();
            //Delete刪除作業
            var response = await client.DeleteAsync(Url + "/" + shipperid);
            return response;
        }
    }
}
