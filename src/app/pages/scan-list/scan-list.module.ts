import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ScanListPageRoutingModule } from './scan-list-routing.module';

import { ScanListPage } from './scan-list.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ScanListPageRoutingModule
  ],
  declarations: [ScanListPage]
})
export class ScanListPageModule {}
