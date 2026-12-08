import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user';
import { LoginResponse } from '../models/login-response';

@Injectable({
  providedIn: 'root'
})

export class Api {
  private apiUrl = '/api/';

  constructor(private http: HttpClient) {}

  listUsers(){
    return this.http.get<User[]>(`${this.apiUrl}list/`);
  }

  loginUser(username: string, password: string) {
    return this.http.post<LoginResponse>(`${this.apiUrl}login/`, {
      username: username,
      password: password
    });
  }

  registerUser(username: string, email: string ,password: string){
    return this.http.post(`${this.apiUrl}register/`,{
      username: username,
      email: email,
      password: password,
    })
  }

  getCurrentUser() {
    return this.http.get<User>(`${this.apiUrl}me/`);
  }

  deleteUser(userId: number) {
    return this.http.delete(`${this.apiUrl}users/${userId}/delete/`);
  }

  updateUser(userId: number, data: Partial<User>) {
    return this.http.patch<User>(
      `${this.apiUrl}users/${userId}/`,
      data
    );
  }
}
