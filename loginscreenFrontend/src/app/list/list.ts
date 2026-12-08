import { Component, OnInit, signal } from '@angular/core';
import { Api } from '../services/api';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { User } from '../models/user';
import { Router } from '@angular/router'
 
@Component({
  imports: [RouterOutlet, FormsModule, DatePipe],
  selector: 'app-list',
  styleUrl: './list.css',
  templateUrl: './list.html',
})
export class List implements OnInit {

  users = signal<User[]>([]);
  currentUser = signal<User | null>(null);
  selectedUser = signal<User | null>(null);
  isEditing = signal<boolean>(false);

  constructor(
    private api: Api,
    private router: Router,
  ) {}

  ngOnInit(): void {

    console.log("Component initialized");

    this.api.listUsers().subscribe({
      next: data => {
        console.log('Django says:', data);
        console.log('Is array?', Array.isArray(data));
        this.users.set(data);
      },

      error: error => {
        console.error('Error:', error);
      }
    });

    this.api.getCurrentUser().subscribe({
      next: (data) => {
        this.currentUser.set(data);
      },
      error: (err) => {
        console.error('Error when finding the authenticated user', err);
      }
    });

    console.log('Data fetched');
  }

  deleteUser(userId: number) {
    const confirmation = confirm('Tem certeza que deseja excluir este usuário?');

    if (!confirmation) {
      return;
    }

    this.api.deleteUser(userId).subscribe({
      next: () => {
        this.users.update(users =>
          users.filter(user => user.id !== userId)
        );
      },
      error: (err) => {
        console.error('Erro ao excluir usuário:', err);
      }
    });
  }

  editUser(user: User) {
    this.selectedUser.set({ ...user });
    this.isEditing.set(true);
  }

  closeModal() {
    this.selectedUser.set(null);
    this.isEditing.set(false);
  }

  saveUser() {
    const user = this.selectedUser();

    if (!user) {
      return;
    }

    this.api.updateUser(user.id, {
      username: user.username,
      email: user.email,
      is_active: user.is_active
    }).subscribe({
      next: (data) => {
        this.users.update(users =>
          users.map(u => u.id === user.id ? { ...u, ...data } : u)
        );

        this.closeModal();
      },
      error: (err) => {
        console.error('Erro ao atualizar usuário:', err);
      }
    });
  }

  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');

    this.router.navigate(['/login']);
  }
  
}