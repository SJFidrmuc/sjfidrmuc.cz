# Osobní web – www.sjfidrmuc.cz

Zdroj osobního webu Mgr. Stanislava Jana Fidrmuce. Stránky se píšou v Markdownu, web sestaví [Zola](https://www.getzola.org) a zveřejní GitHub Pages. Nahrazuje původní web na Google Sites.

## Struktura

```
config.toml              nastavení webu, odkazy na profily, adresa kontaktního formuláře, navigace (extra.menu)
content/                 stránky v Markdownu
  _index.md              Úvod – texty jsou v hlavičce (+++), rozložení v templates/index.html
  o-mne.md               O mně (včetně kontaktního formuláře)
  portfolio.md           Profesní portfolio
  soukromi.md            Soukromí a cookies
  studium/_index.md      Moje studijní historie na KISKu
  studium/reflexe-*.md   reflexe předmětů po semestrech
templates/               šablony HTML (base.html = záhlaví a patička)
  shortcodes/            prvky použitelné v Markdownu (formular, profil)
static/                  styl (css/styl.css), skript (js/web.js), obrázky, ikony
nastroje/odkazy.py       převede odkazy v sestaveném HTML na odkazy od kořene webu
```

### Prvky do stránek (shortcodes)

| Zápis | Co udělá |
| --- | --- |
| `{{ formular(text="…") }}` | kontaktní formulář z Google Forms; z Googlu se nic nenačte, dokud návštěvník neklikne na tlačítko |
| `{% profil(foto="portret.jpg", alt="…") %} text {% end %}` | fotografie vedle textu (stránka O mně) |

Odkaz na jinou stránku webu se píše `[Portfolio](@/portfolio.md)`, na konkrétní předmět `[ISKB82](@/studium/reflexe-jaro-2026.md#iskb82)`. Zola při sestavení ověří, že stránka i kotva existují. Každý předmět v reflexi má v nadpisu pevné ID (`## ISKB82 … {#iskb82}`).

## Verze LogicFlow

Číslo verze se nepíše ručně. Workflow `web.yml` ho při každém sestavení (i jednou denně podle plánu) načte z posledního vydání v repozitáři LogicFlow. V Markdownu se vkládá zápisem `{{ verze_logicflow() }}`, v hlavičce úvodní stránky slovem `VERZE_PROGRAMU`. Záložní hodnota je `logicflow_verze` v `config.toml`.

GitHub po 60 dnech bez změny v repozitáři denní plán vypne. Zapne se znovu v záložce Actions → Web.

## Staré adresy z Google Sites

Aby nezanikly odkazy z ORCID, LinkedInu a Mediumu, mají stránky v hlavičce `aliases`, které vytvoří přesměrování:

| Stará adresa | Nová adresa |
| --- | --- |
| `/domovská-stránka` | `/` |
| `/o-mně` | `/o-mne/` |
| `/studium/reflexe` | `/studium/reflexe-jaro-2025/` |

Adresy `/portfolio`, `/studium` a `/studium/reflexe-…` zůstaly stejné.

## Úprava a náhled

Nejjednodušší je upravit soubor přímo na GitHubu (tužka u souboru). Po uložení do `main` se web sám sestaví a za minutu nebo dvě je venku.

Náhled na vlastním počítači: nainstaluj [Zolu](https://www.getzola.org/documentation/getting-started/installation/) a spusť `zola serve`, pak otevři http://127.0.0.1:1111.

## Zprovoznění (jednorázově)

1. Repozitář `SJFidrmuc/sjfidrmuc.cz` musí být veřejný (GitHub Pages zdarma).
2. **Settings → Pages → Source: GitHub Actions.** Hned poté proběhne první nasazení (Actions → Web).
3. **Ověření domény:** v nastavení účtu Settings → Pages → Add a domain → `sjfidrmuc.cz`. GitHub ukáže TXT záznam `_github-pages-challenge-SJFidrmuc`, zapiš ho do DNS a klikni Verify.
4. **Vlastní doména:** v tomto repozitáři Settings → Pages → Custom domain → `www.sjfidrmuc.cz` → Save. Teprve potom měň DNS.
5. **Odpojení Google Sites:** v nastavení původního webu (Google Sites → Settings → Custom domains) odeber `www.sjfidrmuc.cz`. Doménu nejde mít současně na Google Sites a na GitHubu.
6. **DNS u registrátora:**
   - `www` → CNAME `sjfidrmuc.github.io` (smaž dosavadní záznam vedoucí na Google Sites, obvykle `ghs.googlehosted.com`)
   - `sjfidrmuc.cz` (holá doména) → A záznamy `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (volitelně AAAA `2606:50c0:8000::153` až `2606:50c0:8003::153`) – přesměruje se sama na www.
7. Po vystavení certifikátu (do hodiny, někdy až 24 h) zaškrtni **Enforce HTTPS**.

## Soukromí

Web nepoužívá cookies, analytiku ani externí písma, a proto na něm není lišta se souhlasem. Kontaktní formulář z Google Forms se načte až po kliknutí. Stránka **Soukromí a cookies** (`content/soukromi.md`) to popisuje.

## Oslovení

Web návštěvníkům **vyká**.

## Licence

Texty a grafika © Mgr. Stanislav Jan Fidrmuc.
