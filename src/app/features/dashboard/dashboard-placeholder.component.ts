import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard-placeholder',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section style="padding:2rem; text-align:center">
      <h2>Dashboard (em breve)</h2>
      <p>O painel será implementado aqui. Volte mais tarde.</p>
    </section>
  `,
})
export class DashboardPlaceholderComponent implements OnInit {
  public testando: string = '';

  ngOnInit(): void {
    this.testando = 'Teste';
  }
}
