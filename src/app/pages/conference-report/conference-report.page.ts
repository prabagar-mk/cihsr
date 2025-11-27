import { Component, OnInit } from '@angular/core';
import * as XLSX from 'xlsx';
import { DatabaseServicesService } from '../../services/database-services.service';
import {
  LoadingController,
  AlertController,
  NavController,
} from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { Router } from '@angular/router';
import moment from 'moment';

import { Capacitor } from '@capacitor/core';
import { Dialog } from '@capacitor/dialog';
import { FileTransfer } from '@capacitor/file-transfer';
import { Filesystem, Directory } from '@capacitor/filesystem';

type AOA = any[][];
const EXCEL_TYPE =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
const EXCEL_EXTENSION = '.xlsx';

@Component({
  selector: 'app-conference-report',
  templateUrl: './conference-report.page.html',
  styleUrls: ['./conference-report.page.scss'],
  standalone: false,
})
export class ConferenceReportPage implements OnInit {
  wopts: XLSX.WritingOptions = { bookType: 'xlsx', type: 'array' };
  registrants: any = [];
  user: any = {};
  items: any = [];
  searchItems: any = [];
  registrantsList: any = [];
  paymentListFull: any = [];
  paymentList: any = [];
  conferencePaymentList: any = [];
  searchStatus = '';

  confDate: any;
  attendees: any;
  doctors: any;
  nurses: any;
  alliedHealth: any;
  adminstrators: any;
  chaplains: any;
  accompanying: any;
  confScanList: any;
  confFoodDay: any;
  confFoodDayItems: any = [];
  confFoodDayItem: any;
  dayFoodItemName: any;
  dayFoodItemCount: any;
  attendeeDetails: any = [];
  attendeeDetailsFull: any = [];
  foodAttendeeDetails: any = [];
  conferenceList: any = [];
  conference: any;

  downloadDetails: any = [];
  constructor(
    private alertController: AlertController,
    private dataService: DatabaseServicesService,
    private loadingCtrl: LoadingController,
    private router: Router,
    private storage: Storage,
    private navCtrl: NavController
  ) {}

  async ngOnInit() {
    await this.storage.create();
  }

  async ionViewDidEnter() {
    this.storage.get('loggedUser').then(async (res) => {
      if (res) {
        this.user = res;
        console.log(this.user);
        this.getConferenceList();
      } else {
        Dialog.alert({
          title: 'Login Required',
          message: 'Kindly login to continue..',
        });
        this.navCtrl.navigateRoot('/login');
      }
    });
  }

  async getConferenceList() {
    await this.dataService.getEventScanList().then((cres: any) => {
      console.log(cres);
      if (cres && cres.docs && cres.docs.length > 0) {
        cres.docs.forEach((conf: any, confind: any) => {
          this.conferenceList.push(conf.data());
          if (confind === cres.docs.length - 1) {
            console.log(this.conferenceList);
          } else {
            //
          }
        });
      } else {
        //
      }
    });
  }

  async getEventScanList() {
    this.conferenceList.forEach((e: any, eind: any) => {
      console.log(e);
      if (
        e.eventId === this.conference &&
        e.eventScanList &&
        e.eventScanList.length > 0
      ) {
        this.confScanList = e.eventScanList;
        console.log(this.confScanList);
      } else {
        //
      }
    });
  }

  async loadRegistrants() {
    let loading = await this.loadingCtrl.create({
      message: 'Loading Registrants...',
    });
    await loading.present();
    this.items = [];
    this.searchItems = [];
    await this.getEventScanList();
    await this.dataService.getRegistrants().then((res: any) => {
      this.items = [];
      this.searchItems = [];
      this.attendeeDetails = [];
      console.log(res);
      if (res && res.length > 0) {
        res.forEach((ev: any, evind: any) => {
          if (ev.eventId === this.conference && ev.paymentStatus === 'paid') {
            console.log(ev);
            this.items.push(ev);
            //this.searchItems.push(ev);
            loading.dismiss();
          } else {
            //
          }
          if (evind === res.length - 1) {
            this.items.sort((a: any, b: any) =>
              a.registrantFullName > b.registrantFullName
                ? 1
                : b.registrantFullName > a.registrantFullName
                ? -1
                : 0
            );
            console.log(this.items);
            this.searchItems = this.items;
            console.log(this.searchItems);
            this.searchItems.sort((a: any, b: any) =>
              a.registrantFullName > b.registrantFullName
                ? 1
                : b.registrantFullName > a.registrantFullName
                ? -1
                : 0
            );
            this.attendees = 0;
            this.doctors = 0;
            this.nurses = 0;
            this.alliedHealth = 0;
            this.items.forEach((it: any, itind: any) => {
              if (it.eventAttendanceServices) {
                // console.log(itind+"-"+it);
                if (
                  it.eventAttendanceServices.attendance &&
                  it.eventAttendanceServices.attendance.length > 0
                ) {
                  //console.log(it);
                  it.eventAttendanceServices.attendance.forEach(
                    (eatt: any, eattind: any) => {
                      let dt = eatt.date.split('-');
                      let dt1 = dt[2] + '-' + dt[1] + '-' + dt[0];
                      //console.log(eatt.date + " : " + new Date(dt1).getTime() + " : " + new Date(moment().format("YYYY-MM-DD")).getTime());
                      if (
                        new Date(dt1).getTime() ===
                        new Date(moment().format('YYYY-MM-DD')).getTime()
                      ) {
                        this.attendeeDetails.push(it);
                        this.attendeeDetailsFull.push(it);
                        this.attendees = this.attendees + 1;
                        //console.log(this.attendees);

                        if (it.profession === 'medicine') {
                          this.doctors = this.doctors + 1;
                        } else if (it.profession === 'nursing') {
                          this.nurses = this.nurses + 1;
                        } else if (it.profession === 'administration') {
                          this.adminstrators = this.adminstrators + 1;
                        } else if (it.profession === 'alliedhealth') {
                          this.alliedHealth = this.alliedHealth + 1;
                        }
                      }
                    }
                  );
                } else {
                  //
                }
              } else {
              }
            });

            loading.dismiss();
          }
        });
      }
    });
  }

  async getEventAttendance() {
    this.attendeeDetails = [];
    this.attendeeDetailsFull = [];
    this.attendees = 0;

    this.doctors = 0;
    this.nurses = 0;
    this.adminstrators = 0;
    this.alliedHealth = 0;
    this.chaplains = 0;
    this.accompanying = 0;
    //console.log(moment(this.confDate).format("DD-MM-YYYY"));
    this.items.forEach((it: any, itind: any) => {
      if (it.eventAttendanceServices) {
        if (
          it.eventAttendanceServices.attendance &&
          it.eventAttendanceServices.attendance.length > 0
        ) {
          //console.log(it);
          it.eventAttendanceServices.attendance.forEach(
            (eatt: any, eattind: any) => {
              console.log(eatt.date);
              let dt = eatt.date.split('-');
              let dt1 = dt[2] + '-' + dt[1] + '-' + dt[0];
              console.log(
                eatt.date +
                  ' : ' +
                  moment(new Date(dt1)).format('DD-MM-YYYY') +
                  ' : ' +
                  moment(this.confDate).format('DD-MM-YYYY')
              );
              if (
                new Date(dt1).getTime() ===
                new Date(moment(this.confDate).format('YYYY-MM-DD')).getTime()
              ) {
                this.attendeeDetails.push(it);
                this.attendees = this.attendees + 1;
                //console.log(this.attendees);
                if (it.profession === 'medicine') {
                  this.doctors = this.doctors + 1;
                } else if (it.profession === 'nursing') {
                  this.nurses = this.nurses + 1;
                } else if (it.profession === 'administration') {
                  this.adminstrators = this.adminstrators + 1;
                } else if (it.profession === 'alliedhealth') {
                  this.alliedHealth = this.alliedHealth + 1;
                }
              }
            }
          );
        } else {
          //
        }
      } else {
      }
    });
  }

  async getAttendance() {
    console.log(this.conference);
    this.attendees = 0;
    this.doctors = 0;
    this.nurses = 0;
    this.alliedHealth = 0;
    this.adminstrators = 0;
    this.chaplains = 0;
    this.accompanying = 0;
    this.attendeeDetails = [];
    this.foodAttendeeDetails = [];
    this.confFoodDay = '';
    this.confFoodDayItem = '';
    this.confDate = '';
    await this.loadRegistrants();
  }

  async getFoodDay() {
    console.log(this.confFoodDay);
    this.foodAttendeeDetails = [];
    this.confFoodDayItems = [];
    this.confFoodDayItem = '';
    this.dayFoodItemCount = 0;
    if (this.confScanList && this.confScanList.length > 0) {
      this.confScanList.forEach((cfd: any, cfdind: any) => {
        if (cfd.id === this.confFoodDay) {
          this.confFoodDayItems = cfd.food;
          console.log(this.confFoodDayItems);
        }
      });
    }
  }

  async getFood() {
    console.log(this.confFoodDayItem);
    //this.attendees = 0;
    this.foodAttendeeDetails = [];
    this.dayFoodItemName = '';
    this.dayFoodItemCount = 0;
    this.items.forEach((it: any, itind: any) => {
      if (it.eventAttendanceServices) {
        if (
          it.eventAttendanceServices.food &&
          it.eventAttendanceServices.food.length > 0
        ) {
          it.eventAttendanceServices.food.forEach((fd: any, fdind: any) => {
            //console.log(this.confFoodDay + " : " + fd.id);
            if (fd.id === this.confFoodDay) {
              console.log(fd.food);
              if (fd.food && fd.food.length > 0) {
                fd.food.forEach((fdd: any, fddind: any) => {
                  if (fdd.id === this.confFoodDayItem && fdd.value) {
                    this.dayFoodItemName = fdd.name;
                    this.dayFoodItemCount = this.dayFoodItemCount + 1;
                    this.foodAttendeeDetails.push(it);
                  }
                });
              }
            }
          });
        } else {
        }
      } else {
      }
    });
  }

  async downloadParticipants() {
    console.log(this.attendeeDetailsFull);
    this.downloadDetails = [];

    await this.attendeeDetailsFull.forEach((ad: any, adind: any) => {
      let downloadData = {
        'SL.No': adind + 1,
        'Attendee Name':
          ad.registrantFullName.charAt(0).toUpperCase() +
          ad.registrantFullName.slice(1),
        Gender: ad.gender.charAt(0).toUpperCase() + ad.gender.slice(1),
        Email: ad.email,
        phone: ad.whatsappNumber,
        Profession:
          ad.profession.charAt(0).toUpperCase() + ad.profession.slice(1),
        'Registration Id': ad.registrationId,
        'Attendance Date': '',
      };
      if (this.confDate && this.confDate !== '') {
        downloadData['Attendance Date'] = moment(this.confDate).format(
          'DD-MM-YYYY'
        );
      } else {
        downloadData['Attendance Date'] = moment().format('DD-MM-YYYY');
      }

      this.downloadDetails.push(downloadData);

      if (adind === this.attendeeDetailsFull.length - 1) {
        // console.log(this.downloadDetails);
        const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(
          this.downloadDetails
        );
        const wb: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Conference Attendance');
        XLSX.writeFile(
          wb,
          'conferenceattendancereport_' +
            moment().format('DD-MM-YYYY') +
            '_' +
            moment().format('hh:mm:ss a') +
            '.xlsx'
        );
      }
    });
  }
}
