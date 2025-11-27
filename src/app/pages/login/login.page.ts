import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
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
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {
  registerForm: FormGroup = new FormGroup({});
  loginForm: FormGroup = new FormGroup({});
  registrationMsg: any = '';
  @ViewChild('flipcontainer', { static: false })
  flipcontainer!: ElementRef;
  loggedUser: any;
  constructor(
    private fb: FormBuilder,
    private dataService: DatabaseServicesService,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
    private router: Router,
    private storage: Storage
  ) {}

  async ngOnInit() {
    
    this.registerForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.pattern('[a-zA-Z ]*')]],
      gender: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: [
        '',
        [
          Validators.compose([
            Validators.required,
            Validators.minLength(10),
            Validators.maxLength(10),
            Validators.pattern('[0-9]*'),
          ]),
        ],
      ],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });

    await this.storage.create();
  }

  async ionViewDidEnter() {
    this.storage
      .get('loggedUser')
      .then((lres) => {
        console.log(lres);
        if (lres && lres.fullName) {
          this.router.navigateByUrl('registrations-list');
        } else {
          //No local user found
        }
      })
      .catch((lerr) => {
        console.log(lerr);
      });
  }

  async login() {
    console.log(this.loginForm.value);
    let loading = await this.loadingCtrl.create({
      message: 'Validating your credentials..',
    });
    await loading.present();
    this.dataService
      .signIn(
        this.loginForm.controls['email'].value,
        this.loginForm.controls['password'].value
      )
      .then((user: any) => {
        console.log(user);
        if (user === 'Firebase: Error (auth/invalid-credential).') {
          loading.dismiss();
          Dialog.alert({
            title: 'Invalid Credential',
            message:
              'Kindly check the user is registered and enter the valid username and password.',
          });
        } else {
          this.dataService
            .fetchUser(user.uid)
            .then((resp: any) => {
              console.log(resp);
              resp.docs.forEach(async (doc: any) => {
                // doc.data() is never undefined for query doc snapshots
                await this.storage.set('loggedUser', doc.data());
                this.router.navigateByUrl("registrations-list");
              });
              loading.dismiss();
            })
            .catch((err: any) => {
              loading.dismiss();
              console.log(err);
            });
        }
      })
      .catch((error: any) => {
        loading.dismiss();
        console.log(error);
      });
  }

  async toggleRegister() {
    this.flipcontainer.nativeElement.classList.toggle('flip');
  }

  async register() {
    console.log(this.registerForm.value);
    let loading = await this.loadingCtrl.create({
      message: 'Registering new user..',
    });
    await loading.present();
    this.dataService
      .signUp(this.registerForm.value)
      .then((user: any) => {
        console.log(user);
        if (user.uid) {
          const userData = this.registerForm.value;
          userData.addedDate = new Date().toISOString();
          userData.modifiedDate = new Date().toISOString();
          userData.isActive = true;
          userData.isDeleted = false;
          userData.userAuthId = user.uid;
          userData.accessToken = user.stsTokenManager.accessToken;
          userData.refreshToken = user.stsTokenManager.refreshToken;
          this.dataService
            .addRegisteredUser(userData)
            .then((urres: any) => {
              //console.log(urres.id);
              loading.dismiss();
              Dialog.alert({
                title: 'User Registered',
                message: 'User Registered successfully.',
              });
              this.registerForm.reset();
              this.toggleRegister();
            })
            .catch((urerr: any) => {
              loading.dismiss();
              console.log(urerr);
            });
        } else if (user === 'Firebase: Error (auth/email-already-in-use).') {
          loading.dismiss();
          Dialog.alert({
            title: 'Email already registered',
            message:
              'Please note an user is already registered with the same email. Kindly use another email or simply login using the email and the password.',
          });
        }
      })
      .catch((error: any) => {
        console.log(error);
        loading.dismiss();
        Dialog.alert({
          title: 'Technical Error',
          message:
            'Technical error occured. Kindly try again after sometime / contact support.',
        });
      });
  }

  async sendPasswordReset() {}
}
