import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ConfRegistrationPage } from './conf-registration.page';

const routes: Routes = [
  {
    path: '',
    component: ConfRegistrationPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ConfRegistrationPageRoutingModule {}
