import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-forget-password',
  imports: [RouterLink , ReactiveFormsModule],
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.css',
})
export class ForgetPasswordComponent {
  private readonly fb =inject(FormBuilder);
  private readonly _AuthService =inject(AuthService);
  private readonly _Router =inject(Router);
  currentStep =signal(1);

  email:FormGroup = this.fb.group({
    email:['',[Validators.required,Validators.email]],
  })

  verificationCode:FormGroup = this.fb.group({
    code:['',[Validators.required]],
  })

  newPassword:FormGroup = this.fb.group({
    password:['',[Validators.required,Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/)]],
  })

  submitEmail():void{
    this._AuthService.sendEmail(this.email.value).subscribe({
      next:(res)=>{
        console.log(res);
        this.currentStep.set(2);
      },
    })
  }

  submitVerificationCode():void{
    this._AuthService.verifyCode(this.verificationCode.value).subscribe({
      next:(res)=>{
        console.log(res);
        this.currentStep.set(3);
      },
    })
  }

  submitNewPassword():void{
    this._AuthService.resetPassword(this.newPassword.value).subscribe({
      next:(res)=>{
        console.log(res);
        this._Router.navigate(['/auth/login']);
      },
    })
  }
  
}

