import { Injectable } from '@angular/core';
import { Igracka, Korisnik, StavkaKorpe } from '../modeli/tipovi';

@Injectable({
  providedIn: 'root'
})
export class PodaciService {
  ulogovanKorisnik: Korisnik | null = null;
  korpa: StavkaKorpe[] = [];

  sveIgracke: Igracka[] = [
    { 
      id: 1, naziv: 'Drveni šareni ksilofon', opis: 'Sjajan muzički instrument za najmlađe.', tip: 'instrument', uzrast: '3+', ciljnaGrupa: 'svi', datumProizvodnje: '2023-01-15', cena: 490, 
      slika: 'https://ananas.rs/app2/_next/image?url=https%3A%2F%2Fstatic.ananas.rs%2Fassets%2FProduct_Images%2FBabyKidsToys%2Fspeedy_monkey_decija_igracka_ksilofon_12m_27x11x2_5_cm%2F8cbf15dbf7319c53.jpeg&w=1648&q=75', 
      recenzije: [{ korisnik: 'Goran', tekst: 'Kupio detetu da razvija sluh, buka smeta babi. 1 zvezdica.', ocena: 1 }] 
    },
    { 
      id: 2, naziv: 'Drvena kuhinja', opis: 'Nova drvena kuhinja sa posudama.', tip: 'set', uzrast: '4+', ciljnaGrupa: 'devojcica', datumProizvodnje: '2023-05-10', cena: 7990, 
      slika: 'https://www.decjisajt.rs/files/watermark/files/thumbs/files/images/2021/2/5/thumbs_1200/thumbs_w/drvena-kuhinja-lux-22020_1200_1200px_w.jpg', 
      recenzije: [
        { korisnik: 'Marko', tekst: 'Sklapao sam je tri sata. Naporno za roditelje ali se dopalo detetu.', ocena: 4 }
      ] 
    },
    { 
      id: 3, naziv: 'Pametna zvučna tabla', opis: 'Milion zašto sa Robijem.', tip: 'edukativna', uzrast: '5+', ciljnaGrupa: 'svi', datumProizvodnje: '2022-11-20', cena: 2290, 
      slika: 'https://c.cdnmp.net/241860914/p/l/8/pametna-zvucna-tabla-milion-zasto-sa-robijem-11-98312~100511158.jpg', 
      recenzije: [{ korisnik: 'Petar', tekst: 'Dopalo se detetu.', ocena: 5 }] 
    },
    { 
      id: 4, naziv: 'Defa lutka - Disco dance', opis: 'Lutka spremna za žurku.', tip: 'lutka', uzrast: '3+', ciljnaGrupa: 'devojcica', datumProizvodnje: '2024-01-05', cena: 1690, 
      slika: 'https://superigracke.rs/cdn/shop/files/Defalutka-Discodance2.png?v=1760881415&width=1445', 
      recenzije: [{ korisnik: 'Milica', tekst: 'Igračka je privlačna, ali smatram da je kvalitet slab.', ocena: 3 }] 
    },
    { 
      id: 5, naziv: 'Carotina edukativni stočić', opis: 'Stočić prepun igara i zadataka.', tip: 'edukativna', uzrast: '2+', ciljnaGrupa: 'svi', datumProizvodnje: '2023-08-12', cena: 3290, 
      slika: 'https://superigracke.rs/cdn/shop/files/Carotina-Edukativniministocicfarma3.webp?v=1760597811&width=1445', 
      recenzije: [{ korisnik: 'Jovana', tekst: 'Dete samo udara igračkom o sto.', ocena: 4 }] 
    },
    { id: 6, naziv: 'Space Pinball fliper', opis: 'Zabavni svemirski fliper.', tip: 'igra', uzrast: '6+', ciljnaGrupa: 'decak', datumProizvodnje: '2023-09-01', cena: 1250, slika: 'https://www.toystreet.co.uk/wp-content/uploads/2017/11/SPACE-PINBALL-500x500.jpg', recenzije: [] },
    { id: 7, naziv: 'Set za igru - svemirska vozila', opis: 'Istraži svemir sa ovim vozilima.', tip: 'set', uzrast: '4+', ciljnaGrupa: 'decak', datumProizvodnje: '2022-03-15', cena: 990, slika: 'https://img.ep-cdn.com/i/500/500/cg/cgezmsqrjpoutbxlwfay/set-za-igru-mac-pistolj-i-maska-mkt843279-cene.jpg', recenzije: [] },
    { id: 8, naziv: '5 u 1 trotinet Bubamara', opis: 'Dečiji trotinet koji raste sa djetetom.', tip: 'voznja', uzrast: '2+', ciljnaGrupa: 'svi', datumProizvodnje: '2024-02-10', cena: 2990, slika: 'https://piccolomondo.rs/wp-content/uploads/2025/10/BUBAMARA-TROTINET-SA-SEDISTEM-I-RUCICOM-5-U-1-ROZE-PINK-01.jpg', recenzije: [] },
    { id: 9, naziv: 'Žaba koja pravi balone', opis: 'Zabava u kadi uz balone od sapunice.', tip: 'kupanje', uzrast: '1+', ciljnaGrupa: 'svi', datumProizvodnje: '2023-12-05', cena: 1490, slika: 'https://superigracke.rs/cdn/shop/files/Cute-Funny-Frog-Shape-Music-Bubble-Maker-Machine-Blower-Toy-with-Songs-for-Children-Kids-Baby-1.jpg?v=1753873919&width=1445', recenzije: [] },
    { id: 10, naziv: 'Društvena igra Pie Face', opis: 'Najzabavnija igra za cijelu porodicu.', tip: 'drustvena igra', uzrast: '4+', ciljnaGrupa: 'svi', datumProizvodnje: '2023-07-22', cena: 990, slika: 'https://www.decjisajt.rs/files/watermark/files/thumbs/files/images/slike_proizvoda/thumbs_1200/thumbs_w/drustvena-igra-pie-face-hasbro-947057-1_1200_1200px_w.jpg', recenzije: [] },
    { id: 11, naziv: 'Frizbi za plažu', opis: 'Lagan i aerodinamičan frizbi za park ili plažu.', tip: 'sport', uzrast: '5+', ciljnaGrupa: 'svi', datumProizvodnje: '2024-03-01', cena: 450, slika: 'https://contents.mediadecathlon.com/p2395603/k$2be2753490e8d626a0d450998cf33295/ljubicasti-meki-frizbi.jpg', recenzije: [] },
    { id: 12, naziv: 'Košarkaška lopta', opis: 'Standardna lopta za basket napolju ili u sali.', tip: 'sport', uzrast: '6+', ciljnaGrupa: 'svi', datumProizvodnje: '2023-10-10', cena: 1800, slika: 'https://contents.mediadecathlon.com/p3035824/k$7dc0c2fc47ac166a989fc25f9ba3e776/kosarkaska-lopta-k900-wizzy.jpg', recenzije: [] },
    { id: 13, naziv: 'Dečiji teniski set', opis: 'Dva mala reketa i loptica za prve teniske korake.', tip: 'sport', uzrast: '4+', ciljnaGrupa: 'svi', datumProizvodnje: '2024-01-20', cena: 1200, slika: 'https://images.kupujemprodajem.com/photos/oglasi/3/59/119909593/big-119909593_60f4227e5ea608-882886671626612082647.jpg', recenzije: [] },
    { id: 14, naziv: 'Fudbalska lopta', opis: 'Izdržljiva lopta za fudbal na travi ili betonu.', tip: 'sport', uzrast: '5+', ciljnaGrupa: 'svi', datumProizvodnje: '2023-11-05', cena: 1500, slika: 'https://contents.mediadecathlon.com/p2379938/k$5e35013355e799fa17a3fabbcae71e38/lopta-za-ucenje-fudbala-erratik-velicina-5-lagana-menta-zelena.jpg', recenzije: [] },
    { id: 15, naziv: 'Vijača za preskakanje', opis: 'Šarena vijača sa drvenim ručkama.', tip: 'sport', uzrast: '6+', ciljnaGrupa: 'svi', datumProizvodnje: '2024-02-15', cena: 350, slika: 'https://pulseserbia.com/login/images/6970914821005_1.png', recenzije: [] },
    { id: 16, naziv: 'Plišani meda', opis: 'Mekani plišani medvedić za grljenje.', tip: 'plisana', uzrast: '0+', ciljnaGrupa: 'svi', datumProizvodnje: '2024-01-10', cena: 1500, slika: 'https://www.nasmejanisvet.rs/image/cache/catalog/proizvodi/undefined/undefined/tiamo-CP3860-plisani-meda-35cm-nasmejani-svet-4-640x640.jpg.webp', recenzije: [] },
    { id: 17, naziv: 'Set kockica za slaganje', opis: 'Veliki set šarenih kockica za kreativnu igru.', tip: 'slagalica', uzrast: '3+', ciljnaGrupa: 'svi', datumProizvodnje: '2023-11-20', cena: 2100, slika: 'https://www.okov.rs/img/products/PP50441_-_set_kockica.jpg', recenzije: [] },
    { 
      id: 18, naziv: 'Vodeni pištolj', opis: 'Veliki vodeni pištolj za letnje osveženje.', tip: 'voda', uzrast: '5+', ciljnaGrupa: 'svi', datumProizvodnje: '2024-04-05', cena: 800, 
      slika: 'https://images.kupujemprodajem.com/photos/oglasi/4/57/164549574/big-164549574_65f616f074b994-3751447799430427-be04-4.webp', 
      recenzije: [{ korisnik: 'Sale', tekst: 'Kupio detetu, na kraju celo popodne ja prskao komšije sa terase.', ocena: 5 }] 
    },
    { id: 19, naziv: 'Yo-Yo svetleći', opis: 'Klasični yo-yo koji svetli dok se okreće.', tip: 'vestina', uzrast: '6+', ciljnaGrupa: 'svi', datumProizvodnje: '2024-02-28', cena: 400, slika: 'https://www.knjizaraprima.rs/files/watermark/files/images/products/thumbs_w/MAR948717_w_800_800px.jpg', recenzije: [] },
    { id: 20, naziv: 'Dečiji dvogled', opis: 'Pravi mali dvogled za male istraživače prirode.', tip: 'istrazivanje', uzrast: '4+', ciljnaGrupa: 'svi', datumProizvodnje: '2023-09-15', cena: 1100, slika: 'https://pertinitoys.com/fajlovi/product/dvogled-beli-2320-dvogledbeli-w_612f3eeccc6e0.jpg', recenzije: [] }
  ];

  constructor() { 
    const sacuvanKorisnik = localStorage.getItem('korisnik');
    if (sacuvanKorisnik) this.ulogovanKorisnik = JSON.parse(sacuvanKorisnik);

    const sacuvanaKorpa = localStorage.getItem('korpa');
    if (sacuvanaKorpa) this.korpa = JSON.parse(sacuvanaKorpa);
  }

  registrujSe(noviKorisnik: Korisnik) {
    this.ulogovanKorisnik = noviKorisnik;
    localStorage.setItem('korisnik', JSON.stringify(this.ulogovanKorisnik));
  }

  prijaviSe(email: string, lozinka: string) {
    this.ulogovanKorisnik = { ime: 'Kupac', email: email, lozinka: lozinka, omiljeniTip: 'edukativna' };
    localStorage.setItem('korisnik', JSON.stringify(this.ulogovanKorisnik)); 
  }

  odjaviSe() {
    this.ulogovanKorisnik = null;
    localStorage.removeItem('korisnik'); 
    this.korpa = [];
    localStorage.removeItem('korpa');
  }

  dodajUKorpu(igracka: Igracka) {
    if (!this.ulogovanKorisnik) {
      alert('Morate se prijaviti da biste dodali u korpu!');
      return;
    }

    const postojeca = this.korpa.find(s => s.id === igracka.id);
    if(postojeca) {
      postojeca.kolicina += 1;
    } else {
      const stavka: StavkaKorpe = { ...igracka, status: 'rezervisano', kolicina: 1 };
      this.korpa.push(stavka);
    }
    localStorage.setItem('korpa', JSON.stringify(this.korpa)); 
    alert('Igračka uspešno dodata u korpu!');
  }

  ukloniIzKorpe(index: number) {
    this.korpa.splice(index, 1);
    localStorage.setItem('korpa', JSON.stringify(this.korpa)); 
  }

  isprazniKorpu() {
    this.korpa = [];
    localStorage.setItem('korpa', JSON.stringify(this.korpa));
  }

  izracunajUkupnuCenu(): number {
    return this.korpa.reduce((zbir, stavka) => zbir + (stavka.cena * stavka.kolicina), 0);
  }
}