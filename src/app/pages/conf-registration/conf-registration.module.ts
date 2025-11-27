import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ConfRegistrationPageRoutingModule } from './conf-registration-routing.module';

import { ConfRegistrationPage } from './conf-registration.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    ConfRegistrationPageRoutingModule
  ],
  declarations: [ConfRegistrationPage]
})
export class ConfRegistrationPageModule {}
