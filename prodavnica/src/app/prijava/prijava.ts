import { Component } from '@angular/core';
import { PodaciService } from '../servisi/podaci.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-prijava',
  templateUrl: './prijava.html',
  standalone: false
})
export class PrijavaComponent {
  email: string = '';
  lozinka: string = '';

  constructor(private podaci: PodaciService, private router: Router) {}

  prijaviSe() {
    if (this.email && this.lozinka) {
      
      this.podaci.prijaviSe(this.email, this.lozinka);
      this.router.navigate(['/katalog']);
    } else {
      alert('Unesi email i lozinku!');
    }
  }
}