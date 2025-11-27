import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PrintIndividualBadgePage } from './print-individual-badge.page';

const routes: Routes = [
  {
    path: '',
    component: PrintIndividualBadgePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PrintIndividualBadgePageRoutingModule {}
