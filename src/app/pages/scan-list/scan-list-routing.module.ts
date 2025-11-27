import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ScanListPage } from './scan-list.page';

const routes: Routes = [
  {
    path: '',
    component: ScanListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ScanListPageRoutingModule {}
