import { Component } from '@angular/core';
import { ApiService } from '../Services/api.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BillViewProductsComponent } from "../bill-view-products/bill-view-products.component";
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-bills',
  imports: [CommonModule, BillViewProductsComponent],
  templateUrl: './bills.component.html',
  styleUrl: './bills.component.scss'
})
export class BillsComponent {

  billList:any=[];
  products:any;
  showPopUp:boolean=false;

  constructor(private apiService: ApiService, private router: Router) {
  }

  ngOnInit() {
   this.getAllBills();
  }

  getAllBills() {
    this.apiService.getBills().subscribe({
      next:(res:any)=>{
        this.billList=res;
      },
      error:(err)=>{
        console.log("Err occur in get All products")
      }
    })
  }

  viewProducts(products:any){
   this.products = JSON.parse(products);
   console.log("order products ",this.products);
   this.showPopUp = true;
  }

  closePopUp(ev:Event){
    this.showPopUp=false;
  }

  deleteBill(id:any){
    this.apiService.deleteBill(id).subscribe({
      next:(res)=>{
       console.log("Delete Successfully",res);
       this.getAllBills();
      },
      error:(err)=>{
    console.log("Err ocuur during deleteBill",err)
      }
    })
  }

  downloadPdf(data:any){
    const temp={
      "name": data.name,
      "email": data.email,
      "paymentMethod": data.paymentMethod,
      "fileName": data.name,
      "contactNumber": data.contactNumber,
      "productDetails": data.productDetails,
      "totalAmount":data.total,
      "uuid":data.uuid
    }
    console.log("temp-Pdf",temp)
    this.apiService.getPdf(temp).subscribe({
      next:(res)=>{
          console.log(res)
          const blob = new Blob([res], { type: 'application/pdf' });
          saveAs(blob, `${data.uuid}.pdf`);
      },
      error:(err)=>{
        console.log("Err occur at getpdf",err)
      }
    })
  }

}
