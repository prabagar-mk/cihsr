import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PrintCertificatePageRoutingModule } from './print-certificate-routing.module';

import { PrintCertificatePage } from './print-certificate.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PrintCertificatePageRoutingModule
  ],
  declarations: [PrintCertificatePage]
})
export class PrintCertificatePageModule {}
