import { Component, OnInit } from '@angular/core';
import { LoadingController, MenuController } from '@ionic/angular';
import { DatabaseServicesService } from '../app/services/database-services.service';
import { Storage } from '@ionic/storage-angular';
import { Router } from '@angular/router';

import { Capacitor } from '@capacitor/core';
import { Dialog } from '@capacitor/dialog';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  myPlatform: any;
  constructor(
    public menuCtrl: MenuController,
    private dataService: DatabaseServicesService,
    private loadingCtrl: LoadingController,
    private router: Router,
    private storage: Storage,
  ) {}

  async ngOnInit() {
    await this.storage.create();
    this.myPlatform = Capacitor.getPlatform();
    console.log(this.myPlatform);
  } 

  toggleMenu() {
    this.menuCtrl.toggle(); //Add this method to your button click function
  }

  async logout() {
    this.storage.remove("loggedUser")
    .then(async (lres: any) => {
      await this.storage.clear();
      this.menuCtrl.toggle();
      this.router.navigateByUrl("login");
    }).catch((lerr: any) => {
      console.log(lerr);
    });
  }
}
