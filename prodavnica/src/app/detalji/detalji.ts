import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PodaciService } from '../servisi/podaci.service';
import { Igracka } from '../modeli/tipovi';

@Component({
  selector: 'app-detalji',
  templateUrl: './detalji.html',
  standalone: false
})
export class DetaljiComponent implements OnInit {
  igracka: Igracka | undefined;

  constructor(private route: ActivatedRoute, public podaci: PodaciService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.igracka = this.podaci.sveIgracke.find(i => i.id === id);
  }

  dodaj() {
    if(this.igracka) this.podaci.dodajUKorpu(this.igracka);
  }
}