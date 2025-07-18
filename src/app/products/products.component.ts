import { ChangeDetectorRef, Component } from '@angular/core';
import { ApiService } from '../Services/api.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-products',
  imports: [FormsModule,CommonModule,MatIconModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {
  productList:any=[];
  product = {
    name: '',
    price: 0,
    description: '',
    categoryId: 0,
  };

  showPopup = false;
  editProduct:any = {
    id: 0,
    name: '',
    price: 0,
    description: '',
    categoryId: 0
  };

  constructor(private apiService: ApiService, private router: Router,private cd: ChangeDetectorRef) {
  }

  ngOnInit() {
    this.getAllProducts();
  }

  getAllProducts() {
    this.apiService.getAllProduct().subscribe({
      next:(res)=>{
       this.productList=res;
      },
      error:(err)=>{
        console.log("Err occu in get All products")
      }
    })
  }

  addProduct() {
    // Call API to save product
    this.apiService.addProduct(this.product).subscribe({
      next: (res) => {
        this.getAllProducts();
        this.product = { name: '',
                         price: 0,
                         description: '',
                         categoryId:0
        };
      },
      error: (err) => {
        console.error("Error adding product", err);
      }
    });
  }

  openEditPopup(product: any) {
    this.editProduct = { ...product }; // clone to avoid mutating original
    this.showPopup = true;
  }

  closePopup() {
    this.showPopup = false;
  }

  updateProduct() {
    this.apiService.updateProduct(this.editProduct).subscribe({
      next: () => {
        console.log("Product updated");
        this.getAllProducts(); // refresh table
        this.closePopup();
      },
      error: (err) => {
        console.error("Update failed", err);
      }
    });
  }


  deleteProduct(id:any){
   this.apiService.deleteProduct(id).subscribe({
    next:(res)=>{
      console.log("Product Deleted",res)
       this.getAllProducts();
    },
    error:(err)=>{
      console.log("Err occur,",err);
    }
   })
  }

  //not working fine
  changeStatus(product:any){
    let data={id:product.id,status:product.status}
    console.log("status",data)
    this.apiService.updateProductStatus(data).subscribe({
      next:(res)=>{
        console.log("product delted",res)

      },
      error:(err)=>{
        console.log("err occured",err)
      }
    })
  }

}
