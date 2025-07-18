import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router:Router) { }
  
  isAuthenticated():boolean{
    const token=localStorage.getItem('AccessToken');
    if(!token){
      console.log("NoToken in local storage");
      this.router.navigate(['login']);
      return false;
    }else{
     return true;
    }
  }
}
