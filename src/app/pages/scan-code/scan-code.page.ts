import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { DatabaseServicesService } from '../../services/database-services.service';
import {
  LoadingController,
  ToastController,
  AlertController,
  InputCustomEvent,
} from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { Router } from '@angular/router';
import { Torch } from '@capawesome/capacitor-torch';

import {
  Barcode,
  BarcodeFormat,
  BarcodeScanner,
  LensFacing,
  StartScanOptions,
} from '@capacitor-mlkit/barcode-scanning';
import { Capacitor } from '@capacitor/core';
import { Dialog } from '@capacitor/dialog';
import { Toast } from '@capacitor/toast';

@Component({
  selector: 'app-scan-code',
  templateUrl: './scan-code.page.html',
  styleUrls: ['./scan-code.page.scss'],
  standalone: false,
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Scanning</ion-title>
        <ion-buttons slot="end">
          <ion-button (click)="closeModal()">
            <ion-icon name="close"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      @if (isWeb) {
      <video #video autoplay class="video"></video>
      }
      <div #square class="square"></div>
      <div class="zoom-ratio-wrapper">
        <ion-range
          [min]="minZoomRatio"
          [max]="maxZoomRatio"
          [disabled]="minZoomRatio === undefined || maxZoomRatio === undefined"
          (ionChange)="setZoomRatio($any($event))"
        ></ion-range>
      </div>
    </ion-content>
    <ion-fab slot="fixed" horizontal="end" vertical="bottom">
      <ion-fab-button (click)="toggleTorch()">
        <ion-icon name="newspaper-outline"></ion-icon>
      </ion-fab-button>
    </ion-fab>
  `,
  styles: [
    `
      ion-content {
        --background: transparent;
      }

      .square {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        border-radius: 16px;
        width: 90%;
        height: 350px;
        border: 6px solid white;
        box-shadow: 0 0 0 4000px rgba(0, 0, 0, 0.3);
      }

      .video {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .zoom-ratio-wrapper {
        position: absolute;
        left: 50%;
        bottom: 16px;
        transform: translateX(-50%);
        width: 50%;
      }
    `,
  ],
})
export class ScanCodePage implements AfterViewInit, OnDestroy {
  scanActive: boolean = false;
  result: any;
  event: any = {};
  selectedItem: any;
  registrant: any = {};
  dateToday: any;
  dayId: any;
  dayFood: any;
  myPlatform: any;
  myRegistrationId: any;
  scanpageDataReceived: any;
  regId: any;
  webEnterRegistrationId: any = false;

  public barcodes: Barcode[] = [];
  public isSupported = false;
  public isPermissionGranted = false;
  scannedUser: any;
  @ViewChild('square')
  public squareElement: ElementRef<HTMLDivElement> | undefined;

  @ViewChild('video')
  public videoElement: ElementRef<HTMLVideoElement> | undefined;

  public formats: BarcodeFormat[] = [];
  public lensFacing: LensFacing = LensFacing.Back;

  public isTorchAvailable = false;
  public isWeb = Capacitor.getPlatform() === 'web';
  public minZoomRatio: number | undefined;
  public maxZoomRatio: number | undefined;
  constructor(
    private alertController: AlertController,
    private dataService: DatabaseServicesService,
    private loadingCtrl: LoadingController,
    private router: Router,
    private storage: Storage,
    private readonly ngZone: NgZone
  ) {}

  ngOnInit() {
    this.storage.create();
  }

  // async ionViewDidEnter() {
  //   if (Capacitor.getPlatform() === 'anddroid') {
  //     const googleBarcodeScannerModule =
  //       await BarcodeScanner.isGoogleBarcodeScannerModuleAvailable();
  //     if (googleBarcodeScannerModule.available) {
  //       await this.scanCode();
  //     } else {
  //       const installgoogleBarcodeScannerModule =
  //         await BarcodeScanner.installGoogleBarcodeScannerModule();
  //       await this.scanCode();
  //     }
  //   } else if (Capacitor.getPlatform() === 'web') {
  //     // await this.scanCode();
  //     Dialog.alert({
  //       title: "Not Supported",
  //       message: "Web platform is not supported."
  //     });
  //   }
  // }

  // async scanCode() {
  //   // Start the barcode scanner
  //   try {
  //     const permissions = await BarcodeScanner.checkPermissions();
  //     this.permissionData = 'Barcode Scanner Permissions: ' + permissions;

  //     if (permissions.camera === 'granted') {
  //       alert('Camera permission is granted. You can proceed with scanning.');

  //       // return new Promise(async (resolve) => {
  //         document
  //           .querySelector('body')
  //           ?.classList.add('barcode-scanner-active');

  //         const listener = await BarcodeScanner.addListener(
  //           'barcodesScanned',
  //           async (result: any) => {
  //             this.barcodes = result.barcode;
  //             await listener.remove();
  //             document
  //               .querySelector('body')
  //               ?.classList.remove('barcode-scanner-active');
  //             await BarcodeScanner.stopScan();

  //           }
  //         );

  //         await BarcodeScanner.startScan();
  //       // });
  //     } else if (permissions.camera === 'denied') {
  //       alert('Camera permission is denied. You may need to request it.');

  //       const status = await BarcodeScanner.requestPermissions();
  //       try {
  //         const status = await BarcodeScanner.requestPermissions();

  //         if (status.camera === 'granted') {
  //           alert('Permissions granted! You can now scan barcodes.');

  //           document
  //             .querySelector('body')
  //             ?.classList.add('barcode-scanner-active');

  //           const listener = await BarcodeScanner.addListener(
  //             'barcodesScanned',
  //             async (result: any) => {
  //               this.barcodes = result.barcode;
  //               await listener.remove();
  //               document
  //                 .querySelector('body')
  //                 ?.classList.remove('barcode-scanner-active');
  //               await BarcodeScanner.stopScan();
  //             }
  //           );

  //           await BarcodeScanner.startScan();
  //         } else if (status.camera === 'denied') {
  //           alert('Permissions denied. Please enable them in settings.');
  //         }
  //       } catch (error) {
  //         console.error('Error requesting permissions:', error);
  //       }
  //     } else {
  //       alert('Camera permission status: ' + permissions.camera);
  //     }
  //   } catch (error) {
  //     console.error('Error checking permissions:', error);
  //   }
  // }

  public ngAfterViewInit(): void {
    this.storage
      .get('scanpageData')
      .then((spdres: any) => {
        console.log(spdres);
        if (spdres) {
          console.log(spdres);
          this.scanpageDataReceived = spdres;
          this.selectedItem = this.scanpageDataReceived.selectedItem;
          this.dayId = this.scanpageDataReceived.dayId;
          this.dayFood = this.scanpageDataReceived.dayFood;
          this.formats = [
            BarcodeFormat.Codabar,
            BarcodeFormat.Code39,
            BarcodeFormat.Code93,
            BarcodeFormat.Code128,
            BarcodeFormat.Ean8,
            BarcodeFormat.Ean13,
            BarcodeFormat.Itf,
            BarcodeFormat.UpcA,
            BarcodeFormat.UpcE,
            BarcodeFormat.QrCode,
            BarcodeFormat.DataMatrix,
          ];
          // alert(JSON.stringify(this.scanpageDataReceived));
          // alert(this.selectedItem);
          setTimeout(() => {
            if (this.isWeb) {
              this.webEnterRegistrationId = true;
            } else {
              this.webEnterRegistrationId = false;
              this.startScan().then(() => {
                BarcodeScanner.isTorchAvailable().then((result) => {
                  this.isTorchAvailable = result.available;
                });
              });
            }
          }, 500);
        } else {
          this.router.navigateByUrl('/home');
        }
      })
      .catch((perr: any) => {
        console.log(perr);
      });
    // setTimeout(() => {
    //   this.startScan().then(() => {
    //     if (this.isWeb) {
    //       //return;
    //       BarcodeScanner.scan();
    //     }
    //     BarcodeScanner.isTorchAvailable().then((result) => {
    //       this.isTorchAvailable = result.available;
    //     });
    //   });
    // }, 500);
  }

  public ngOnDestroy(): void {
    // this.stopScan();
    this.storage.remove('scanpageData');
  }

  public setZoomRatio(event: InputCustomEvent): void {
    if (!event.detail.value) {
      return;
    }
    BarcodeScanner.setZoomRatio({
      zoomRatio: parseInt(event.detail.value as any, 10),
    });
  }

  private async startScan(): Promise<void> {
    // Hide everything behind the modal (see `src/theme/variables.scss`)
    document.querySelector('body')?.classList.add('barcode-scanning-active');

    const options: StartScanOptions = {
      formats: this.formats,
      lensFacing: this.lensFacing,
      videoElement:
        Capacitor.getPlatform() === 'web'
          ? this.videoElement?.nativeElement
          : undefined,
    };

    const squareElementBoundingClientRect =
      this.squareElement?.nativeElement.getBoundingClientRect();
    const scaledRect = squareElementBoundingClientRect
      ? {
          left: squareElementBoundingClientRect.left * window.devicePixelRatio,
          right:
            squareElementBoundingClientRect.right * window.devicePixelRatio,
          top: squareElementBoundingClientRect.top * window.devicePixelRatio,
          bottom:
            squareElementBoundingClientRect.bottom * window.devicePixelRatio,
          width:
            squareElementBoundingClientRect.width * window.devicePixelRatio,
          height:
            squareElementBoundingClientRect.height * window.devicePixelRatio,
        }
      : undefined;
    const detectionCornerPoints = scaledRect
      ? [
          [scaledRect.left, scaledRect.top],
          [scaledRect.left + scaledRect.width, scaledRect.top],
          [
            scaledRect.left + scaledRect.width,
            scaledRect.top + scaledRect.height,
          ],
          [scaledRect.left, scaledRect.top + scaledRect.height],
        ]
      : undefined;
    const listener = await BarcodeScanner.addListener(
      'barcodesScanned',
      async (event) => {
        this.ngZone.run(() => {
          const firstBarcode = event.barcodes[0];
          if (!firstBarcode) {
            return;
          }
          const cornerPoints = firstBarcode.cornerPoints;
          if (
            detectionCornerPoints &&
            cornerPoints &&
            Capacitor.getPlatform() !== 'web'
          ) {
            if (
              detectionCornerPoints[0][0] > cornerPoints[0][0] ||
              detectionCornerPoints[0][1] > cornerPoints[0][1] ||
              detectionCornerPoints[1][0] < cornerPoints[1][0] ||
              detectionCornerPoints[1][1] > cornerPoints[1][1] ||
              detectionCornerPoints[2][0] < cornerPoints[2][0] ||
              detectionCornerPoints[2][1] < cornerPoints[2][1] ||
              detectionCornerPoints[3][0] > cornerPoints[3][0] ||
              detectionCornerPoints[3][1] < cornerPoints[3][1]
            ) {
              return;
            }
          }
          listener.remove();
          this.barcodes = [firstBarcode];

          this.stopScan();
        });
      }
    );
    await BarcodeScanner.startScan(options);
    if (Capacitor.getPlatform() !== 'web') {
      void BarcodeScanner.getMinZoomRatio().then((result: any) => {
        this.minZoomRatio = result.zoomRatio;
      });
      void BarcodeScanner.getMaxZoomRatio().then((result: any) => {
        this.maxZoomRatio = result.zoomRatio;
      });
    }
  }

  private async stopScan(): Promise<void> {
    let attendance = false;
    let kit = false;
    // Show everything behind the modal again
    document.querySelector('body')?.classList.remove('barcode-scanning-active');

    await BarcodeScanner.stopScan();
    alert('Scanned Code: ' + this.barcodes[0].displayValue);
    this.dataService
      .fetchDocument(this.barcodes[0].displayValue)
      .then((dres: any) => {
        dres.forEach(async (doc: any) => {
          // doc.data() is never undefined for query doc snapshots
          this.registrant = doc.data();
          this.registrant.uid = doc.id;
          if (this.selectedItem === 'Attendance') {
            let loading = await this.loadingCtrl.create({
              message: 'Updating Attendance...',
            });
            await loading.present();
            if (this.registrant.eventAttendanceServices) {
              if (
                this.registrant.eventAttendanceServices.attendance &&
                this.registrant.eventAttendanceServices.attendance.length > 0
              ) {
                this.registrant.eventAttendanceServices.attendance.forEach(
                  async (att: any, attind: any) => {
                    if (att.date === this.scanpageDataReceived.dt) {
                      attendance = true;
                      await Dialog.alert({
                        title: 'Attendance Already Taken',
                        message:
                          'Attendace already marked for ' +
                          this.registrant.registrantFullName +
                          ' for today ' +
                          this.scanpageDataReceived.dt +
                          '.',
                      });
                      this.result = '';
                      this.scanActive = false;
                      this.myRegistrationId = '';
                      loading.dismiss();
                    }
                    if (
                      attind ===
                      this.registrant.eventAttendanceServices.attendance
                        .length -
                        1
                    ) {
                      if (attendance === false) {
                        let attId =
                          this.registrant.eventAttendanceServices.attendance
                            .length + 1;
                        if (attId < 10) {
                          attId = ('0' + attId).toString();
                        }
                        let attendance = {
                          id: attId,
                          date: this.scanpageDataReceived.dt,
                          value: true,
                        };
                        // alert(attendance);
                        this.registrant.eventAttendanceServices.attendance.push(
                          attendance
                        );
                        // alert(JSON.stringify(this.registrant));
                        this.dataService
                          .updateData(
                            'registrations',
                            this.registrant.uid,
                            this.registrant
                          )
                          .then(async (res: any) => {
                            this.result = '';
                            this.scanActive = false;
                            this.myRegistrationId = '';
                            loading.dismiss();
                            await Toast.show({
                              text: 'Success',
                              position: 'bottom',
                            });
                          })
                          .catch((err: any) => {
                            console.log(err);
                            loading.dismiss();
                          });
                      }
                    }
                  }
                );
              } else {
                let attendance = {
                  id: '01',
                  date: this.scanpageDataReceived.dt,
                  value: true,
                };
                // alert(JSON.stringify(attendance));
                this.registrant.eventAttendanceServices.attendance.push(
                  attendance
                );
                console.log(this.registrant);
                this.dataService
                  .updateData(
                    'registrations',
                    this.registrant.uid,
                    this.registrant
                  )
                  .then(async (res: any) => {
                    this.result = '';
                    this.scanActive = false;
                    this.myRegistrationId = '';
                    loading.dismiss();
                    await Toast.show({
                      text: 'Success',
                      position: 'bottom',
                    });
                  })
                  .catch((err: any) => {
                    // alert(JSON.stringify(err));
                    loading.dismiss();
                  });
              }
            } else {
              this.registrant.eventAttendanceServices = {
                attendance: [],
                kit: [],
                food: [],
              };
              // alert(JSON.stringify(this.registrant.eventAttendanceServices));
              let attendance = {
                id: '01',
                date: this.scanpageDataReceived.dt,
                value: true,
              };
              this.registrant.eventAttendanceServices.attendance.push(
                attendance
              );
              // alert(JSON.stringify(this.registrant.eventAttendanceServices));
              this.dataService
                .updateData(
                  'registrations',
                  this.registrant.uid,
                  this.registrant
                )
                .then(async (res: any) => {
                  this.result = '';
                  this.scanActive = false;
                  this.myRegistrationId = '';
                  loading.dismiss();
                  await Toast.show({
                    text: 'Success',
                    position: 'bottom',
                  });
                })
                .catch((err: any) => {
                  // alert(JSON.stringify(err));
                  loading.dismiss();
                });
            }
          } else if (this.selectedItem === 'Kit') {
            let loading = await this.loadingCtrl.create({
              message: 'Adding/Updating Kit Entry...',
            });
            await loading.present();
            if (this.registrant.eventAttendanceServices) {
              if (
                this.registrant.eventAttendanceServices.kit &&
                this.registrant.eventAttendanceServices.kit.length > 0
              ) {
                this.registrant.eventAttendanceServices.kit.forEach(
                  async (att: any, attind: any) => {
                    if (att.date === this.scanpageDataReceived.dt) {
                      kit = true;
                      await Dialog.alert({
                        title: 'Kit Already Given',
                        message:
                          'Kit already given to ' +
                          this.registrant.registrantFullName +
                          ' on today ' +
                          this.scanpageDataReceived.dt +
                          '.',
                      });
                      this.result = '';
                      this.scanActive = false;
                      this.myRegistrationId = '';
                      loading.dismiss();
                    }
                    if (
                      attind ===
                      this.registrant.eventAttendanceServices.Kit.length - 1
                    ) {
                      if (kit === false) {
                        let attId =
                          this.registrant.eventAttendanceServices.kit.length +
                          1;
                        if (attId < 10) {
                          attId = ('0' + attId).toString();
                        }
                        let kit = {
                          id: attId,
                          date: this.scanpageDataReceived.dt,
                          value: true,
                        };
                        // alert(attendance);
                        this.registrant.eventAttendanceServices.kit.push(kit);
                        // alert(JSON.stringify(this.registrant));
                        this.dataService
                          .updateData(
                            'registrations',
                            this.registrant.uid,
                            this.registrant
                          )
                          .then(async (res: any) => {
                            this.result = '';
                            this.scanActive = false;
                            this.myRegistrationId = '';
                            loading.dismiss();
                            await Toast.show({
                              text: 'Success',
                              position: 'bottom',
                            });
                          })
                          .catch((err: any) => {
                            console.log(err);
                            loading.dismiss();
                          });
                      }
                    }
                  }
                );
              } else {
                let kit = {
                  id: '01',
                  date: this.scanpageDataReceived.dt,
                  value: true,
                };
                // alert(JSON.stringify(attendance));
                this.registrant.eventAttendanceServices.kit.push(kit);
                console.log(this.registrant);
                this.dataService
                  .updateData(
                    'registrations',
                    this.registrant.uid,
                    this.registrant
                  )
                  .then(async (res: any) => {
                    this.result = '';
                    this.scanActive = false;
                    this.myRegistrationId = '';
                    loading.dismiss();
                    await Toast.show({
                      text: 'Success',
                      position: 'bottom',
                    });
                  })
                  .catch((err: any) => {
                    // alert(JSON.stringify(err));
                    loading.dismiss();
                  });
              }
            } else {
              this.registrant.eventAttendanceServices = {
                attendance: [],
                kit: [],
                food: [],
              };
              // alert(JSON.stringify(this.registrant.eventAttendanceServices));
              let kit = {
                id: '01',
                date: this.scanpageDataReceived.dt,
                value: true,
              };
              this.registrant.eventAttendanceServices.kit.push(kit);
              // alert(JSON.stringify(this.registrant.eventAttendanceServices));
              this.dataService
                .updateData(
                  'registrations',
                  this.registrant.uid,
                  this.registrant
                )
                .then(async (res: any) => {
                  this.result = '';
                  this.scanActive = false;
                  this.myRegistrationId = '';
                  loading.dismiss();
                  await Toast.show({
                    text: 'Success',
                    position: 'bottom',
                  });
                })
                .catch((err: any) => {
                  // alert(JSON.stringify(err));
                  loading.dismiss();
                });
            }
          } else {
            //Food
            let loading = await this.loadingCtrl.create({
              message: 'Updating Food...',
            });
            await loading.present();
            if (this.registrant.eventAttendanceServices) {
              if (
                this.registrant.eventAttendanceServices.food &&
                this.registrant.eventAttendanceServices.food.length > 0
              ) {
                await this.registrant.eventAttendanceServices.food.forEach(
                  async (f: any, find: any) => {
                    let dfood = false;
                    let foodTime = false;
                    if (f.id === this.dayId.id) {
                      console.log(f);
                      console.log(this.dayFood);
                      dfood = true;
                      if (f.food && f.food.length > 0) {
                        f.food.forEach(async (ft: any, ftind: any) => {
                          if (ft.id === this.dayFood.id) {
                            if (ft.value === true) {
                              foodTime = true;
                              await Dialog.alert({
                                title: 'Food Already Served',
                                message:
                                  this.dayFood.name +
                                  ' already served to ' +
                                  this.registrant.registrantFullName +
                                  '.',
                              });
                              this.result = '';
                              this.scanActive = false;
                              this.myRegistrationId = '';
                              loading.dismiss();
                            } else {
                              foodTime = false;
                              ft.value = true;
                              console.log(ft);
                              this.dataService
                                .updateData(
                                  'registrations',
                                  this.registrant.uid,
                                  this.registrant
                                )
                                .then(async (res: any) => {
                                  this.result = '';
                                  this.scanActive = false;
                                  this.myRegistrationId = '';
                                  loading.dismiss();
                                  await Toast.show({
                                    text: 'Success',
                                    position: 'bottom',
                                  });
                                })
                                .catch((err: any) => {
                                  console.log(err);
                                  loading.dismiss();
                                });
                            }
                          } else {
                            if (ftind === f.food.length - 1) {
                              if (foodTime === false) {
                                //this.dayFood.value = true;
                                // f.food.push(this.dayFood);
                                this.dataService
                                  .updateData(
                                    'registrations',
                                    this.registrant.uid,
                                    this.registrant
                                  )
                                  .then(async (res: any) => {
                                    this.result = '';
                                    this.scanActive = false;
                                    this.myRegistrationId = '';
                                    loading.dismiss();
                                    await Toast.show({
                                      text: 'Success',
                                      position: 'bottom',
                                    });
                                  })
                                  .catch((err: any) => {
                                    console.log(err);
                                    loading.dismiss();
                                  });
                              }
                            }
                          }
                        });
                      }
                    } else {
                      if (
                        find ===
                        this.registrant.eventAttendanceServices.food.length - 1
                      ) {
                        if (dfood === false) {
                          this.dayId.food.forEach((df: any, dfind: any) => {
                            if (df.id === this.dayFood.id) {
                              df.value = true;
                            }
                            if (dfind === this.dayId.food.length - 1) {
                              this.registrant.eventAttendanceServices.food.push(
                                this.dayId
                              );
                              this.dataService
                                .updateData(
                                  'registrations',
                                  this.registrant.uid,
                                  this.registrant
                                )
                                .then(async (res: any) => {
                                  this.result = '';
                                  this.scanActive = false;
                                  this.myRegistrationId = '';
                                  loading.dismiss();
                                  await Toast.show({
                                    text: 'Success',
                                    position: 'bottom',
                                  });
                                })
                                .catch((err: any) => {
                                  console.log(err);
                                  loading.dismiss();
                                });
                            }
                          });
                        }
                      }
                    }
                  }
                );
              } else {
                this.registrant.eventAttendanceServices.food = [];
                let selectedFood = this.dayId;
                console.log(selectedFood);
                if (selectedFood.food && selectedFood.food.length > 0) {
                  selectedFood.food.forEach((f: any, find: any) => {
                    if (f.id == this.dayFood.id) {
                      f.value = true;
                    } else {
                      //
                    }
                    if (find === selectedFood.food.length - 1) {
                      console.log(selectedFood);
                      this.registrant.eventAttendanceServices.food.push(
                        selectedFood
                      );
                      this.dataService
                        .updateData(
                          'registrations',
                          this.registrant.uid,
                          this.registrant
                        )
                        .then(async (res: any) => {
                          this.result = '';
                          this.scanActive = false;
                          this.myRegistrationId = '';
                          loading.dismiss();
                          await Toast.show({
                            text: 'Success',
                            position: 'bottom',
                          });
                        })
                        .catch((err: any) => {
                          console.log(err);
                          loading.dismiss();
                        });
                    }
                  });
                } else {
                  //
                }
              }
            } else {
              this.registrant.eventAttendanceServices = {
                attendance: [],
                kit: [],
                food: [],
              };

              let selectedFood = this.dayId;
              console.log(selectedFood);
              if (selectedFood.food && selectedFood.food.length > 0) {
                selectedFood.food.forEach((f: any, find: any) => {
                  if (f.id == this.dayFood.id) {
                    f.value = true;
                  } else {
                    //
                  }
                  if (find === selectedFood.food.length - 1) {
                    console.log(selectedFood);
                    this.registrant.eventAttendanceServices.food.push(
                      selectedFood
                    );
                    this.dataService
                      .updateData(
                        'registrations',
                        this.registrant.uid,
                        this.registrant
                      )
                      .then(async (res: any) => {
                        this.result = '';
                        this.scanActive = false;
                        this.myRegistrationId = '';
                        loading.dismiss();
                        await Toast.show({
                          text: 'Success',
                          position: 'bottom',
                        });
                      })
                      .catch((err: any) => {
                        console.log(err);
                        loading.dismiss();
                      });
                  }
                });
              } else {
                //
              }
            }
          }
        });
      })
      .catch((drerr: any) => {
        console.log(drerr);
      });
  }

  async submitRegisterationId() {
    console.log(this.regId);
    let attendance: any = false;
    let kit: any = false;
    this.dataService
      .fetchDocument(this.regId)
      .then((dres: any) => {
        dres.forEach(async (doc: any) => {
          // doc.data() is never undefined for query doc snapshots
          this.registrant = doc.data();
          this.registrant.uid = doc.id;
          console.log(this.registrant);
          if (this.selectedItem === 'Attendance') {
            let loading = await this.loadingCtrl.create({
              message: 'Updating Attendance...',
            });
            await loading.present();
            if (this.registrant.eventAttendanceServices) {
              if (
                this.registrant.eventAttendanceServices.attendance &&
                this.registrant.eventAttendanceServices.attendance.length > 0
              ) {
                this.registrant.eventAttendanceServices.attendance.forEach(
                  async (att: any, attind: any) => {
                    if (att.date === this.scanpageDataReceived.dt) {
                      attendance = true;
                      await Dialog.alert({
                        title: 'Attendance Already Taken',
                        message:
                          'Attendace already marked for ' +
                          this.registrant.registrantFullName +
                          ' for today ' +
                          this.scanpageDataReceived.dt +
                          '.',
                      });
                      this.result = '';
                      this.scanActive = false;
                      this.myRegistrationId = '';
                      loading.dismiss();
                    }
                    if (
                      attind ===
                      this.registrant.eventAttendanceServices.attendance
                        .length -
                        1
                    ) {
                      if (attendance === false) {
                        let attId =
                          this.registrant.eventAttendanceServices.attendance
                            .length + 1;
                        if (attId < 10) {
                          attId = ('0' + attId).toString();
                        }
                        let attendance = {
                          id: attId,
                          date: this.scanpageDataReceived.dt,
                          value: true,
                        };
                        // alert(attendance);
                        this.registrant.eventAttendanceServices.attendance.push(
                          attendance
                        );
                        // alert(JSON.stringify(this.registrant));
                        this.dataService
                          .updateData(
                            'registrations',
                            this.registrant.uid,
                            this.registrant
                          )
                          .then(async (res: any) => {
                            this.result = '';
                            this.scanActive = false;
                            this.myRegistrationId = '';
                            loading.dismiss();
                            await Toast.show({
                              text: 'Success',
                              position: 'bottom',
                            });
                          })
                          .catch((err: any) => {
                            console.log(err);
                            loading.dismiss();
                          });
                      }
                    }
                  }
                );
              } else {
                let attendance = {
                  id: '01',
                  date: this.scanpageDataReceived.dt,
                  value: true,
                };
                // alert(JSON.stringify(attendance));
                this.registrant.eventAttendanceServices.attendance.push(
                  attendance
                );
                console.log(this.registrant);
                this.dataService
                  .updateData(
                    'registrations',
                    this.registrant.uid,
                    this.registrant
                  )
                  .then(async (res: any) => {
                    this.result = '';
                    this.scanActive = false;
                    this.myRegistrationId = '';
                    loading.dismiss();
                    await Toast.show({
                      text: 'Success',
                      position: 'bottom',
                    });
                  })
                  .catch((err: any) => {
                    // alert(JSON.stringify(err));
                    loading.dismiss();
                  });
              }
            } else {
              this.registrant.eventAttendanceServices = {
                attendance: [],
                kit: [],
                food: [],
              };
              // alert(JSON.stringify(this.registrant.eventAttendanceServices));
              let attendance = {
                id: '01',
                date: this.scanpageDataReceived.dt,
                value: true,
              };
              console.log(attendance);
              this.registrant.eventAttendanceServices.attendance.push(
                attendance
              );
              // alert(JSON.stringify(this.registrant.eventAttendanceServices));
              this.dataService
                .updateData(
                  'registrations',
                  this.registrant.uid,
                  this.registrant
                )
                .then(async (res: any) => {
                  this.result = '';
                  this.scanActive = false;
                  this.myRegistrationId = '';
                  loading.dismiss();
                  await Toast.show({
                    text: 'Success',
                    position: 'bottom',
                  });
                })
                .catch((err: any) => {
                  console.log(err);
                  loading.dismiss();
                });
            }
          } else if (this.selectedItem === 'Kit') {
            let loading = await this.loadingCtrl.create({
              message: 'Adding/Updating Kit Entry...',
            });
            await loading.present();
            if (this.registrant.eventAttendanceServices) {
              if (
                this.registrant.eventAttendanceServices.kit &&
                this.registrant.eventAttendanceServices.kit.length > 0
              ) {
                this.registrant.eventAttendanceServices.kit.forEach(
                  async (att: any, attind: any) => {
                    if (att.date === this.scanpageDataReceived.dt) {
                      kit = true;
                      await Dialog.alert({
                        title: 'Kit Already Given',
                        message:
                          'Kit already given to ' +
                          this.registrant.registrantFullName +
                          ' on today ' +
                          this.scanpageDataReceived.dt +
                          '.',
                      });
                      this.result = '';
                      this.scanActive = false;
                      this.myRegistrationId = '';
                      loading.dismiss();
                    }
                    if (
                      attind ===
                      this.registrant.eventAttendanceServices.Kit.length - 1
                    ) {
                      if (kit === false) {
                        let attId =
                          this.registrant.eventAttendanceServices.kit.length +
                          1;
                        if (attId < 10) {
                          attId = ('0' + attId).toString();
                        }
                        let kit = {
                          id: attId,
                          date: this.scanpageDataReceived.dt,
                          value: true,
                        };
                        // alert(attendance);
                        this.registrant.eventAttendanceServices.kit.push(kit);
                        // alert(JSON.stringify(this.registrant));
                        this.dataService
                          .updateData(
                            'registrations',
                            this.registrant.uid,
                            this.registrant
                          )
                          .then(async (res: any) => {
                            this.result = '';
                            this.scanActive = false;
                            this.myRegistrationId = '';
                            loading.dismiss();
                            await Toast.show({
                              text: 'Success',
                              position: 'bottom',
                            });
                          })
                          .catch((err: any) => {
                            console.log(err);
                            loading.dismiss();
                          });
                      }
                    }
                  }
                );
              } else {
                let kit = {
                  id: '01',
                  date: this.scanpageDataReceived.dt,
                  value: true,
                };
                // alert(JSON.stringify(attendance));
                this.registrant.eventAttendanceServices.kit.push(kit);
                console.log(this.registrant);
                this.dataService
                  .updateData(
                    'registrations',
                    this.registrant.uid,
                    this.registrant
                  )
                  .then(async (res: any) => {
                    this.result = '';
                    this.scanActive = false;
                    this.myRegistrationId = '';
                    loading.dismiss();
                    await Toast.show({
                      text: 'Success',
                      position: 'bottom',
                    });
                  })
                  .catch((err: any) => {
                    // alert(JSON.stringify(err));
                    loading.dismiss();
                  });
              }
            } else {
              this.registrant.eventAttendanceServices = {
                attendance: [],
                kit: [],
                food: [],
              };
              // alert(JSON.stringify(this.registrant.eventAttendanceServices));
              let kit = {
                id: '01',
                date: this.scanpageDataReceived.dt,
                value: true,
              };
              this.registrant.eventAttendanceServices.kit.push(kit);
              // alert(JSON.stringify(this.registrant.eventAttendanceServices));
              this.dataService
                .updateData(
                  'registrations',
                  this.registrant.uid,
                  this.registrant
                )
                .then(async (res: any) => {
                  this.result = '';
                  this.scanActive = false;
                  this.myRegistrationId = '';
                  loading.dismiss();
                  await Toast.show({
                    text: 'Success',
                    position: 'bottom',
                  });
                })
                .catch((err: any) => {
                  // alert(JSON.stringify(err));
                  loading.dismiss();
                });
            }
          } else {
            //Food
            let loading = await this.loadingCtrl.create({
              message: 'Updating Food...',
            });
            await loading.present();
            if (this.registrant.eventAttendanceServices) {
              if (
                this.registrant.eventAttendanceServices.food &&
                this.registrant.eventAttendanceServices.food.length > 0
              ) {
                await this.registrant.eventAttendanceServices.food.forEach(
                  async (f: any, find: any) => {
                    let dfood = false;
                    let foodTime = false;
                    if (f.id === this.dayId.id) {
                      console.log(f);
                      console.log(this.dayFood);
                      dfood = true;
                      if (f.food && f.food.length > 0) {
                        f.food.forEach(async (ft: any, ftind: any) => {
                          if (ft.id === this.dayFood.id) {
                            if (ft.value === true) {
                              foodTime = true;
                              await Dialog.alert({
                                title: 'Food Already Served',
                                message:
                                  this.dayFood.name +
                                  ' already served to ' +
                                  this.registrant.registrantFullName +
                                  '.',
                              });
                              this.result = '';
                              this.scanActive = false;
                              this.myRegistrationId = '';
                              loading.dismiss();
                            } else {
                              foodTime = false;
                              ft.value = true;
                              console.log(ft);
                              this.dataService
                                .updateData(
                                  'registrations',
                                  this.registrant.uid,
                                  this.registrant
                                )
                                .then(async (res: any) => {
                                  this.result = '';
                                  this.scanActive = false;
                                  this.myRegistrationId = '';
                                  loading.dismiss();
                                  await Toast.show({
                                    text: 'Success',
                                    position: 'bottom',
                                  });
                                })
                                .catch((err: any) => {
                                  console.log(err);
                                  loading.dismiss();
                                });
                            }
                          } else {
                            if (ftind === f.food.length - 1) {
                              if (foodTime === false) {
                                //this.dayFood.value = true;
                                // f.food.push(this.dayFood);
                                this.dataService
                                  .updateData(
                                    'registrations',
                                    this.registrant.uid,
                                    this.registrant
                                  )
                                  .then(async (res: any) => {
                                    this.result = '';
                                    this.scanActive = false;
                                    this.myRegistrationId = '';
                                    loading.dismiss();
                                    await Toast.show({
                                      text: 'Success',
                                      position: 'bottom',
                                    });
                                  })
                                  .catch((err: any) => {
                                    console.log(err);
                                    loading.dismiss();
                                  });
                              }
                            }
                          }
                        });
                      }
                    } else {
                      if (
                        find ===
                        this.registrant.eventAttendanceServices.food.length - 1
                      ) {
                        if (dfood === false) {
                          this.dayId.food.forEach((df: any, dfind: any) => {
                            if (df.id === this.dayFood.id) {
                              df.value = true;
                            }
                            if (dfind === this.dayId.food.length - 1) {
                              this.registrant.eventAttendanceServices.food.push(
                                this.dayId
                              );
                              this.dataService
                                .updateData(
                                  'registrations',
                                  this.registrant.uid,
                                  this.registrant
                                )
                                .then(async (res: any) => {
                                  this.result = '';
                                  this.scanActive = false;
                                  this.myRegistrationId = '';
                                  loading.dismiss();
                                  await Toast.show({
                                    text: 'Success',
                                    position: 'bottom',
                                  });
                                })
                                .catch((err: any) => {
                                  console.log(err);
                                  loading.dismiss();
                                });
                            }
                          });
                        }
                      }
                    }
                  }
                );
              } else {
                this.registrant.eventAttendanceServices.food = [];
                let selectedFood = this.dayId;
                console.log(selectedFood);
                if (selectedFood.food && selectedFood.food.length > 0) {
                  selectedFood.food.forEach((f: any, find: any) => {
                    if (f.id == this.dayFood.id) {
                      f.value = true;
                    } else {
                      //
                    }
                    if (find === selectedFood.food.length - 1) {
                      console.log(selectedFood);
                      this.registrant.eventAttendanceServices.food.push(
                        selectedFood
                      );
                      this.dataService
                        .updateData(
                          'registrations',
                          this.registrant.uid,
                          this.registrant
                        )
                        .then(async (res: any) => {
                          this.result = '';
                          this.scanActive = false;
                          this.myRegistrationId = '';
                          loading.dismiss();
                          await Toast.show({
                            text: 'Success',
                            position: 'bottom',
                          });
                        })
                        .catch((err: any) => {
                          console.log(err);
                          loading.dismiss();
                        });
                    }
                  });
                } else {
                  //
                }
              }
            } else {
              this.registrant.eventAttendanceServices = {
                attendance: [],
                kit: [],
                food: [],
              };

              let selectedFood = this.dayId;
              console.log(selectedFood);
              if (selectedFood.food && selectedFood.food.length > 0) {
                selectedFood.food.forEach((f: any, find: any) => {
                  if (f.id == this.dayFood.id) {
                    f.value = true;
                  } else {
                    //
                  }
                  if (find === selectedFood.food.length - 1) {
                    console.log(selectedFood);
                    this.registrant.eventAttendanceServices.food.push(
                      selectedFood
                    );
                    this.dataService
                      .updateData(
                        'registrations',
                        this.registrant.uid,
                        this.registrant
                      )
                      .then(async (res: any) => {
                        this.result = '';
                        this.scanActive = false;
                        this.myRegistrationId = '';
                        loading.dismiss();
                        await Toast.show({
                          text: 'Success',
                          position: 'bottom',
                        });
                      })
                      .catch((err: any) => {
                        console.log(err);
                        loading.dismiss();
                      });
                  }
                });
              } else {
                //
              }
            }
          }
        });
      })
      .catch((drerr: any) => {
        console.log(drerr);
      });
  }

  async newScan() {
    this.ngAfterViewInit();
  }
}
