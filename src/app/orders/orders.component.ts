import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef, Component } from '@angular/core';
import { ApiService } from '../Services/api.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orders',
  imports: [CommonModule,FormsModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent {
  categoryData: any = [];
  products: any = [];
  selectedProduct:any=[];

  name:string='';
  email:string='';
  contactNumber:string=''
  paymentMethod:string='';

  price:number=0;
  quantity:number=0;
  total:number=0;
  productList:any=[];


  constructor(private apiService: ApiService, private router: Router, private cd: ChangeDetectorRef) {
  }

  ngOnInit() {
    this.getAllCategory();

  }

  getAllCategory() {
    this.apiService.getAllcategory().subscribe({
      next: (res) => {
        this.categoryData = res;
        console.log("Categories", res);
      },
      error: (err) => {
        console.log("error ocured in getAllcaegory", err)
      }
    })
  }

  onCategoryChange(ev: Event) {
    const selectedCategoryId = Number((ev.target as HTMLSelectElement).value);
    this.apiService.getProductByCategoryId(selectedCategoryId).subscribe({
      next: (res) => {
        this.products = JSON.parse(res);
        console.log("type", Array.isArray(this.products));
      },
      error: (err) => {
        console.log("Err occur getProductByCategory", err)
      }
    })
  }

  onProductSelect(){
    console.log("this.selectedProduct.price",this.selectedProduct);
    this.price=this.selectedProduct.price;
    this.quantity=1;
    this.total=0;
  }
  onQuantityChange(ev:Event){
     const tempquant =Number((ev.target as HTMLSelectElement).value);
     this.quantity = tempquant;
     this.total = this.price*this.quantity;
  }


  addProductToList(){
    const temp ={
      name:this.selectedProduct.name,
      category:this.products[0].categoryName,
      price:this.price,
      quantity:this.quantity,
      total:this.total
    }
   this.productList.push(temp)
  }

  submitBill(){
   let totalAmount=0;
   this.productList.forEach((i:any) => {
      totalAmount += i.total;
   });
console.log("total",totalAmount);
   const temp={
  "name": this.name,
  "email": this.email,
  "paymentMethod": this.paymentMethod,
  "fileName": "XYZ",
  "contactNumber": this.contactNumber,
  "productDetails":this.productList,
  "totalAmount": totalAmount
}

    this.apiService.generateReport(temp).subscribe({
      next:(res)=>{
       console.log("generateReport res",res);
      },
      error:(err)=>{
        console.log("err ocuur generateReport",err)
      }
    })
  }
}
