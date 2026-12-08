import { ApplicationConfig, Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Api } from './services/api';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('loginscreenFrontend');

  constructor(private api: Api) {}

  ngOnInit() {
    console.log('Angular working!');

    /*
    this.api.getUsers().subscribe({
      next: (data) => {
        console.log(data);
      },

      error: (error) => {
        console.error(error);
      },
    });
    */
  }
}
