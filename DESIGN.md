# APEX design system

Built on `@ninjainfosys/site-kit`, following the same principles as the other
Ninja Infosys sites. Page pattern follows the Ninja Infosys product sites (epahichan.com); colours follow
the APEX "Website Design Overview".

Home order: flat hero with a product example, product rows, three steps, a demo,
who it is for, what keeps it working, questions, call to action.

## From the kit
Base layout, header (with utility strip), footer, call-to-action band, FAQ,
motion (`.display .w`, `.hero .actions`, `data-enter`, `data-reveal`), SEO,
share cards, llms.txt, redirects, sitemap, `check` and `a11y`.
Change these through `src/config/kit.ts` and `src/styles/site.css`, not by copying them.

## Tokens (`src/styles/tokens.css`)
`--brand` #14522F (buttons, links), `--stage` #0F3D25 (dark bands), `--lime` #A8D99A.
Headings Poppins, body Inter. Radius 8px controls, 12px panels. Flat: no shadows or gradients.

## Every colour
`site-kit check` fails on a colour that is not listed here.

This site (`tokens.css`, `site.css`): `#0F3D25`, `#121A15`, `#14522F`, `#27692A`, `#2F7D32`, `#3F5A49`, `#46524A`, `#4C9F45`, `#5C3A00`, `#A8D99A`, `#B3261E`, `#CFE0D2`, `#D5E2D2`, `#E4EFDF`, `#F3F7F1`, `#FFF1CC`, `#FFFFFF`.

Inside kit components: `#16190F`, `#2F4F08`, `#3A1D00`, `#3E4636`, `#B3101F`, `#B81C31`, `#C9D6B8`, `#D7263D`, `#DCE5CC`, `#F4F8EC`, `#FFD23F`.

## Copy
Only claims in the product documentation. Sentence case, no em-dashes.
