import { Component } from '@angular/core';
import { PodaciService } from '../servisi/podaci.service';

@Component({
  selector: 'app-korpa',
  templateUrl: './korpa.html',
  standalone: false
})
export class KorpaComponent {
  prikaziFormuPlacanja = false;
  brojKartice = '';
  ccv = '';
  datumIsteka = '';

  constructor(public podaci: PodaciService) {}

  ukloni(index: number) { this.podaci.ukloniIzKorpe(index); }

  zapocniPlacanje() {
    this.prikaziFormuPlacanja = true;
  }

  plati() {
    if(!this.brojKartice || !this.ccv || !this.datumIsteka) {
      alert("Popuni informacije o kartici ako hoces igracku!");
      return;
    }
    alert("Igračke stižu na adresu. ");
    this.podaci.isprazniKorpu();
    this.prikaziFormuPlacanja = false;
  }
}