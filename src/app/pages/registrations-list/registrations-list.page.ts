import { Component, OnInit, ViewChild } from '@angular/core';
import { DatabaseServicesService } from '../../services/database-services.service';
import {
  LoadingController,
  ToastController,
  AlertController,
  ModalController
} from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { Router } from '@angular/router';
import { RegistrantDetailsModalPage } from '../registrant-details-modal/registrant-details-modal.page';

import JsBarcode from 'jsbarcode';
import { Dialog } from '@capacitor/dialog';
@Component({
  selector: 'app-registrations-list',
  templateUrl: './registrations-list.page.html',
  styleUrls: ['./registrations-list.page.scss'],
  standalone: false,
})
export class RegistrationsListPage implements OnInit {
  //@ViewChild(IonModal) modal0!: IonModal;
  searchTerm = '';
  registrants: any = [];
  modalContent: any;
  // registrants = [
  //   { name: 'Alice Johnson', email: 'alice@example.com', avatarUrl: 'assets/avatars/alice.jpg' },
  //   { name: 'Bob Smith', email: 'bob@example.com', avatarUrl: 'assets/avatars/bob.jpg' },
  //   { name: 'Charlie Lee', email: 'charlie@example.com', avatarUrl: 'assets/avatars/charlie.jpg' }
  // ];
  filteredRegistrants = [...this.registrants];
  barcodeValue: string = '123456789012';
  constructor(
    private alertController: AlertController,
    private dataService: DatabaseServicesService,
    private loadingCtrl: LoadingController,
    private router: Router,
    private storage: Storage,
    private modalController: ModalController
  ) {}

  async ngOnInit() {
    await this.storage.create();
  }

  async ngAfterViewInit() {
    this.storage
      .get('loggedUser')
      .then(async (ures: any) => {
        if (ures) {
          console.log(ures);
          let loading = await this.loadingCtrl.create({
            message: 'Loading registrations...',
          });
          await loading.present();
          this.dataService
            .getRegistrants()
            .then((res: any) => {
              console.log(res);
              if (res.length > 0) {
                this.registrants = res;
                setTimeout(() => {
                  this.registrants.forEach((registrant: any, index: any) => {
                    if (registrant.registrationId) {
                      const elementId = 'barcode-' + index;
                      console.log(elementId);
                      JsBarcode('#' + elementId, registrant.registrationId, {
                        format: 'CODE128',
                        lineColor: '#fd0404fd',
                        width: 2,
                        height: 80,
                        displayValue: false,
                      });
                    }else {
                      //9652789848
                    }
                  });
                }, 250);
                loading.dismiss();
              } else {
                this.registrants = [];
                Dialog.alert({
                  title: 'No Registrations Yet',
                  message: 'No registrations to list.',
                });
                loading.dismiss();
              }
            })
            .catch((err: any) => {
              console.log(err);
              loading.dismiss();
            });
        } else {
          Dialog.alert({
            title: 'Login Required',
            message: 'Kindly login to continue..',
          });
          this.router.navigateByUrl('login');
        }
      })
      .catch((uerr: any) => {
        console.log(uerr);
      });
  }
  async ionViewDidEnter() {}

  async filterRegistrants() {
    const term = this.searchTerm.toLowerCase();
    this.filteredRegistrants = this.registrants.filter(
      async (reg: any) =>
        reg.name.toLowerCase().includes(term) ||
        reg.email.toLowerCase().includes(term)
    );
  }

  async viewRegistrant(registrant: any) {
    console.log('Viewing:', registrant);
    const modal = await this.modalController.create({
      component: RegistrantDetailsModalPage, // The component to display in the modal
      componentProps: { data: registrant }, // Pass data to the modal
    });
    await modal.present();

    await modal.onWillDismiss()
    .then((retres: any) => {
      this.ngAfterViewInit();
      console.log('Modal dismissed with data:', retres);
    }); // Handle data returned from modal
    
  }

  async confirmDelete(registrant: any) {
    const alert = await this.alertController.create({
      header: 'Confirm Delete',
      message: `Are you sure you want to delete ${registrant.registrantFullName}?`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => this.deleteRegistrant(registrant),
        },
      ],
    });

    await alert.present();
  }

  async downloadBadge(registrant: any) {}

  deleteRegistrant(registrant: any) {
    this.registrants = this.registrants.filter((r: any) => r !== registrant);
    this.filterRegistrants(); // Refresh filtered list
  }
}
