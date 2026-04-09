import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css', '../navbar/navbar.css']
})
export class LoginComponent {
  mostrarRegistro = false;
  
  onLogin(event: Event) {
    event.preventDefault();
    alert('Inicio de sesión exitoso');
  }
  
  onRegistro(event: Event) {
    event.preventDefault();
    alert('Registro exitoso');
  }
  
  toggleForm() {
    this.mostrarRegistro = !this.mostrarRegistro;
  }
}
