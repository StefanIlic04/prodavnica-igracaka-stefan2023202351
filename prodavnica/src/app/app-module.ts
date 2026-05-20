import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app';
import { KatalogComponent } from './katalog/katalog';
import { KorpaComponent } from './korpa/korpa';
import { PrijavaComponent } from './prijava/prijava';
import { RegistracijaComponent } from './registracija/registracija';
import { ProfilComponent } from './profil/profil';
import { ONamaComponent } from './o-nama/o-nama';
import { DetaljiComponent } from './detalji/detalji';

@NgModule({
  declarations: [
    AppComponent,
    KatalogComponent,
    KorpaComponent,
    PrijavaComponent,
    RegistracijaComponent,
    ProfilComponent,
    ONamaComponent,
    DetaljiComponent
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }