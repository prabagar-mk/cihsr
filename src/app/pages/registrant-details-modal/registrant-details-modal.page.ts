// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-registrant-details-modal',
//   templateUrl: './registrant-details-modal.page.html',
//   styleUrls: ['./registrant-details-modal.page.scss'],
//   standalone: false
// })
// export class RegistrantDetailsModalPage implements OnInit {

//   constructor() { }

//   ngOnInit() {
//   }

// }

import { Component, OnInit, Input } from '@angular/core';
import { ModalController, LoadingController } from '@ionic/angular';
import { DatabaseServicesService } from '../../services/database-services.service';
import { Dialog } from '@capacitor/dialog';

@Component({
  selector: 'app-registrant-details-modal',
  templateUrl: './registrant-details-modal.page.html',
  styleUrls: ['./registrant-details-modal.page.scss'],
  standalone: false,
})
export class RegistrantDetailsModalPage implements OnInit {
  @Input() data!: any; // Receive data from the parent component

  constructor(
    private modalController: ModalController,
    private dataService: DatabaseServicesService,
    private loadingCtrl: LoadingController,
    ) {}

  async ngOnInit() {
    
  }

  async approvePayment() {
    var nextcount: any, regcount: any, regid: any;
    await Dialog.confirm({
      title: 'Confirm',
      message: `Are you sure you'd like to confirm the payment?`,
    }).then(async (value: any) => {
      console.log(value);
      if(value.value){
        let loading = await this.loadingCtrl.create({
            message: 'Almost there! Kindly wait...',
          });
          await loading.present();
        this.data.paymentStatus = "paid";
        this.data.registrationStatus = "approved";
        //Get approved users list
        this.dataService.getApprovedUsersCount()
        .then((resp: any) => {
          console.log(resp);
          if(resp<9){
            nextcount = resp+1;
            regcount = "00"+nextcount.toString();
            regid = "NETBCONF"+regcount;
            this.data.registrationId = regid;
          }else if(resp>9 && resp<99) {
            nextcount = resp+1;
            regcount = "0"+nextcount.toString();
            regid = "NETBCONF"+regcount;
            this.data.registrationId = regid;
          }else if(resp>99) {
            nextcount = resp+1;
            //const regcount = "0"+nextcount;
            regid = "NETBCONF"+nextcount.toString();
            this.data.registrationId = regid;
          }          
          console.log(this.data);
          this.dataService.updateData("registrations", this.data.docid, this.data)
          .then((ures: any) => {
            console.log(ures);
            loading.dismiss();
            Dialog.alert({
              title: "Payment Approved",
              message: "The registrant payment is approved and assigned registration id: "+ this.data.registrationId+"."
            });
          }).catch((uerr: any) => {
            console.log(uerr);
            loading.dismiss();
          });
        }).catch((err: any) => {
          console.log(err);
          loading.dismiss();
        });
      } else {
        Dialog.alert({
            title: "Cancel",
            message: "User cancelled confirming the payment."
          });
      }
    }).catch((err: any) => {
      console.log(err);
    });
  }

  async closeModal() {
    this.modalController.dismiss({ dismissed: true }); // Pass data back on dismiss
  }
}
