using MauiShipper.Data;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;


using Microsoft.Maui.Controls;
namespace MauiShipper
{
    public class AddEditShipperPage : ContentPage
    {
        readonly Shipper existingShipper;
        readonly EntryCell companynameCell, phoneCell;
        readonly IList<Shipper> shippers;
        readonly ShipperManager manager;


        public AddEditShipperPage(ShipperManager manager, IList<Shipper> shippers, Shipper existingShipper = null)
        {
            this.manager = manager;
            this.shippers = shippers;
            this.existingShipper = existingShipper;


            var tableView = new TableView
            {
                Intent = TableIntent.Form,
                Root = new TableRoot(existingShipper != null ? "編輯貨運公司" : "新增貨運公司") {
                    new TableSection("Details") {
                        new TextCell {
                            Text = "貨運公司編號",
                            Detail = (existingShipper != null) ? existingShipper.ShipperId.ToString() : "會自動產生編號!"
                        },
                        (companynameCell = new EntryCell {
                            Label = "公司名稱",
                            Placeholder = "輸入公司名稱",
                            Text = (existingShipper != null) ? existingShipper.CompanyName : null,
                        }),
                        (phoneCell = new EntryCell {
                            Label = "電話號碼",
                            Placeholder = "輸入電話號碼",
                            Text = (existingShipper != null) ? existingShipper.Phone : null,
                        }),
                    },
                }
            };


            Button button = new Button()
            {
                BackgroundColor = existingShipper != null ? Color.FromRgb(0, 0, 255) : Color.FromRgb(0, 255, 0),
                TextColor = Color.FromRgb(0, 0, 0),
                Text = existingShipper != null ? "儲存" : "新增貨運公司",
            };
            button.Clicked += OnDismiss;


            Content = new StackLayout
            {
                Spacing = 0,
                Children = { tableView, button },
            };
        }


        async void OnDismiss(object sender, EventArgs e)
        {
            Button button = (Button)sender;
            button.IsEnabled = false;
            this.IsBusy = true;
            try
            {

                string companyName = companynameCell.Text;
                string phone = phoneCell.Text;


                if (string.IsNullOrWhiteSpace(companyName)
                    || string.IsNullOrWhiteSpace(phone))
                {
                    this.IsBusy = false;
                    await this.DisplayAlert("輸入資料不完整?",
                        "請重新輸入公司名稱及電話號碼",
                        "確定");
                }
                else
                {
                    if (existingShipper != null)
                    {
                        existingShipper.CompanyName = companyName;
                        existingShipper.Phone = phone;



                        var response = await manager.Update(existingShipper);
                        int pos = shippers.IndexOf(existingShipper);
                        shippers.RemoveAt(pos);
                        if (response.IsSuccessStatusCode)
                        {
                            shippers.Insert(pos, existingShipper);
                        }
                        else
                        {
                            await this.DisplayAlert("更新作業失敗!",
                        $"此筆{existingShipper.CompanyName}資料來源已被刪除!!請重新操作!", "確定");
                        }

                    }
                    else
                    {
                        Shipper shipper = await manager.Add(companyName, phone);
                        if (shipper != null)
                        {
                            shippers.Add(shipper);
                        }
                        else
                        {
                            await this.DisplayAlert("新增作業失敗!",
                        $"此筆{shipper.CompanyName}資料新增作業失敗!!請重新操作!", "確定");
                        }


                    }


                    await Navigation.PopModalAsync();
                }


            }
            finally
            {
                this.IsBusy = false;
                button.IsEnabled = true;
            }
        }
    }
}
