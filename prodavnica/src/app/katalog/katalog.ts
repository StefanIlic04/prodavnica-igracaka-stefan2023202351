import { Component, OnInit } from '@angular/core';
import { Igracka } from '../modeli/tipovi';
import { PodaciService } from '../servisi/podaci.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-katalog',
  templateUrl: './katalog.html',
  standalone: false
})
export class KatalogComponent implements OnInit {
  sveIgracke: Igracka[] = [];
  prikazaneIgracke: Igracka[] = [];
  
  pretragaNaziv: string = '';
  pretragaUzrast: string = '';
  pretragaCiljnaGrupa: string = '';

  constructor(public podaci: PodaciService, private router: Router) {}

  ngOnInit() {
    this.sveIgracke = this.podaci.sveIgracke;
    this.prikazaneIgracke = this.sveIgracke;
  }

  filtriraj() {
    this.prikazaneIgracke = this.sveIgracke.filter(igracka => {
      const nazivOK = igracka.naziv.toLowerCase().includes(this.pretragaNaziv.toLowerCase());
      const uzrastOK = this.pretragaUzrast === '' || igracka.uzrast === this.pretragaUzrast;
      const grupaOK = this.pretragaCiljnaGrupa === '' || igracka.ciljnaGrupa === this.pretragaCiljnaGrupa;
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