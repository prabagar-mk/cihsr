import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PrintIndividualBadgePageRoutingModule } from './print-individual-badge-routing.module';

import { PrintIndividualBadgePage } from './print-individual-badge.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PrintIndividualBadgePageRoutingModule
  ],
  declarations: [PrintIndividualBadgePage]
})
export class PrintIndividualBadgePageModule {}
