import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  // {
  //   path: '',
  //   loadChildren: () => import('./pages/conf-registration/conf-registration.module').then( m => m.ConfRegistrationPageModule)  
  // },
  {
    path: '',
    loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule)  
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'new-registration',
    loadChildren: () => import('./pages/new-registration/new-registration.module').then( m => m.NewRegistrationPageModule)
  },
  {
    path: 'registrations-list',
    loadChildren: () => import('./pages/registrations-list/registrations-list.module').then( m => m.RegistrationsListPageModule)
  },
  {
    path: 'reports',
    loadChildren: () => import('./pages/reports/reports.module').then( m => m.ReportsPageModule)
  },
  {
    path: 'conf-registration',
    loadChildren: () => import('./pages/conf-registration/conf-registration.module').then( m => m.ConfRegistrationPageModule)
  },
  {
    path: 'registrant-details-modal',
    loadChildren: () => import('./pages/registrant-details-modal/registrant-details-modal.module').then( m => m.RegistrantDetailsModalPageModule)
  },
  {
    path: 'scan-code',
    loadChildren: () => import('./pages/scan-code/scan-code.module').then( m => m.ScanCodePageModule)
  },
  {
    path: 'print-badge',
    loadChildren: () => import('./pages/print-badge/print-badge.module').then( m => m.PrintBadgePageModule)
  },
  {
    path: 'print-certificate',
    loadChildren: () => import('./pages/print-certificate/print-certificate.module').then( m => m.PrintCertificatePageModule)
  },
  {
    path: 'print-individual-badge',
    loadChildren: () => import('./pages/print-individual-badge/print-individual-badge.module').then( m => m.PrintIndividualBadgePageModule)
  },
  {
    path: 'scan-list',
    loadChildren: () => import('./pages/scan-list/scan-list.module').then( m => m.ScanListPageModule)
  },
  {
    path: 'conference-report',
    loadChildren: () => import('./pages/conference-report/conference-report.module').then( m => m.ConferenceReportPageModule)
  },
  {
    path: 'upload-data',
    loadChildren: () => import('./pages/upload-data/upload-data.module').then( m => m.UploadDataPageModule)
  },
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
