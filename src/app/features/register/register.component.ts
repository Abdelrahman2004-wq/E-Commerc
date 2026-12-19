import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly _AuthService =inject(AuthService);
  private readonly _Router = inject(Router);
  protected readonly showPassword = signal(false);
  protected readonly showRePassword = signal(false);

//Form Group Register
  registerForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
    password: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/),
      ],
    ],
    rePassword: ['', Validators.required],
  },{validators:this.confirmPassword});

//COnfirm Password  
    confirmPassword(group:AbstractControl){
    const password = group.get("password")?.value;
    const rePassword = group.get("rePassword")?.value;
    if (rePassword !== password && rePassword !== "") {
      group.get("rePassword")?.setErrors({mismatch:true});
      return {mismatch:true};
    }
    else{
      return null;
    }
  }

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  toggleRePassword(): void {
    this.showRePassword.update((v) => !v);
  }

//Sign Up
  signUp(): void {
    if (this.registerForm.valid) {
      console.log(this.registerForm.value);
      this._AuthService.signup(this.registerForm.value).subscribe({
        next:(res)=>{
          console.log(res);
          //Navigate to Login
          this._Router.navigate(["/login"]);
        },
        error:(err)=>{
          console.log(err)
        }
      })
    }
    else{
      this.registerForm.markAllAsTouched();
    }
  }
}