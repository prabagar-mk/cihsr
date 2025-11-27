import { Component, OnInit, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import {
  DomSanitizer,
  SafeHtml,
  SafeResourceUrl,
} from '@angular/platform-browser';
import JsBarcode from 'jsbarcode';
@Component({
  selector: 'app-print-individual-badge',
  templateUrl: './print-individual-badge.page.html',
  styleUrls: ['./print-individual-badge.page.scss'],
  standalone: false,
})
export class PrintIndividualBadgePage implements OnInit {
  @Input() printHtml: any;
  sanitizedHTML: any;
  constructor(
    public modalController: ModalController,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {}

  async ionViewDidEnter() {
    console.log(this.printHtml);
    JsBarcode('#barcode', this.printHtml.registrationId, {
      format: 'CODE128',
      lineColor: '#fd0404fd',
      width: 2,
      height: 80,
      displayValue: false,
    });
    //this.sanitizedHTML = this.sanitizer.bypassSecurityTrustHtml(this.printHtml);

    setTimeout(() => {
      window.focus();
      window.print();
      this.modalController.dismiss({
        dismissed: true,
        data: 'data',
      });
    }, 2000);
  }

  async closeModal() {
    this.modalController.dismiss({
      dismissed: true,
      data: 'data',
    });
  }
}
