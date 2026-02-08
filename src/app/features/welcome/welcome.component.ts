import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="welcome">
      <div class="container">
        <h1>Bem-vindo ao Sistema de Gerenciamento Empresarial</h1>
        <p>Comece navegando pelo painel para acessar recursos e configurações.</p>
        <a routerLink="/dashboard" class="btn">Ir para Dashboard</a>
      </div>
    </section>
  `,
  styles: [
    `
    .welcome { display:flex; align-items:center; justify-content:center; min-height:70vh; }
    .container { text-align:center; padding:2rem; }
    .btn { display:inline-block; margin-top:1rem; padding:0.6rem 1rem; background:#3f51b5; color:white; border-radius:4px; text-decoration:none; }
    `
  ],
})
export class WelcomeComponent {}
