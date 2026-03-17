import { Component } from '@angular/core';
import { PodaciService } from '../servisi/podaci.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registracija',
  templateUrl: './registracija.html',
  standalone: false
})
export class RegistracijaComponent {
  ime = ''; email = ''; lozinka = '';

  constructor(private podaci: PodaciService, private router: Router) {}

  napraviNalog() {
    if(!this.ime || !this.email || !this.lozinka) {
      alert("Moraš sve da popuniš!"); return;
    }
    this.podaci.registrujSe({ ime: this.ime, email: this.email, lozinka: this.lozinka, omiljeniTip: 'svi' });
    alert("Bravo, registrovan si!");
    this.router.navigate(['/katalog']);
  }
}