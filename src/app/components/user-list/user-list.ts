import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { UserService, User } from '../../services/user';
import { UserFormComponent } from '../user-form/user-form'; 

@Component({
  selector: 'app-user-list',
  standalone: true, 
  imports: [CommonModule, UserFormComponent], 
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  selectedUser: User | null = null; 

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.loadUsers();
  }

  async loadUsers() {
    this.users = await this.userService.getUsers();
    this.selectedUser = null; 
  }

  editUser(user: User) {
    this.selectedUser = { ...user }; 
  }

  async deleteUser(id: number) {
    if (confirm(`¿Estás seguro de que quieres eliminar el usuario con ID: ${id}?`)) {
      try {
        await this.userService.deleteUser(id);
        this.loadUsers(); 
      } catch (error) {
        alert('Error al intentar eliminar. Consulte la consola.');
        console.error(error);
      }
    }
  }
  
  onUserSaved() {
    this.loadUsers(); 
    this.selectedUser = null; 
  }
}
