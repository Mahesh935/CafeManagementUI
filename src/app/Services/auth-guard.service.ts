import { AuthService } from './auth.service';
import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardService {

  constructor(private router:Router,private auth:AuthService) { }

  canActivate(route:ActivatedRouteSnapshot){
    let expectedRoleArray =route.data;
    expectedRoleArray = expectedRoleArray['expectedRole'];

   let token = localStorage.getItem('AccessToken');
   let tokenPayload:any;

  try {
    if (token) {
        tokenPayload = jwtDecode(token);
        console.log('Decoded JWT:', tokenPayload);
        console.log('Email:', tokenPayload.sub);
        console.log('Role:', tokenPayload.role);
        localStorage.setItem('email',tokenPayload.sub);
        localStorage.setItem('role',tokenPayload.role);

      } else {
        console.warn('No token found in localStorage');
      }
    } catch (error) {
      console.error('Invalid or expired token', error);
      localStorage.clear();
    }
    let expectedRole='';

    for(let i=0;i<expectedRoleArray['length'];i++){
       if(expectedRoleArray[i]==tokenPayload['role']){
        expectedRole=tokenPayload['role'];
       }
    }
    if(tokenPayload.role=='user' ||tokenPayload.role=='admin'){
      if(this.auth.isAuthenticated() && tokenPayload.role ==expectedRole){
       return true;
      }
      this.router.navigate(['/dashboard']);
      return false;
    }
    this.router.navigate(['/login']);
    localStorage.clear();
    return false;

  }

}
