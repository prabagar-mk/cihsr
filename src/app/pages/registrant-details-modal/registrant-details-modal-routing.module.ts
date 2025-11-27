import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RegistrantDetailsModalPage } from './registrant-details-modal.page';

const routes: Routes = [
  {
    path: '',
    component: RegistrantDetailsModalPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RegistrantDetailsModalPageRoutingModule {}
