import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegistrationsListPageRoutingModule } from './registrations-list-routing.module';

import { RegistrationsListPage } from './registrations-list.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RegistrationsListPageRoutingModule
  ],
  declarations: [RegistrationsListPage]
})
export class RegistrationsListPageModule {}
