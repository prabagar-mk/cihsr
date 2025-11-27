import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PrintBadgePageRoutingModule } from './print-badge-routing.module';

import { PrintBadgePage } from './print-badge.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PrintBadgePageRoutingModule
  ],
  declarations: [PrintBadgePage]
})
export class PrintBadgePageModule {}
