import { Injectable } from '@angular/core';
import axios from 'axios';

// Nueva interfaz adaptada a JSONPlaceholder
export interface User {
  id: number;
  name: string;
  email: string;
  // JSONPlaceholder incluye otros campos, pero solo nos enfocaremos en estos
}

@Injectable({ providedIn: 'root' })
export class UserService {
  // ⬅️ ¡URL de JSONPlaceholder!
  private apiUrl = 'https://jsonplaceholder.typicode.com/users'; 

  // READ: Obtener lista de usuarios
  async getUsers(): Promise<User[]> {
    try {
      // JSONPlaceholder devuelve el array directamente (no en un objeto 'data')
      const res = await axios.get<User[]>(this.apiUrl);
      return res.data; 
    } catch (error) {
      console.error('Error al obtener usuarios:', error);
      return [];
    }
  }

  // CREATE: Crear un nuevo usuario
  async createUser(user: { name: string; email: string }): Promise<User> {
    const res = await axios.post<User>(this.apiUrl, user);
  
    console.log('Usuario creado simuladamente (JSONPlaceholder):', res.data);
    return res.data; 
  }

  // UPDATE: Actualizar un usuario existente
  async updateUser(id: number, user: Partial<User>): Promise<User> {
    const res = await axios.put<User>(`${this.apiUrl}/${id}`, user);
    // JSONPlaceholder simula la actualización
    console.log(`Usuario ID ${id} actualizado simuladamente:`, res.data);
    return res.data;
  }

  // DELETE: Eliminar un usuario
  async deleteUser(id: number): Promise<void> {
    // JSONPlaceholder simula la eliminación
    await axios.delete(`${this.apiUrl}/${id}`);
    console.log(`Usuario ID ${id} eliminado (simulación exitosa en JSONPlaceholder).`);
  }
}
