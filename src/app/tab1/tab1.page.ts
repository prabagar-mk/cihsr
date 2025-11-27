import { Component } from '@angular/core';
import { DatabaseServicesService } from '../services/database-services.service';
import { Data } from '@angular/router';
@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {
  
  constructor(private dataService: DatabaseServicesService) {}

  async ionViewDidEnter() {
    this.dataService.getCities().then((res: any) => {
      console.log(res.length);
      console.log("Length: "+res.length);
    }).catch((err: any) => {
      console.log(err);
    });
    
    // this.categoriesData.forEach((dta: any, dtaind: any) => {
    //   let count = 1;
    //   dta.expenseDate = new Date(dta.expenseDate).toISOString();
    //   dta.createdDate = new Date(dta.createdDate).toISOString();
    //   this.dataService
    //     .addData(dta)
    //     .then((res: any) => {
    //       count = count + 1;
    //       console.log(count +":"+ res.id);
    //     })
    //     .catch((err: any) => {
    //       console.log(err);
    //     });
    // });
  }
}
