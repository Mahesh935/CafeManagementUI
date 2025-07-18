import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../Services/api.service';

@Component({
  selector: 'app-change-pass',
  imports: [FormsModule,CommonModule],
  templateUrl: './change-pass.component.html',
  styleUrl: './change-pass.component.scss'
})
export class ChangePassComponent {
 form = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  constructor(private apiService:ApiService) {}

  onChangePassword(formRef: any) {
    if (formRef.valid && this.form.newPassword === this.form.confirmPassword) {
      console.log('Change Password Request:', this.form);
       this.apiService.changePassword(this.form).subscribe({
        next:(res)=>{
           console.log("Password Changed?",res)
        },
        error:(err)=>{
          console.log("error occurd",err);
        }
       })
      formRef.resetForm();
    } else {
      alert('Passwords do not match or form is invalid.');
    }
  }
}
