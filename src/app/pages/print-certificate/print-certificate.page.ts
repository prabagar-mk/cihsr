import { Component, OnInit, ViewChild } from '@angular/core';
import { DatabaseServicesService } from '../../services/database-services.service';
import {
  LoadingController,
  ToastController,
  AlertController
} from '@ionic/angular';
import { Storage } from '@ionic/storage-angular';
import { Router } from '@angular/router';

import { Capacitor } from '@capacitor/core';
import { Dialog } from '@capacitor/dialog';

@Component({
  selector: 'app-print-certificate',
  templateUrl: './print-certificate.page.html',
  styleUrls: ['./print-certificate.page.scss'],
  standalone: false
})
export class PrintCertificatePage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
