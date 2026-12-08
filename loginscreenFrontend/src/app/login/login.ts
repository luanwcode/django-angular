import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Api } from '../services/api';
import { RouterOutlet, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './login.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './login.css',
})

export class Login {

  username = '';
  password = '';

  constructor(
    private api: Api,
    private router: Router
  ) {}

  /*
  ngOnInit() {
    console.log("Angular working!")
    this.api.getUsers().subscribe({
      next: data => {
        console.log(data);
      },

      error: error => {
        console.error(error);
      }
    });
  }
  */

  

  login(event: SubmitEvent){
    event.preventDefault();
    this.api.loginUser(this.username, this.password).subscribe({
      next: data => {
        localStorage.setItem('access_token', data.access);
        localStorage.setItem('refresh_token', data.refresh);

        console.log('Django Says: ', data);
        this.router.navigate(['/list'])
      },

      error: error => {
        console.error('Error:', error);
      }
    });

    console.log('Form sent');
  }
}


