import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ConferenceReportPage } from './conference-report.page';

const routes: Routes = [
  {
    path: '',
    component: ConferenceReportPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ConferenceReportPageRoutingModule {}
