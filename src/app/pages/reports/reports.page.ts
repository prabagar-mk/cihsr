import { Component, OnInit } from '@angular/core';
import * as XLSX from 'xlsx';
import { DatabaseServicesService } from '../../services/database-services.service';
import { LoadingController, AlertController } from '@ionic/angular';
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
  selector: 'app-reports',
  templateUrl: './reports.page.html',
  styleUrls: ['./reports.page.scss'],
  standalone: false,
})
export class ReportsPage implements OnInit {
  wopts: XLSX.WritingOptions = { bookType: 'xlsx', type: 'array' };
  registrants: any = [];
  confirmedRegistrants: any = [];
  unconfirmedRegistrants: any = [];
  constructor(
    private alertController: AlertController,
    private dataService: DatabaseServicesService,
    private loadingCtrl: LoadingController,
    private router: Router,
    private storage: Storage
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
                this.registrants.forEach((doc: any, docid: any) => {
                  if (doc.paymentStatus === 'paid') {
                    this.confirmedRegistrants.push(doc);
                  }
                  if (doc.paymentStatus === 'pending') {
                    this.unconfirmedRegistrants.push(doc);
                  }
                });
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

  async downloadRegistrants() {
    const myPlatform = Capacitor.getPlatform();
    var reportDate = moment().format('YYYY-MM-DD-hh-mm-ss');
    let loading = await this.loadingCtrl.create({
      message: 'Loading registrations...',
    });
    await loading.present();
    if (myPlatform === 'web') {
      const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.registrants);
      const wb: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Registrants');
      XLSX.writeFile(wb, 'registrantsreport_' + reportDate + '.xlsx');
      loading.dismiss();
    } else if (myPlatform === 'android') {
      // Convert JSON data to a worksheet
      const ws = XLSX.utils.json_to_sheet(this.registrants);
      // Create a new workbook and append the worksheet
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Registrants');
      // Write the workbook to binary string
      const binaryString = XLSX.write(wb, {
        bookType: 'xlsx',
        type: 'binary',
      });
      // alert('Binary String');
      // alert(binaryString);
      // Convert binary string to ArrayBuffer
      const buffer = new ArrayBuffer(binaryString.length);
      // alert('Buffer');
      // alert(buffer);
      const view = new Uint8Array(buffer);
      for (let i = 0; i < binaryString.length; i++) {
        view[i] = binaryString.charCodeAt(i) & 0xff;
      }
      // Create a Blob from the ArrayBuffer
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      // alert('Blob');
      // alert(blob);
      // Convert Blob to Base64
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64Data = reader.result?.toString().split(',')[1];
        // alert("BaseData");
        // alert(base64Data);
        // Save the file using Capacitor FileSystem
        await Filesystem.checkPermissions().then(async (res: any) => {
          // alert("Permission");
          // alert(res);
          // alert(JSON.stringify(res));
          if (res.publicStorage === 'granted') {
            // alert('Permission Granted');
            await Filesystem.writeFile({
              path: 'registrantsreport_' + reportDate + '.xlsx',
              data: base64Data || '',
              directory: Directory.Documents,
            })
              .then((resp: any) => {
                console.log(resp);
                // alert('File Saved');
                // alert(JSON.stringify(resp));
                loading.dismiss();
                Dialog.alert({
                  title: 'Report generated',
                  message: 'Excel downloaded at ' + resp.uri,
                });
              })
              .catch((err: any) => {
                console.log(err);
                loading.dismiss();
              });
          } else if (res.publicStorage === 'denied') {
            // alert('Permission Denied');
            Filesystem.requestPermissions()
              .then(async (rper: any) => {
                if (rper.publicStorage === 'granted') {
                  await Filesystem.writeFile({
                    path: 'registrantsreport_' + reportDate + '.xlsx',
                    data: base64Data || '',
                    directory: Directory.Documents,
                  })
                    .then((resp: any) => {
                      console.log(resp);
                      // alert('File Saved');
                      // alert(JSON.stringify(resp));
                      loading.dismiss();
                      Dialog.alert({
                        title: 'Report generated',
                        message: 'Excel downloaded at ' + resp.uri,
                      });
                    })
                    .catch((err: any) => {
                      console.log(err);
                      loading.dismiss();
                    });
                }
              })
              .catch(async (rpererr: any) => {
                console.log(rpererr);
                loading.dismiss();
              });
          } else if (res.publicStorage === 'prompt') {
            // alert('Permission Prompt');
            Filesystem.requestPermissions()
              .then(async (rper: any) => {
                if (rper.publicStorage === 'granted') {
                  await Filesystem.writeFile({
                    path: 'registrantsreport_' + reportDate + '.xlsx',
                    data: base64Data || '',
                    directory: Directory.Documents,
                  })
                    .then((resp: any) => {
                      console.log(resp);
                      // alert('File Saved');
                      // alert(JSON.stringify(resp));
                      loading.dismiss();
                      Dialog.alert({
                        title: 'Report generated',
                        message: 'Excel downloaded at ' + resp.uri,
                      });
                    })
                    .catch((err: any) => {
                      console.log(err);
                      loading.dismiss();
                    });
                }
              })
              .catch(async (rpererr: any) => {
                console.log(rpererr);
                loading.dismiss();
              });
          }
        });
      };
    }
  }
  async downloadPaidRegistrants() {
    const myPlatform = Capacitor.getPlatform();
    var reportDate = moment().format('YYYY-MM-DD-hh-mm-ss');
    let loading = await this.loadingCtrl.create({
      message: 'Loading registrations...',
    });
    await loading.present();
    if (myPlatform === 'web') {
      const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(
        this.confirmedRegistrants
      );
      const wb: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Paid');
      XLSX.writeFile(wb, 'paidregistrantsreport_' + reportDate + '.xlsx');
      loading.dismiss();
    } else if (myPlatform === 'android') {
      // Convert JSON data to a worksheet
      const ws = XLSX.utils.json_to_sheet(this.confirmedRegistrants);
      // Create a new workbook and append the worksheet
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Paid');
      // Write the workbook to binary string
      const binaryString = XLSX.write(wb, {
        bookType: 'xlsx',
        type: 'binary',
      });
      // Convert binary string to ArrayBuffer
      const buffer = new ArrayBuffer(binaryString.length);
      const view = new Uint8Array(buffer);
      for (let i = 0; i < binaryString.length; i++) {
        view[i] = binaryString.charCodeAt(i) & 0xff;
      }
      // Create a Blob from the ArrayBuffer
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      // Convert Blob to Base64
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64Data = reader.result?.toString().split(',')[1];
        // Save the file using Capacitor FileSystem
        await Filesystem.checkPermissions().then(async (res: any) => {
          if (res.publicStorage === 'granted') {
            await Filesystem.writeFile({
              path: 'paidregistrantsreport_' + reportDate + '.xlsx',
              data: base64Data || '',
              directory: Directory.Documents,
            })
              .then((resp: any) => {
                console.log(resp);
                loading.dismiss();
                Dialog.alert({
                  title: 'Report generated',
                  message: 'Excel downloaded at ' + resp.uri,
                });
              })
              .catch((err: any) => {
                console.log(err);
                loading.dismiss();
              });
          } else if (res.publicStorage === 'denied') {
            Filesystem.requestPermissions()
              .then(async (rper: any) => {
                if (rper.publicStorage === 'granted') {
                  await Filesystem.writeFile({
                    path: 'paidregistrantsreport_' + reportDate + '.xlsx',
                    data: base64Data || '',
                    directory: Directory.Documents,
                  })
                    .then((resp: any) => {
                      console.log(resp);
                      loading.dismiss();
                      Dialog.alert({
                        title: 'Report generated',
                        message: 'Excel downloaded at ' + resp.uri,
                      });
                    })
                    .catch((err: any) => {
                      console.log(err);
                      loading.dismiss();
                    });
                }
              })
              .catch(async (rpererr: any) => {
                console.log(rpererr);
                loading.dismiss();
              });
          } else if (res.publicStorage === 'prompt') {
            Filesystem.requestPermissions()
              .then(async (rper: any) => {
                if (rper.publicStorage === 'granted') {
                  await Filesystem.writeFile({
                    path: 'paidregistrantsreport_' + reportDate + '.xlsx',
                    data: base64Data || '',
                    directory: Directory.Documents,
                  })
                    .then((resp: any) => {
                      console.log(resp);
                      loading.dismiss();
                      Dialog.alert({
                        title: 'Report generated',
                        message: 'Excel downloaded at ' + resp.uri,
                      });
                    })
                    .catch((err: any) => {
                      console.log(err);
                      loading.dismiss();
                    });
                }
              })
              .catch(async (rpererr: any) => {
                console.log(rpererr);
                loading.dismiss();
              });
          }
        });
      };
    }

    // var reportDate = moment().format('YYYY-MM-DD-hh-mm-ss');
    // const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(
    //   this.confirmedRegistrants
    // );
    // const wb: XLSX.WorkBook = XLSX.utils.book_new();
    // XLSX.utils.book_append_sheet(wb, ws, 'Paid');
    // XLSX.writeFile(wb, 'paidregistrantsreport_' + reportDate + '.xlsx');
  }
  async downloadPendingRegistrants() {
    const myPlatform = Capacitor.getPlatform();
    var reportDate = moment().format('YYYY-MM-DD-hh-mm-ss');
    let loading = await this.loadingCtrl.create({
      message: 'Loading registrations...',
    });
    await loading.present();
    if (myPlatform === 'web') {
      const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(
        this.unconfirmedRegistrants
      );
      const wb: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Pending');
      XLSX.writeFile(wb, 'pendingregistrantsreport_' + reportDate + '.xlsx');
      loading.dismiss();
    } else if (myPlatform === 'android') {
      // Convert JSON data to a worksheet
      const ws = XLSX.utils.json_to_sheet(this.unconfirmedRegistrants);
      // Create a new workbook and append the worksheet
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Pending');
      // Write the workbook to binary string
      const binaryString = XLSX.write(wb, {
        bookType: 'xlsx',
        type: 'binary',
      });
      // Convert binary string to ArrayBuffer
      const buffer = new ArrayBuffer(binaryString.length);
      const view = new Uint8Array(buffer);
      for (let i = 0; i < binaryString.length; i++) {
        view[i] = binaryString.charCodeAt(i) & 0xff;
      }
      // Create a Blob from the ArrayBuffer
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      // Convert Blob to Base64
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64Data = reader.result?.toString().split(',')[1];
        // Save the file using Capacitor FileSystem
        await Filesystem.checkPermissions().then(async (res: any) => {
          if (res.publicStorage === 'granted') {
            await Filesystem.writeFile({
              path: 'pendingregistrantsreport_' + reportDate + '.xlsx',
              data: base64Data || '',
              directory: Directory.Documents,
            })
              .then((resp: any) => {
                console.log(resp);
                loading.dismiss();
                Dialog.alert({
                  title: 'Report generated',
                  message: 'Excel downloaded at ' + resp.uri,
                });
              })
              .catch((err: any) => {
                console.log(err);
                loading.dismiss();
              });
          } else if (res.publicStorage === 'denied') {
            Filesystem.requestPermissions()
              .then(async (rper: any) => {
                if (rper.publicStorage === 'granted') {
                  await Filesystem.writeFile({
                    path: 'pendingregistrantsreport_' + reportDate + '.xlsx',
                    data: base64Data || '',
                    directory: Directory.Documents,
                  })
                    .then((resp: any) => {
                      console.log(resp);
                      loading.dismiss();
                      Dialog.alert({
                        title: 'Report generated',
                        message: 'Excel downloaded at ' + resp.uri,
                      });
                    })
                    .catch((err: any) => {
                      console.log(err);
                      loading.dismiss();
                    });
                }
              })
              .catch(async (rpererr: any) => {});
          } else if (res.publicStorage === 'prompt') {
            Filesystem.requestPermissions()
              .then(async (rper: any) => {
                if (rper.publicStorage === 'granted') {
                  await Filesystem.writeFile({
                    path: 'pendingregistrantsreport_' + reportDate + '.xlsx',
                    data: base64Data || '',
                    directory: Directory.Documents,
                  })
                    .then((resp: any) => {
                      console.log(resp);
                      loading.dismiss();
                      Dialog.alert({
                        title: 'Report generated',
                        message: 'Excel downloaded at ' + resp.uri,
                      });
                    })
                    .catch((err: any) => {
                      console.log(err);
                      loading.dismiss();
                    });
                }
              })
              .catch(async (rpererr: any) => {
                console.log(rpererr);
                loading.dismiss();
              });
          }
        });
      };
    }

    // var reportDate = moment().format('YYYY-MM-DD-hh-mm-ss');
    // const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(
    //   this.unconfirmedRegistrants
    // );
    // const wb: XLSX.WorkBook = XLSX.utils.book_new();
    // XLSX.utils.book_append_sheet(wb, ws, 'Pending');
    // XLSX.writeFile(wb, 'pendingregistrantsreport_' + reportDate + '.xlsx');
  }
}
