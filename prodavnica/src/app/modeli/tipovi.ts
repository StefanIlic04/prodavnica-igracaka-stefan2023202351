export interface Recenzija {
  korisnik: string;
  tekst: string;
  ocena: number;
}

export interface Igracka {
  id: number;
  naziv: string;
  opis: string;
  tip: string;
  uzrast: string;
  ciljnaGrupa: string;
  datumProizvodnje: string;
  cena: number;
  slika: string;
  recenzije: Recenzija[];
}

export interface StavkaKorpe extends Igracka {
  status: 'rezervisano' | 'pristiglo' | 'otkazano';
  ocenjeno?: boolean;
  kolicina: number;
}

export interface Korisnik {
  ime: string;
  email: string;
  lozinka: string;
  omiljeniTip: string;
}