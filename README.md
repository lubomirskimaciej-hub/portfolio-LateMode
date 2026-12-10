# Late Mode — Portfolio 2026

Portfolio Macieja Lubomirskiego (graphic designer, Trójmiasto). Statyczna strona: HTML + CSS + odrobina JS, bez frameworków i bez budowania.

## Struktura

```
index.html      treść strony
styles.css      wygląd (kolory i rozmiary w :root na górze)
fonts.css       fonty hostowane lokalnie (Anton, Archivo Narrow, Instrument Serif, Inter — licencja SIL OFL)
script.js       karuzela „Wybrane prace” (strzałki + przeciąganie)
assets/img/     prace w formacie WebP
assets/fonts/   pliki fontów
```

## Jak podmienić / dodać pracę

1. Wrzuć plik do `assets/img/` (najlepiej `.webp`, max ~1800 px szerokości).
2. W `index.html` znajdź sekcję projektu i zmień `src` w odpowiednim `<img>`.
3. Proporcje kafelka ustawia `style="--ar:szerokość/wysokość"`.

## Podgląd lokalnie

```
python3 -m http.server
```
i otwórz http://localhost:8000

Strona publikuje się przez GitHub Pages z gałęzi `main`.

© 2026 Maciej Lubomirski · Late Mode. Wszelkie prawa zastrzeżone.
