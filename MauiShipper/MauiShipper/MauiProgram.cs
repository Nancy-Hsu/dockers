using MauiShipper.Data;
using System.Collections.ObjectModel;


namespace MauiShipper;


public partial class MainPage : ContentPage
{
    //using MauiShipper.Data;
    //using System.Collections.ObjectModel;
    readonly IList<Shipper> shippers = new ObservableCollection<Shipper>();
    readonly ShipperManager manager = new ShipperManager();


    public MainPage()
    {
        BindingContext = shippers;
        InitializeComponent();
    }
    async void OnRefresh(object sender, EventArgs e)
    {
        // Turn on network indicator
        this.IsBusy = true;


        try
        {
            shippers.Clear();
            var ShipperCollection = await manager.GetAll();


            foreach (Shipper shipper in ShipperCollection)
            {
                if (shippers.All(b => b.ShipperId != shipper.ShipperId))
                    shippers.Add(shipper);
            }
        }
        finally
        {
            //ActivityIndicator IsRunning
            this.IsBusy = false;
            //Listview PullToRefresh
            var listview = sender as ListView;
            if (listview != null)
            {
                listview.IsRefreshing = false;
            }


        }
    }
    async void OnAddNewShipper(object sender, EventArgs e)
    {
        await Navigation.PushModalAsync(
            new AddEditShipperPage(manager, shippers));
    }


    async void OnEditShipper(object sender, ItemTappedEventArgs e)
    {
        await Navigation.PushModalAsync(
            new AddEditShipperPage(manager, shippers, (Shipper)e.Item));
    }


    async void OnDeleteShipper(object sender, EventArgs e)
    {
        MenuItem item = (MenuItem)sender;
        Shipper shipper = item.CommandParameter as Shipper;
        if (shipper != null)
        {
            if (await this.DisplayAlert("Delete Shipper?",
                "Are you sure you want to delete the shipper '"
                    + shipper.CompanyName + "'?", "Yes", "Cancel") == true)
            {
                this.IsBusy = true;
                try
                {
                    var response = await manager.Delete(shipper.ShipperId);
                    if (response.IsSuccessStatusCode)
                    {
                        shippers.Remove(shipper);
                    }
                    else
                    {
                        await this.DisplayAlert("刪除作業失敗!",
                        $"此筆{shipper.CompanyName}資料因違反關聯性無法刪除!!請重新操作", "確定");
                    }

                }
                finally
                {
                    this.IsBusy = false;
                }


            }
        }
    }
}
}
