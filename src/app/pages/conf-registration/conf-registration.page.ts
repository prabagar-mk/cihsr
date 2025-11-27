import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import {
  LoadingController,
  ToastController,
  AlertController,
} from '@ionic/angular';
import { Router } from '@angular/router';
import { DatabaseServicesService } from '../../services/database-services.service';
import { Storage } from '@ionic/storage-angular';
import { Observable } from 'rxjs';

import { Dialog } from '@capacitor/dialog';
@Component({
  selector: 'app-conf-registration',
  templateUrl: './conf-registration.page.html',
  styleUrls: ['./conf-registration.page.scss'],
  standalone: false,
})
export class ConfRegistrationPage implements OnInit {
  registrationForm: FormGroup = new FormGroup({});
  showCardOne = true;
  showCardTwo = false;
  showCardThree = false;
  showCardFour = false;
  showCardFive = false;
  showCardSix = false;
  showCardSeven = false;
  showCardEight = false;
  showCardNine = false;
  showSubmitButton = false;
  states: any = [
    {
      key: 'AN',
      name: 'Andaman and Nicobar Islands',
    },
    {
      key: 'AP',
      name: 'Andhra Pradesh',
    },
    {
      key: 'AR',
      name: 'Arunachal Pradesh',
    },
    {
      key: 'AS',
      name: 'Assam',
    },
    {
      key: 'BR',
      name: 'Bihar',
    },
    {
      key: 'CG',
      name: 'Chandigarh',
    },
    {
      key: 'CH',
      name: 'Chhattisgarh',
    },
    {
      key: 'DH',
      name: 'Dadra and Nagar Haveli',
    },
    {
      key: 'DD',
      name: 'Daman and Diu',
    },
    {
      key: 'DL',
      name: 'Delhi',
    },
    {
      key: 'GA',
      name: 'Goa',
    },
    {
      key: 'GJ',
      name: 'Gujarat',
    },
    {
      key: 'HR',
      name: 'Haryana',
    },
    {
      key: 'HP',
      name: 'Himachal Pradesh',
    },
    {
      key: 'JK',
      name: 'Jammu and Kashmir',
    },
    {
      key: 'JH',
      name: 'Jharkhand',
    },
    {
      key: 'KA',
      name: 'Karnataka',
    },
    {
      key: 'KL',
      name: 'Kerala',
    },
    {
      key: 'LD',
      name: 'Lakshadweep',
    },
    {
      key: 'MP',
      name: 'Madhya Pradesh',
    },
    {
      key: 'MH',
      name: 'Maharashtra',
    },
    {
      key: 'MN',
      name: 'Manipur',
    },
    {
      key: 'ML',
      name: 'Meghalaya',
    },
    {
      key: 'MZ',
      name: 'Mizoram',
    },
    {
      key: 'NL',
      name: 'Nagaland',
    },
    {
      key: 'OR',
      name: 'Odisha',
    },
    {
      key: 'PY',
      name: 'Puducherry',
    },
    {
      key: 'PB',
      name: 'Punjab',
    },
    {
      key: 'RJ',
      name: 'Rajasthan',
    },
    {
      key: 'SK',
      name: 'Sikkim',
    },
    {
      key: 'TN',
      name: 'Tamil Nadu',
    },
    {
      key: 'TS',
      name: 'Telangana',
    },
    {
      key: 'TR',
      name: 'Tripura',
    },
    {
      key: 'UK',
      name: 'Uttar Pradesh',
    },
    {
      key: 'UP',
      name: 'Uttarakhand',
    },
    {
      key: 'WB',
      name: 'West Bengal',
    },
  ];
  constructor(
    private fb: FormBuilder,
    private dataService: DatabaseServicesService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private router: Router,
    private storage: Storage
  ) {}

  ngOnInit() {
    this.storage.create();
    this.registrationForm = this.fb.group({
      eventId: ['neTBcon2025'],
      email: ['', [Validators.required, Validators.email]],
      prefix: [''],
      registrantFullName: ['', [Validators.required]],
      gender: ['', [Validators.required]],
      designation: ['', [Validators.required]],
      profession: ['', [Validators.required]],
      organization: ['', [Validators.required]],
      organizationType: ['', [Validators.required]],
      communicationAddress: ['', [Validators.required]],
      state: ['', [Validators.required]],
      city: [''],
      pincode: ['', [Validators.minLength(6), Validators.maxLength(6)]],
      whatsappNumber: [
        '',
        [Validators.required, Validators.minLength(6), Validators.maxLength(6)],
      ],
      alternateContact: [''],
      requireAccommodationAssistance: ['', [Validators.required]],
      travelMode: ['', [Validators.required]],
      arrivalDate: ['', [Validators.required]],
      departureDate: ['', [Validators.required]],
      dietaryPreferences: ['', [Validators.required]],
      medicalConditions: [''],
      role: ['', [Validators.required]],
      presentPosterPaper: ['', [Validators.required]],
      presentPosterPaperYes: [''],
      registrationCategory: ['freeCategory', [Validators.required]],
      paymentMode: ['other', [Validators.required]],
      bankTransferTransactionId: ['0'],
      upiUTRNumber: ['0'],
      registrationStatus: ['pending'],
      paymentStatus: ['pending'],
      registrationId: [''],
      isActive: ['true'],
      isDeleted: ['false'],
      addedDate: [new Date().toISOString()],
      modifiedDate: [new Date().toISOString()],
    });
  }

  async nextOne() {
    if (
      this.registrationForm.controls['email'].untouched ||
      this.registrationForm.controls['email'].errors
    ) {
      Dialog.alert({
        title: 'Email error',
        message: 'Kindly enter a valid email id.',
      });
    } else {
      let loading = await this.loadingCtrl.create({
        message: 'Checking your email',
      });
      await loading.present();
      this.dataService
        .getRegistrantWithEmail(this.registrationForm.controls['email'].value)
        .then(async (docs) => {
          if (docs && docs.docs && docs.docs.length > 0) {
            await loading.dismiss();
            Dialog.alert({
              title: 'Email',
              message:
                'Registration already available for this email: ' +
                this.registrationForm.controls['email'].value,
            });
          } else {
            await loading.dismiss();
            this.showCardOne = false;
            this.showCardTwo = true;
            this.showCardThree = false;
            this.showCardFour = false;
            this.showCardFive = false;
            this.showCardSix = false;
            this.showCardSeven = false;
            this.showCardEight = false;
            this.showCardNine = false;
            this.showSubmitButton = false;
          }
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }
  async nextTwo() {
    this.showCardOne = false;
    this.showCardTwo = false;
    this.showCardThree = true;
    this.showCardFour = false;
    this.showCardFive = false;
    this.showCardSix = false;
    this.showCardSeven = false;
    this.showCardEight = false;
    this.showCardNine = false;
    this.showSubmitButton = false;
  }
  async nextThree() {
    this.showCardOne = false;
    this.showCardTwo = false;
    this.showCardThree = false;
    this.showCardFour = true;
    this.showCardFive = false;
    this.showCardSix = false;
    this.showCardSeven = false;
    this.showCardEight = false;
    this.showCardNine = false;
    this.showSubmitButton = false;
  }
  async nextFour() {
    this.showCardOne = false;
    this.showCardTwo = false;
    this.showCardThree = false;
    this.showCardFour = false;
    this.showCardFive = true;
    this.showCardSix = false;
    this.showCardSeven = false;
    this.showCardEight = false;
    this.showCardNine = false;
    this.showSubmitButton = false;
  }
  async nextFive() {
    this.showCardOne = false;
    this.showCardTwo = false;
    this.showCardThree = false;
    this.showCardFour = false;
    this.showCardFive = false;
    this.showCardSix = true;
    this.showCardSeven = false;
    this.showCardEight = false;
    this.showCardNine = false;
    this.showSubmitButton = false;
  }
  async nextSix() {
    if (
      this.registrationForm.controls['role'].value === 'sponsor' ||
      this.registrationForm.controls['role'].value === 'programOrganizer' ||
      this.registrationForm.controls['role'].value === 'CIHSRStaff'
    ) {
      this.showSubmitButton = true;
    } else {
      this.showCardOne = false;
      this.showCardTwo = false;
      this.showCardThree = false;
      this.showCardFour = false;
      this.showCardFive = false;
      this.showCardSix = false;
      this.showCardSeven = true;
      this.showCardEight = false;
      this.showCardNine = false;
      this.showSubmitButton = true;
    }
  }
  async nextSeven() {
    if (
      this.registrationForm.controls['paymentMode'].value === 'bankTransfer'
    ) {
      this.showCardOne = false;
      this.showCardTwo = false;
      this.showCardThree = false;
      this.showCardFour = false;
      this.showCardFive = false;
      this.showCardSix = false;
      this.showCardSeven = false;
      this.showCardEight = true;
      this.showCardNine = false;
      this.showSubmitButton = false;
    } else if (
      this.registrationForm.controls['paymentMode'].value === 'upiGPayPhonePay'
    ) {
      this.showCardOne = false;
      this.showCardTwo = false;
      this.showCardThree = false;
      this.showCardFour = false;
      this.showCardFive = false;
      this.showCardSix = false;
      this.showCardSeven = false;
      this.showCardEight = false;
      this.showCardNine = true;
      this.showSubmitButton = false;
    }
  }
  // async nextEight() {
  //   this.showCardOne = false;
  //   this.showCardTwo = false;
  //   this.showCardThree = false;
  //   this.showCardFour = false;
  //   this.showCardFive = false;
  //   this.showCardSix = false;
  //   this.showCardSeven = false;
  //   this.showCardEight = false;
  //   this.showCardNine = true;
  //   this.showSubmitButton = false;
  // }

  async backTwo() {
    this.showCardOne = true;
    this.showCardTwo = false;
    this.showCardThree = false;
    this.showCardFour = false;
    this.showCardFive = false;
    this.showCardSix = false;
    this.showCardSeven = false;
    this.showCardEight = false;
    this.showCardNine = false;
  }
  async backThree() {
    this.showCardOne = false;
    this.showCardTwo = true;
    this.showCardThree = false;
    this.showCardFour = false;
    this.showCardFive = false;
    this.showCardSix = false;
    this.showCardSeven = false;
    this.showCardEight = false;
    this.showCardNine = false;
  }
  async backFour() {
    this.showCardOne = false;
    this.showCardTwo = false;
    this.showCardThree = true;
    this.showCardFour = false;
    this.showCardFive = false;
    this.showCardSix = false;
    this.showCardSeven = false;
    this.showCardEight = false;
    this.showCardNine = false;
  }
  async backFive() {
    this.showCardOne = false;
    this.showCardTwo = false;
    this.showCardThree = false;
    this.showCardFour = true;
    this.showCardFive = false;
    this.showCardSix = false;
    this.showCardSeven = false;
    this.showCardEight = false;
    this.showCardNine = false;
  }
  async backSix() {
    this.showCardOne = false;
    this.showCardTwo = false;
    this.showCardThree = false;
    this.showCardFour = false;
    this.showCardFive = true;
    this.showCardSix = false;
    this.showCardSeven = false;
    this.showCardEight = false;
    this.showCardNine = false;
  }
  async backSeven() {
    this.showCardOne = false;
    this.showCardTwo = false;
    this.showCardThree = false;
    this.showCardFour = false;
    this.showCardFive = false;
    this.showCardSix = true;
    this.showCardSeven = false;
    this.showCardEight = false;
    this.showCardNine = false;
  }
  async backEight() {
    this.showCardOne = false;
    this.showCardTwo = false;
    this.showCardThree = false;
    this.showCardFour = false;
    this.showCardFive = false;
    this.showCardSix = false;
    this.showCardSeven = true;
    this.showCardEight = false;
    this.showCardNine = false;
  }
  async backNine() {
    this.showCardOne = false;
    this.showCardTwo = false;
    this.showCardThree = false;
    this.showCardFour = false;
    this.showCardFive = false;
    this.showCardSix = false;
    this.showCardSeven = false;
    this.showCardEight = true;
    this.showCardNine = false;
  }

  async clearForm() {
    this.registrationForm.reset();
    this.showCardOne = true;
    this.showCardTwo = false;
    this.showCardThree = false;
    this.showCardFour = false;
    this.showCardFive = false;
    this.showCardSix = false;
    this.showCardSeven = false;
    this.showCardEight = false;
    this.showCardNine = false;
    this.showSubmitButton = false;
  }

  async submitRegistration() {
    this.registrationForm.controls['eventId'].setValue('neTBcon2025');
    //this.registrationForm.controls['registrationCategory'].setValue('freeCategory');
    this.registrationForm.controls['paymentMode'].setValue('other');
    this.registrationForm.controls['bankTransferTransactionId'].setValue('0');
    this.registrationForm.controls['upiUTRNumber'].setValue('0');
    this.registrationForm.controls['isActive'].setValue('true');
    this.registrationForm.controls['isDeleted'].setValue('false');
    this.registrationForm.controls['paymentStatus'].setValue('pending');
    this.registrationForm.controls['addedDate'].setValue(new Date().toISOString());
    this.registrationForm.controls['modifiedDate'].setValue(new Date().toISOString());
    this.registrationForm.controls['registrationStatus'].setValue('pending');    
    console.log(this.registrationForm.value);
    let loading = await this.loadingCtrl.create({
        message: 'Sending your registration to the Admin.',
      });
      await loading.present();
    this.dataService.addData(this.registrationForm.value)
    .then(async (resp: any) => {
      console.log(resp);
      await loading.dismiss();
      Dialog.alert({
        title: "Success",
        message: "Your registration is sent to admin for payment verification. You will receive the confirmation and the REGISTRATION ID from CIHSR shortly"
      });
      this.clearForm();
    }).catch(async (err: any) => {
      console.log(err);
      await loading.dismiss();
      Dialog.alert({
        title: "Technical  Error",
        message: "Unexpected Technical error occured. Kindly try after sometime or contact the CIHSR Admin."
      });
    });
  }
}
