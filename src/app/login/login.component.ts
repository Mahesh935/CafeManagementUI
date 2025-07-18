import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../Services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  standalone:true
})
export class LoginComponent {
 signupForm: FormGroup;
 loginForm: FormGroup;
 forgotForm:FormGroup;
 show:string="Log";

  constructor(private fb: FormBuilder,private apiService:ApiService,private router:Router) {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      contactNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(3)]]
    });
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSignUp() {
    if (this.signupForm.valid) {
      console.log(this.signupForm.value);
       this.apiService.signup(this.signupForm.value).subscribe({
        next:(res:any)=>{
          console.log("Registered Succefully ",res)
        },
        error:(err:any)=>{
         console.log("Errro occured",err)
        }
       })
    }
  }

  onLogin() {
    if (this.loginForm.valid) {
      console.log('Login payload:', this.loginForm.value);
       this.apiService.login(this.loginForm.value).subscribe({
        next:(res:any)=>{

          const token = res.token;
          if (token) {
            localStorage.setItem('AccessToken', token);
            console.log("Token saved successfully:", token);
             this.router.navigate(['/dashboard']);
          } else {
            console.warn("Token not found in parsed message:");
          }
        },
        error:(err:any)=>{
         console.log("Errro occured",err)
        }
       })
    }
  }

  forgotPass(){
    if (this.forgotForm.valid) {
      const payload = this.forgotForm.value;
      console.log("Forgot Password payload:", payload);
      this.apiService.forgotPass(this.forgotForm.value).subscribe({
        next:(res:any)=>{
          console.log("Pass Send Succefully to mail",res)
        },
        error:(err:any)=>{
         console.log("Errro occured",err)
        }
       })
    }
  }
}
