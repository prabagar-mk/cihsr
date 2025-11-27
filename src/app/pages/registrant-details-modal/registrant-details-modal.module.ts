import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegistrantDetailsModalPageRoutingModule } from './registrant-details-modal-routing.module';

import { RegistrantDetailsModalPage } from './registrant-details-modal.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RegistrantDetailsModalPageRoutingModule
  ],
  declarations: [RegistrantDetailsModalPage]
})
export class RegistrantDetailsModalPageModule {}
