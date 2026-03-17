import { Component } from '@angular/core';
import { PodaciService } from './servisi/podaci.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false 
})
export class AppComponent {
  constructor(public podaci: PodaciService) {}
}