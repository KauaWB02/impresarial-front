import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonModule],
  template: `
    <section class="welcome">
      <div class="container">
        <h1>Bem-vindo ao Sistema de Gerenciamento Empresarial</h1>
        <p>Comece navegando pelo painel para acessar recursos e configurações.</p>
        <p-button routerLink="/dashboard" label="Ir para Dashboard" class="btn"/>
      </div>
    </section>
  `,
})
export class WelcomeComponent {}
