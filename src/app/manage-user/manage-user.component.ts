import { Component } from '@angular/core';
import { ApiService } from '../Services/api.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-user',
  imports: [CommonModule,FormsModule],
  templateUrl: './manage-user.component.html',
  styleUrl: './manage-user.component.scss'
})
export class ManageUserComponent {
allUsers:any=[];

  constructor(private apiService: ApiService,private toastr: ToastrService, private router: Router) {
  }

  ngOnInit() {
   this.getAllUsers();
  }

  getAllUsers(){
    this.apiService.getAllUser().subscribe({
      next:(res:any)=>{
        console.log("ress00",Array.isArray(res));
         this.allUsers=res.map((i:any)=>{
            return {...i,status:JSON.parse(i.status)};
         });
         this.toastr.success('All User fetched Successfully!!', );
      },
      error:(err)=>{
        this.toastr.error('Err occur /getAllUsers');
      }

    })
  }

  updateUserStatus(id:any,status:any){
    console.log("StatType",status);
    const temp={
      id:id,
      status:status
    }
    console.log("temp",temp)
    this.apiService.updateUserStatus(temp).subscribe({
      next:(res)=>{
           this.toastr.success('Status Updated Succcesfully!', );
           this.getAllUsers();
      },
      error:(err)=>{
       this.toastr.error('Err occur /updateuserstatus');
      }
    })
  }
}
