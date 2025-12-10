import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { UserListComponent } from './components/user-list/user-list'; // ⬅️ Importar componente

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, UserListComponent], // ⬅️ Usar UserListComponent
  template: `
    <div class="container">
      <app-user-list></app-user-list>
    </div>
  `, // Usamos template inline para simplicidad
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'user-manager-app';
}