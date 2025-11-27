import { Component, OnInit } from '@angular/core';
import { DatabaseServicesService } from '../../services/database-services.service';
import {
  LoadingController,
  ToastController,
  AlertController,
  ModalController,
} from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { Router } from '@angular/router';

import { Capacitor } from '@capacitor/core';
import { Dialog } from '@capacitor/dialog';
import * as XLSX from 'xlsx';

type AOA = any[][];
const EXCEL_TYPE =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
const EXCEL_EXTENSION = '.xlsx';

interface ExcelRow {
  // Define your expected column names and types here
  [key: string]: any; // Allows for any other properties
}
@Component({
  selector: 'app-upload-data',
  templateUrl: './upload-data.page.html',
  styleUrls: ['./upload-data.page.scss'],
  standalone: false,
})
export class UploadDataPage implements OnInit {
  // This will hold the parsed data from the Excel file
  fileName: any;
  uploadedData: ExcelRow[] | null = null;
  loggedUser: any;
  dataToUpload: any = [];
  public isWeb = Capacitor.getPlatform() === 'web';

  constructor(
    private dataService: DatabaseServicesService,
    private loadingCtrl: LoadingController,
    private router: Router,
    private storage: Storage
  ) {}

  async ngOnInit() {
    await this.storage.create();
  }

  async ionViewDidEnter() {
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

  onFileChange(ev: any) {
    const reader = new FileReader();
    const file: File = ev.target.files[0];
    this.fileName = file.name;
    if (!file) {
      this.uploadedData = [];
      return;
    }

    // Set up the FileReader to read the file as an ArrayBuffer
    reader.onload = (event: any) => {
      // const data = event.target.result;
      // // 1. Read the workbook from the ArrayBuffer
      // workBook = XLSX.read(data, { type: 'binary' });
      // // 2. Get the name of the first worksheet
      // const firstSheetName = workBook.SheetNames[0];
      // // 3. Get the worksheet object
      // const workSheet = workBook.Sheets[firstSheetName];
      // // 4. Convert the worksheet to a JSON array
      // // 'header: 1' converts it to an array of arrays (useful for raw data)
      // // Omit 'header' or use 'header: "A"' for an array of objects (usually what you want)
      // jsonData = XLSX.utils.sheet_to_json<ExcelRow>(workSheet, {
      //   raw: true, // Keep the raw data (e.g., numbers as numbers)
      // });

      // this.uploadedData = jsonData;

      const bstr: string = event.target.result;
      var workbook = XLSX.read(bstr, { type: 'binary' });
      var sheet = workbook.Sheets[workbook.SheetNames[0]];
      var options = { header: 0, raw: false, dateNF: 'dd-mm-yyyy', defval: '' };
      this.uploadedData = XLSX.utils.sheet_to_json(sheet, options);
      this.uploadedData = this.uploadedData.map((o1: any) =>
        JSON.parse(JSON.stringify(o1).replace(/"\s+|\s+"/g, '"'))
      );
      console.log('Parsed Excel Data:', this.uploadedData);

      // Optional: Clear the file input after reading
      // ev.target.value = null;
      this.dataToUpload = [];
      if (this.uploadedData && this.uploadedData.length > 0) {
        this.uploadedData.forEach((ud: any, udind: any) => {
          console.log(ud);
          let timestamp: any = '';
          let prefix: any = '';
          let email: any = '';
          let email1: any = '';
          let gender: any = '';
          let role: any = '';
          let accomodationAssistance: any = '';
          let arrivalDate: any = '';
          let departureDate: any = '';
          let paymentMode: any = '';
          let travelMode: any = '';
          let presentPosterPaper: any = '';
          let needMedicalHelp: any = '';
          let profession: any = '';
          let dietaryPreference: any = '';
          let registrationCategory: any = '';
          let alternateContactNumber: any = '';
          let emergencyContact: any = '';
          let emergencyContactNameNumber: any = '';
          let presentPosterPaperYes: any = '';
          let organizationType: any = '';
          let state: any = '';
          if (ud['Timestamp']) {
            // const ms = (ud['Timestamp'] - 25569) * 86400000;
            const timestamp = new Date(ud['Timestamp']).toISOString();
            //console.log(timestamp);
          }
          if (ud['Prefix']) {
            prefix = ud['Prefix'];
          } else {
            prefix = '';
          }
          if (ud['Gender']) {
            if (ud['Gender'] === 'Male') {
              gender = 'male';
            } else if (ud['Gender'] === 'Female') {
              gender = 'female';
            }
          } else {
            gender = '';
          }
          if (ud['Role (Select One)']) {
            if (ud['Role (Select One)'] === 'Delegate') {
              role = 'delegate';
            } else if (ud['Role (Select One)'] === 'Speaker') {
              role = 'speaker';
            } else if (ud['Role (Select One)'] === 'Panelist') {
              role = 'panelist';
            } else if (ud['Role (Select One)'] === 'Volunteer') {
              role = 'volunteer';
            } else if (ud['Role (Select One)'] === 'Sponsor') {
              role = 'sponsor';
            } else if (ud['Role (Select One)'] === 'Program Organizer') {
              role = 'programOrganizer';
            } else if (ud['Role (Select One)'] === 'CIHSR Staff') {
              role = 'CIHSRStaff';
            } else if (ud['Role (Select One)'] === 'Post graduate Student') {
              role = 'postGraduateStudent';
            }
          } else {
            role = '';
          }
          if (ud['Email Address']) {
            email = ud['Email Address'];
          } else {
            email = '';
          }
          if (ud['Email Address_1']) {
            email1 = ud['Email Address_1'];
          } else {
            email1 = '';
          }
          if (ud['Do you require accommodation assistance?']) {
            if (ud['Do you require accommodation assistance?'] === 'Yes') {
              accomodationAssistance = 'yes';
            } else if (
              ud['Do you require accommodation assistance?'] === 'No'
            ) {
              accomodationAssistance = 'no';
            }
          } else {
            accomodationAssistance = '';
          }

          function isValidDate(date: any) {
            return date instanceof Date && !isNaN(date.getTime());
          }

          if (
            isValidDate(new Date(ud['Expected Date of Arrival (DD-MM-YYYY)']))
          ) {
            // const ms =
            //   (ud['Expected Date of Arrival (DD-MM-YYYY)'] - 25569) * 86400000;
            // arrivalDate = new Date(ms).toISOString();
            arrivalDate = new Date(
              ud['Expected Date of Arrival (DD-MM-YYYY)']
            ).toISOString();
            //console.log(arrivalDate);
          } else {
            arrivalDate = '';
          }
          if (
            isValidDate(
              new Date(ud['Expected Date of Departure (DD-MM -YYYY)'])
            )
          ) {
            // const ms =
            //   (ud['Expected Date of Departure (DD-MM -YYYY)'] - 25569) *
            //   86400000;
            departureDate = new Date(
              ud['Expected Date of Departure (DD-MM -YYYY)']
            ).toISOString();
            //console.log(departureDate);
          } else {
            departureDate = '';
          }
          if (ud['How do you want to make the payment?']) {
            if (
              ud['How do you want to make the payment?'] === 'Bank Transfer'
            ) {
              paymentMode = 'bankTransfer';
            } else if (
              ud['How do you want to make the payment?'] === 'UPI/GPay/PhonePay'
            ) {
              paymentMode = 'upiGPayPhonePay';
            }
          } else {
            paymentMode = '';
          }
          if (ud['Mode of Travel']) {
            if (ud['Mode of Travel'] === 'Air') {
              travelMode = 'air';
            } else if (ud['Mode of Travel'] === 'Train') {
              travelMode = 'train';
            } else if (ud['Mode of Travel'] === 'Bus') {
              travelMode = 'bus';
            } else if (ud['Mode of Travel'] === 'Personal Vehicle') {
              travelMode = 'personalVehicle';
            }
          } else {
            travelMode = '';
          }
          if (ud['Would you like to present a paper or poster?']) {
            if (ud['Would you like to present a paper or poster?'] === 'Yes') {
              presentPosterPaper = 'yes';
            } else if (
              ud['Would you like to present a paper or poster?'] === 'No'
            ) {
              presentPosterPaper = 'no';
            }
          } else {
            presentPosterPaper = '';
          }
          if (ud['Any accessibility needs or medical conditions:']) {
            if (
              ud['Any accessibility needs or medical conditions:'] === 'Yes'
            ) {
              needMedicalHelp = 'yes';
            } else if (
              ud['Any accessibility needs or medical conditions:'] === 'No'
            ) {
              needMedicalHelp = 'no';
            }
          } else {
            needMedicalHelp = '';
          }
          if (ud['Domain (Profession)']) {
            if (ud['Domain (Profession)'] === 'Medicine') {
              profession = 'medicine';
            } else if (ud['Domain (Profession)'] === 'Nursing') {
              profession = 'nursing';
            } else if (ud['Domain (Profession)'] === 'Allied health') {
              profession = 'alliedhealth';
            } else if (ud['Domain (Profession)'] === 'Administration') {
              profession = 'administration';
            }
          } else {
            profession = '';
          }
          if (ud['Please mention any dietary preferences']) {
            if (ud['Please mention any dietary preferences'] === 'Veg') {
              dietaryPreference = 'veg';
            } else if (
              ud['Please mention any dietary preferences'] === 'Non-Veg' ||
              ud['Please mention any dietary preferences'] === 'Non Veg'
            ) {
              dietaryPreference = 'nonveg';
            } else if (
              ud['Please mention any dietary preferences'] === 'Jain'
            ) {
              dietaryPreference = 'jain';
            } else if (
              ud['Please mention any dietary preferences'] ===
              'Diabetic/Low Sodium'
            ) {
              dietaryPreference = 'diabeticLowSodium';
            }
          } else {
            dietaryPreference = '';
          }
          if (ud['Registration Category (inclusive of GST)']) {
            if (
              ud['Registration Category (inclusive of GST)'] ===
              'Consultant - Rs. 2000/-'
            ) {
              registrationCategory = 'consultant';
            } else if (
              ud['Registration Category (inclusive of GST)'] ===
              'Fresh Graduate Medical Officer - Rs. 1000/-'
            ) {
              registrationCategory = 'freshGraduateMedicalOfficer';
            } else if (
              ud['Registration Category (inclusive of GST)'] ===
              'Student: Nursing/Paramedical/Medical - Rs. 500/-'
            ) {
              registrationCategory = 'NursingParaMedStudent';
            } else if (ud['Registration Category (inclusive of GST)'] === '') {
              registrationCategory = 'freeCategory';
            }
          } else {
            registrationCategory = '';
          }
          if (ud['Alternate Contact Number (Emergency Contact)']) {
            alternateContactNumber =
              ud['Alternate Contact Number (Emergency Contact)'];
          } else {
            alternateContactNumber = '';
          }
          if (ud['Emergency Contact (Name and Phone Number)']) {
            emergencyContact = ud['Emergency Contact (Name and Phone Number)'];
          } else {
            emergencyContact = '';
          }
          if (ud["If 'Yes' to the above, title or topic of presentation"]) {
            presentPosterPaperYes =
              ud["If 'Yes' to the above, title or topic of presentation"];
          } else {
            presentPosterPaperYes = '';
          }

          if (ud['Organization Type']) {
            if (ud['Organization Type'] === 'Government') {
              organizationType = 'government';
            } else if (ud['Organization Type'] === 'NGO') {
              organizationType = 'ngo';
            } else if (ud['Organization Type'] === 'Private') {
              organizationType = 'private';
            }
          } else {
            organizationType = '';
          }
          if (ud['State']) {
            state = ud['State'];
          } else {
            state = '';
          }
          if (ud['Emergency Contact (Name and Phone Number)']) {
            emergencyContactNameNumber =
              ud['Emergency Contact (Name and Phone Number)'];
          } else {
            emergencyContactNameNumber = '';
          }

          let registrantData: any = {
            eventId: 'neTBcon2025',
            email: email,
            emial1: email1,
            prefix: prefix,
            registrantFullName: ud['Full Name'],
            gender: gender,
            designation: ud['Designation'],
            profession: profession,
            organization: ud['Organization / Institution'],
            organizationType: organizationType,
            communicationAddress: ud['Communication Address'],
            state: state,
            city: '',
            pincode: '',
            whatsappNumber: ud['WhatsApp Number'],
            alternateContact: alternateContactNumber,
            emergencyContactNumber: emergencyContact,
            requireAccommodationAssistance: accomodationAssistance,
            travelMode: travelMode,
            arrivalDate: arrivalDate,
            departureDate: departureDate,
            dietaryPreferences: dietaryPreference,
            medicalConditions: needMedicalHelp,
            role: role,
            presentPosterPaper: presentPosterPaper,
            presentPosterPaperYes: presentPosterPaperYes,
            registrationCategory: registrationCategory,
            emergencyContact: emergencyContactNameNumber,
            paymentMode: paymentMode,
            bankTransferTransactionId: '0',
            upiUTRNumber: '0',
            registrationStatus: 'pending',
            paymentStatus: 'pending',
            registrationId: '',
            isActive: 'true',
            isDeleted: 'false',
            addedDate: new Date().toISOString(),
            modifiedDate: new Date().toISOString(),
            paymentVerification: ud['Payment Verification'],
          };
          //console.log(registrantData);
          this.dataToUpload.push(registrantData);
          if (this.uploadedData !== null) {
            if (udind === this.uploadedData.length - 1) {
              console.log(this.dataToUpload);
            }
          }
        });
      }
    };

    // Start reading the file
    reader.readAsArrayBuffer(file);
  }

  // You can add a method here to process or save the data later
  async processData() {
    if (this.dataToUpload) {
      console.log('Processing data for submission:', this.dataToUpload);
      // Example: Send this.uploadedData to a backend service
      let loading = await this.loadingCtrl.create({
        message: 'Uploading registrations...',
      });
      await loading.present();
      this.dataToUpload.forEach((dtu: any, dtuind: any) => {
        setTimeout(() => {
          this.dataService
            .addData(dtu)
            .then((resp: any) => {
              console.log(resp);
            })
            .catch((err: any) => {
              console.log(err);
            });
          if (dtuind === this.dataToUpload.length - 1) {
            loading.dismiss();
            Dialog.alert({
              title: 'Data Upload!',
              message: 'Registrants Data uploaded successfully.',
            });
            this.dataToUpload = [];
            this.uploadedData = [];
          }
        }, 1000);
      });
    }
  }
}
