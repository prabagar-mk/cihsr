import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NewRegistrationPageRoutingModule } from './new-registration-routing.module';

import { NewRegistrationPage } from './new-registration.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NewRegistrationPageRoutingModule
  ],
  declarations: [NewRegistrationPage]
})
export class NewRegistrationPageModule {}
