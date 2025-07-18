import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef, Component } from '@angular/core';
import { ApiService } from '../Services/api.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-category',
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.scss'
})
export class CategoryComponent {
  categoryData: any = [];
  filterText = '';
  newCategoryName: string = ''
  temp:any=[];
  showEditPopup:boolean=false;
  editCategoryId:number=0;
  editCategoryName:any='';

  constructor(private apiService: ApiService, private router: Router,private cd: ChangeDetectorRef) {
  }

  ngOnInit() {
    this.getAllCategory();
  }

  getAllCategory() {
    this.apiService.getAllcategory().subscribe({
      next: (res) => {
        this.categoryData = res;
        this.temp=res;
        console.log("Categories", res);
      },
      error: (err) => {
        console.log("error ocured in getAllcaegory", err)
      }
    })
  }

  addCategory() {
    let newCatdata = {
      name: this.newCategoryName
    }
    this.apiService.addCategory(newCatdata).subscribe({
      next: (res) => {
        console.log("category addded", res);
        this.getAllCategory();
        this.cd.detectChanges();
        this.newCategoryName='';
      },
      error: (err) => {
        console.log("Err Occured in adding category", err)
      }
    })
  }

  filterCat(){
    if(this.filterText){
      this.categoryData = this.temp.filter((item:any)=>item.name.includes(this.filterText));
    }
    else{
      this.categoryData=this.temp;
    }
  }

 openEditPopup(category: any) {
  this.editCategoryId = category.id;
  this.editCategoryName = category.name;
  this.showEditPopup = true;
}

// Save the updated category
saveCategory() {
  const updated = {
    id: this.editCategoryId,
    name: this.editCategoryName
  };

  this.apiService.updateCategory(updated).subscribe({
    next: (res) => {
      this.getAllCategory();
      this.showEditPopup = false;
    },
    error: (err) => {
      console.log("Error updating category", err);
    }
  });
}
}


