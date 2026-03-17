import { Component, OnInit } from '@angular/core';
import { PodaciService } from '../servisi/podaci.service';
import { Igracka } from '../modeli/tipovi';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.html',
  standalone: false
})
export class ProfilComponent implements OnInit {
  staraLozinka = ''; novaLozinka = '';
  preporuke: Igracka[] = [];

  constructor(public podaci: PodaciService) {}

  ngOnInit() {
    
    this.preporuke = this.podaci.sveIgracke.slice(0, 4);
  }

  promeniLozinku() {
    if(this.staraLozinka === this.podaci.ulogovanKorisnik?.lozinka) {
      this.podaci.ulogovanKorisnik!.lozinka = this.novaLozinka;
      localStorage.setItem('korisnik', JSON.stringify(this.podaci.ulogovanKorisnik));
      alert("Lozinka je uspešno promenjena!");
      this.staraLozinka = ''; this.novaLozinka = '';
    } else {
      alert("Stara lozinka nije tačna!");
    }
  }
}