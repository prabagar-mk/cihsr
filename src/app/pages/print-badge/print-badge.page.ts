import { Component, OnInit, ViewChild } from '@angular/core';
import { DatabaseServicesService } from '../../services/database-services.service';
import {
  LoadingController,
  ToastController,
  AlertController,
  ModalController,
} from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { Router } from '@angular/router';
import { PrintIndividualBadgePage } from '../print-individual-badge/print-individual-badge.page';

import JsBarcode from 'jsbarcode';
import { Capacitor } from '@capacitor/core';
import { Dialog } from '@capacitor/dialog';

@Component({
  selector: 'app-print-badge',
  templateUrl: './print-badge.page.html',
  styleUrls: ['./print-badge.page.scss'],
  standalone: false,
})
export class PrintBadgePage implements OnInit {
  loggedUser: any;
  conference: any;
  searchCategory: any;
  items: any = [];
  searchItems: any = [];
  searchRegistrantsList: any = [];
  public isWeb = Capacitor.getPlatform() === 'web';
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
    this.searchCategory = 'all';
  }

  async ngAfterViewInit() {
    this.items = [];
    this.searchItems = [];
    this.storage
      .get('loggedUser')
      .then(async (ures: any) => {
        if (ures) {
          console.log(ures);
          this.loggedUser = ures;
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

  async getBadges() {
    this.items = [];
    let loading = await this.loadingCtrl.create({
      message: 'Loading registrations...',
    });
    await loading.present();
    this.dataService
      .getRegistrants()
      .then((res: any) => {
        console.log(res);
        if (res.length > 0) {
          this.items = res;
          this.searchItems = res;
          setTimeout(() => {
            this.items.forEach((registrant: any, index: any) => {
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
              } else {
                //9652789848
              }
            });
          }, 250);
          loading.dismiss();
        } else {
          this.items = [];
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
  }

  async initializeItems() {
    this.items = this.searchItems;
  }

  async filterRegistrants() {
    console.log(this.searchCategory);
    if (this.searchCategory !== 'All') {
      this.items = [];
      this.searchRegistrantsList = [];
      this.searchItems.forEach((si: any, sind: any) => {
        if (si.profession === this.searchCategory) {
          if (!si.isDeleted || si.isDeleted === 'false') {
            this.items.push(si);
          }
        } else {
          //
        }
        if (sind === this.searchItems.length - 1) {
          this.items.sort((a: any, b: any) =>
            a.registrationId > b.registrationId
              ? 1
              : b.profession > a.profession
              ? -1
              : 0
          );
          this.items.forEach((registrant: any, index: any) => {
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
            } else {
              //9652789848
            }
          });
          this.searchRegistrantsList = this.items;
          this.searchRegistrantsList.sort((a: any, b: any) =>
            a.registrationId > b.registrationId
              ? 1
              : b.registrationId > a.registrationId
              ? -1
              : 0
          );
        }
      });
    } else {
    }
  }

  async printMe(item: any) {
    console.log(item);

    const modal = await this.modalController.create({
      component: PrintIndividualBadgePage,
      cssClass: 'my-custom-class',
      componentProps: {
        printHtml: item,
      },
    });
    // const modal = await this.modalController.create({
    //   component: PrintIndividualBadgePage,
    //   cssClass: 'my-custom-class',
    //   componentProps: {
    //     printHtml: document.getElementById('sectionToPrint' + id)?.innerHTML,
    //   },
    // });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    console.log(data);
  }

  async refreshPage(event: any) {}
}
