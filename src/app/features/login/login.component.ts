import { Component, inject, signal, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/auth/services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly _AuthService =inject(AuthService);
  private readonly _Router = inject(Router);
  private readonly _PlatformId = inject(PLATFORM_ID);
  protected showPassword = signal(false);

//FormGroup Login  
  loginForm:FormGroup = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [
      '',
      [
        Validators.required,
        Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/),
      ]],
  });



//Show Password  
  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

//Login
  signIn(): void {
  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    return;
  }

  const payload = {
    email: this.loginForm.value.email?.trim(),
    password: this.loginForm.value.password,
  };

  this._AuthService.signIn(payload).subscribe({
    next: (res) => {
      console.log(res);
      if (isPlatformBrowser(this._PlatformId)) {
        localStorage.setItem('userToken', res.token);
        localStorage.setItem('userData', JSON.stringify(res.user));
        this._AuthService.userLogged.set(true);
      }
      this._Router.navigate(['/home']);
    },
  });
}

}

