import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  email: string = '';
  password: string = '';
  error: string = '';

  onSubmit() {
    if (this.email === 'admin@admin.com' && this.password === '1234') {
      alert('Login correcto');
      this.error = '';
    } else {
      this.error = 'Credenciales incorrectas';
    }
  }
}
