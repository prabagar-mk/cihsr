import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PrintCertificatePage } from './print-certificate.page';

const routes: Routes = [
  {
    path: '',
    component: PrintCertificatePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PrintCertificatePageRoutingModule {}
