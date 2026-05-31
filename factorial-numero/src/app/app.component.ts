import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  numero = 0;

  get resultado(): number {
    let factorial = 1;

    for (let i = 2; i <= Number(this.numero); i++) {
      factorial *= i;
    }

    return factorial;
  }

  get esValido(): boolean {
    return Number.isInteger(Number(this.numero)) && Number(this.numero) >= 0;
  }
}
