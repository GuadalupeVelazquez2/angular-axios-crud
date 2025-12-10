import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { UserService, User } from '../../services/user';
import { FormsModule } from '@angular/forms'; // ⬅️ NECESARIO para [(ngModel)]

@Component({
  selector: 'app-user-form',
  standalone: true, // ⬅️ Paso 1: Componente Standalone
  imports: [FormsModule], // ⬅️ Paso 2: Importar FormsModule
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css']
})
export class UserFormComponent implements OnChanges {
  // Input para recibir los datos del usuario a editar
  @Input() currentUser: User | null = null;
  // Output para notificar al componente padre que la operación ha terminado
  @Output() userSaved = new EventEmitter<void>();

  // El modelo ahora usa los campos de la interfaz User (name, email)
  userModel: Partial<User> = {};
  isEditing = false;

  constructor(private userService: UserService) {}

  // Se ejecuta cuando el Input (currentUser) cambia
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['currentUser'] && changes['currentUser'].currentValue) {
      // Si se recibe un usuario, se llena el formulario para edición
      this.userModel = { ...this.currentUser! };
      this.isEditing = true;
    } else {
      // Si no hay usuario, se prepara el formulario para creación
      this.resetForm();
    }
  }

  // Maneja el envío del formulario
  async onSubmit() {
    // ⬅️ Paso 3: Verificamos 'name' y 'email'
    if (!this.userModel.name || !this.userModel.email) {
      alert('Por favor, complete el Nombre y Email.');
      return;
    }

    try {
      if (this.isEditing && this.userModel.id) {
        // Lógica de Actualización (UPDATE)
        await this.userService.updateUser(this.userModel.id, this.userModel);
        alert(`Usuario ID ${this.userModel.id} actualizado (simulado en JSONPlaceholder).`);
      } else {
        // Lógica de Creación (CREATE)
        await this.userService.createUser(this.userModel as any);
        alert('Usuario creado (simulado en JSONPlaceholder).');
      }

      this.userSaved.emit(); // Notifica al componente padre
      this.resetForm();
    } catch (error) {
      alert('Error en la operación. Consulte la consola.');
      console.error(error);
    }
  }

  resetForm() {
    this.userModel = {};
    this.isEditing = false;
  }
}
