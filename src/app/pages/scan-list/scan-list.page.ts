import { Component, OnInit } from '@angular/core';
import { LoadingController, ToastController, AlertController } from '@ionic/angular';
import { DatabaseServicesService } from '../../services/database-services.service';
import moment from 'moment';

import { Storage } from '@ionic/storage-angular';
import { Router } from '@angular/router';
//import { BarcodeScanner } from '@awesome-cordova-plugins/barcode-scanner/ngx';

import { Capacitor } from '@capacitor/core';
import { Dialog } from '@capacitor/dialog';

@Component({
  selector: 'app-scan-list',
  templateUrl: './scan-list.page.html',
  styleUrls: ['./scan-list.page.scss'],
  standalone: false
})
export class ScanListPage implements OnInit {
  loggedUser: any;
  scanActive = false;
  result:any;
  event: any = {};
  selectedItem: any;
  registrant: any = {};
  dateToday: any;
  dayId: any;
  dayFood: any;
  myPlatform: any;
  myRegistrationId: any;
  constructor(
    private dataService: DatabaseServicesService, 
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController, 
    private alertCtrl: AlertController, 
    private router: Router,
    private storage: Storage,
  ) { }

  ngOnInit() {
    this.storage.create();
  }

  async ionViewWillEnter(){
    this.storage.get("loggedUser").then(async (luser: any) => {
      if (luser) {
        this.loggedUser = luser;
        console.log(this.loggedUser);
        await this.storage.remove('scanpageData');
        this.dataService.getEventScanList()
        .then((elres: any) => {
          console.log(elres);
          if(elres && elres.docs && elres.docs.length>0){
            this.event = elres.docs[0].data();
            console.log(this.event);
          }else{

          }
        }).catch((elerr: any) => {
          console.log(elerr);
        });
      } else {
        this.router.navigateByUrl("/login");
      }
    });

  }

  async markAttendance() {
    this.selectedItem = "Attendance";
    let date = new Date();
    this.dateToday = moment(date).format("DD-MM-YYYY");
    console.log(this.dateToday);
      await this.storage.set("scanpageData", {
        eventId: this.event.eventId,
        selectedItem: this.selectedItem,
        dt: this.dateToday
        });
        this.router.navigateByUrl("/scan-code");
  }
  
  async markKit() {
    this.selectedItem = "Kit";
    let date = new Date();
    this.dateToday = moment(date).format("DD-MM-YYYY");
    console.log(this.dateToday);
      await this.storage.set("scanpageData", {
        eventId: this.event.eventId,
        selectedItem: this.selectedItem,
        dt: this.dateToday
        });
        this.router.navigateByUrl("/scan-code");
  }

  async markFood(id: any, food: any) {
    this.selectedItem = "Food";
    console.log(id);
    this.dayId = id;
    console.log(food);
    this.dayFood = food;
    let date = new Date();
    this.dateToday = moment(date).format("DD-MM-YYYY");
    console.log(this.dateToday);
      await this.storage.set("scanpageData", {
        eventId: this.event.eventId,
        selectedItem: this.selectedItem,
        dt: this.dateToday,
        dayId: this.dayId,
        dayFood: this.dayFood
        });
        this.router.navigateByUrl("/scan-code");
  }

}
