import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProizvodService } from '../services/proizvod.service';

@Component({
  selector: 'app-katalog',
  templateUrl: './katalog.html',
  standalone: false
})
export class KatalogComponent implements OnInit {
  // Menjamo tip u any[] da nam filteri za uzrast i grupu ne bi pravili greške
  sveIgracke: any[] = [];
  prikazaneIgracke: any[] = [];
  
  pretragaNaziv: string = '';
  pretragaUzrast: string = '';
  pretragaCiljnaGrupa: string = '';

  // Izbacili smo PodaciService i ubacili ProizvodService
  constructor(private proizvodService: ProizvodService, private router: Router) {}

  ngOnInit() {
    // Pozivamo naš bekend da nam izvuče prave igračke iz baze podataka
    this.proizvodService.getProizvodi().subscribe({
      next: (podaci) => {
        this.sveIgracke = podaci;
        this.prikazaneIgracke = podaci;
      },
      error: (greska) => {
        console.error('Greska pri ucitavanju igracaka sa bekenda:', greska);
      }
    });
  }

  filtriraj() {
    this.prikazaneIgracke = this.sveIgracke.filter(igracka => {
      const nazivOK = igracka.naziv.toLowerCase().includes(this.pretragaNaziv.toLowerCase());
      
      // Dodajemo zastitu (igracka.uzrast && ...) jer novi proizvodi iz baze nemaju ova polja, pa da kôd ne pukne
      const uzrastOK = this.pretragaUzrast === '' || (igracka.uzrast && igracka.uzrast === this.pretragaUzrast);
      const grupaOK = this.pretragaCiljnaGrupa === '' || (igracka.ciljnaGrupa && igracka.ciljnaGrupa === this.pretragaCiljnaGrupa);
      
      return nazivOK && uzrastOK && grupaOK;
    });
  }

  resetujFiltere() {
    this.pretragaNaziv = '';
    this.pretragaUzrast = '';
    this.pretragaCiljnaGrupa = '';
    this.prikazaneIgracke = this.sveIgracke;
  }

  otvoriDetalje(id: number) {
    this.router.navigate(['/detalji', id]);
  }
}