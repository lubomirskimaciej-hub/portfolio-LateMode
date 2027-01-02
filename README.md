# Late Mode — Portfolio 2027

Portfolio Macieja Lubomirskiego (graphic designer, Trójmiasto). Statyczna strona: HTML + CSS + odrobina JS, bez frameworków i bez budowania.

## Struktura

```
index.html      treść strony (PL)
en/index.html   wersja angielska — przy zmianie treści popraw oba pliki
styles.css      wygląd (kolory i rozmiary w :root na górze)
fonts.css       fonty hostowane lokalnie (Anton, Archivo Narrow, Instrument Serif, Inter — licencja SIL OFL)
script.js       karuzela, podgląd zdjęć, wybór języka
assets/img/     prace w formacie WebP
assets/video/   filmy bez dźwięku (MP4, 720 px szerokości)
assets/fonts/   pliki fontów
```

## Jak podmienić / dodać pracę

1. Wrzuć plik do `assets/img/` (najlepiej `.webp`, max ~1800 px szerokości).
2. W `index.html` znajdź sekcję projektu i zmień `src` w odpowiednim `<img>`.
3. Proporcje kafelka ustawia `style="--ar:szerokość/wysokość"`.

## Układ prac

- Na wierzchu jest 5 projektów: karta w `.carousel` i osobna sekcja `.project`.
- Reszta siedzi w „Więcej prac” jako `<details class="work">`. Link z `#id` sam ją otwiera.
- Skrót projektu: galeria z klasą `gallery--short` ukrywa elementy `.x`, a przycisk „Zobacz całość” je odsłania. Tekst tylko do skrótu ma klasę `only-short`.

## Wersje językowe

Przy pierwszej wizycie strona pokazuje rozmytą bramkę z wyborem ENG / PL. Wybór zapisuje się w przeglądarce (`localStorage`, klucz `lm-lang`) i przy kolejnych wejściach strona sama przechodzi do wybranej wersji. Przełącznik PL / EN jest też w nawigacji.

## Podgląd lokalnie

```
python3 -m http.server
```
i otwórz http://localhost:8000

Strona publikuje się przez GitHub Pages z gałęzi `main`.

© 2027 Maciej Lubomirski · Late Mode. Wszelkie prawa zastrzeżone.
