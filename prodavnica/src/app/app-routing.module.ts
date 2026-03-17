import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { KatalogComponent } from './katalog/katalog';
import { KorpaComponent } from './korpa/korpa';
import { PrijavaComponent } from './prijava/prijava';
import { ONamaComponent } from './o-nama/o-nama';
import { RegistracijaComponent } from './registracija/registracija';
import { ProfilComponent } from './profil/profil';
import { DetaljiComponent } from './detalji/detalji';

const routes: Routes = [
  { path: '', redirectTo: '/katalog', pathMatch: 'full' },
  { path: 'katalog', component: KatalogComponent },
  { path: 'detalji/:id', component: DetaljiComponent },
  { path: 'korpa', component: KorpaComponent },
  { path: 'prijava', component: PrijavaComponent },
  { path: 'registracija', component: RegistracijaComponent },
  { path: 'profil', component: ProfilComponent },
  { path: 'o-nama', component: ONamaComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }