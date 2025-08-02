import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { ApiService } from './Services/api.service';
import { ChangePassComponent } from './change-pass/change-pass.component';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
           LoginComponent,
           ChangePassComponent,
           FormsModule,
           ReactiveFormsModule,
           CommonModule,
           MatIconModule
          ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'cafeManagement';
  token:any='';
  showLogin:boolean=false;
  showChangePassPopUp:boolean=false;
  listItem=['Dashboard',"Category","Product","Order","Bills","Users"];
  userEmail:any='';
  userRole:any='';
  showProfile:boolean=false;

  constructor(private apiService:ApiService,private router:Router) {

  }
  ngOnInit(){
    this.token = localStorage.getItem('AccessToken');
    this.userEmail=localStorage.getItem('email');
    this.userRole=localStorage.getItem('role');
       if(this.token){
        this.showLogin=true;
        this.router.navigate(['dashboard']);
       }
  }

  openChangePassPopup(){
   this.showChangePassPopUp = !this.showChangePassPopUp;
   console.log("showChangePassPopUp",this.showChangePassPopUp);
  }

  logOut(){
    localStorage.clear();
    this.showLogin=true;
  }

showUserProfile(){
  this.showProfile = !this.showProfile;
}

  showMain(item:any){
   if(item==='Dashboard'){
    this.router.navigate(['dashboard']);
   }
   if(item==='Category'){
      this.router.navigate(['category']);
   }
   if(item==='Product'){
    this.router.navigate(['product']);
   }
   if(item==='Order'){
    this.router.navigate(['order']);
   }
   if(item==='Bills'){
    this.router.navigate(['bill']);
   }
   if(item==='Users'){
    this.router.navigate(['users']);
   }
  }

}
