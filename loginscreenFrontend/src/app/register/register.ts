import { Component} from '@angular/core';
import { Api } from '../services/api';
import { RouterOutlet, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RouterOutlet, FormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {

  username = '';
  email = '';
  password = '';
  confirmPassword = '';

  constructor(
    private api: Api,
    private router: Router
  ) {}

  register(event: SubmitEvent){
    event.preventDefault();
    this.api.registerUser(this.username, this.email, this.password).subscribe({
      next: data => {
        console.log('Django says:', data)
        this.router.navigate(['/login']);
      },
      error: error => {
        console.error('Error:', error);
      }
    });

    console.log('Register from sent')
  }

}
