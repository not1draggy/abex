/**
 * §4 Obsah stránky „Čo robiť po úmrtí“.
 *
 * Toto je všeobecný postup pri úmrtí na Slovensku — nie tvrdenie o tom, čo
 * robí ABEX. Čokoľvek, čo hovorí „zabezpečíme“, musí mať oporu v §1.
 * Jediné, čo je zatiaľ potvrdené, je non-stop prevoz zosnulých.
 */

export type Krok = {
  readonly cislo: number;
  readonly nadpis: string;
  /** Jedna veta pre skrátenú verziu na domovskej stránke. */
  readonly zhrnutie: string;
  /** Odseky pre plnú stránku. */
  readonly detail: readonly string[];
};

export const kroky: readonly Krok[] = [
  {
    cislo: 1,
    nadpis: 'Zavolajte lekára',
    zhrnutie: 'Úmrtie musí najprv potvrdiť lekár. Bez obhliadky sa nedá pokračovať.',
    detail: [
      'Ak úmrtie nastalo doma, volajte tiesňovú linku 155 alebo 112. Príde lekár, vykoná obhliadku zosnulého a vystaví List o prehliadke mŕtveho a štatistické hlásenie o úmrtí. Tento doklad je základom všetkého ďalšieho — bez neho nemožno zosnulého previezť ani vybaviť úmrtný list.',
      'Ak úmrtie nastalo v nemocnici, v zariadení sociálnych služieb alebo v hospici, obhliadku aj potrebné doklady zabezpečí zariadenie. Rodinu obvykle informuje telefonicky a povie, kedy a kam si prísť po doklady.',
      'Do príchodu lekára nič neupravujte a s ničím nehýbte. Nie je to formalita — obhliadajúci lekár potrebuje vidieť situáciu tak, ako je.',
    ],
  },
  {
    cislo: 2,
    nadpis: 'Ozvite sa pohrebnej službe',
    zhrnutie: 'Prevoz zosnulého zabezpečujeme non-stop, aj v noci a cez sviatky.',
    detail: [
      'Keď máte List o prehliadke mŕtveho, môže nasledovať prevoz zosnulého. Zavolať nám môžete kedykoľvek — prevoz zosnulých zabezpečujeme non-stop.',
      'Nemusíte mať v tej chvíli rozhodnuté nič ďalšie. Termín, miesto ani formu pohrebu netreba riešiť pri prvom telefonáte.',
    ],
  },
  {
    cislo: 3,
    nadpis: 'Pripravte doklady',
    zhrnutie: 'Občiansky preukaz zosnulého, rodný list a List o prehliadke mŕtveho.',
    detail: [
      'Na vybavenie pohrebu sú spravidla potrebné: občiansky preukaz zosnulého, jeho rodný list, sobášny list (ak bol ženatý alebo vydatá) a List o prehliadke mŕtveho od lekára.',
      'Pripravte si aj svoj vlastný občiansky preukaz — teda doklad osoby, ktorá pohreb vybavuje.',
      'Ak niektorý doklad nemáte po ruke, nie je to prekážka. Povedzte nám to a poradíme, ako ďalej.',
    ],
  },
  {
    cislo: 4,
    nadpis: 'Dohodneme podrobnosti',
    zhrnutie: 'Termín, miesto a forma pohrebu — pochovanie do zeme alebo kremácia.',
    detail: [
      'Na stretnutí sa dohodne termín a miesto obradu, forma pochovania (do zeme alebo kremácia), rakva, výzdoba a parte.',
      'Ak si zosnulý za života želal niečo konkrétne, povedzte nám to. Rovnako je v poriadku, ak neviete — prejdeme možnosti spolu a bez ponáhľania.',
    ],
  },
  {
    cislo: 5,
    nadpis: 'Úmrtný list a ďalšie úrady',
    zhrnutie: 'Úmrtný list vydáva matrika podľa miesta úmrtia.',
    detail: [
      'Úmrtný list vydáva matričný úrad podľa miesta, kde k úmrtiu došlo, na základe Listu o prehliadke mŕtveho.',
      'Po pohrebe zvyknú nasledovať ďalšie kroky: žiadosť o príspevok na pohreb na úrade práce, sociálnych vecí a rodiny, oznámenie Sociálnej poisťovni a zdravotnej poisťovni, banke a zamestnávateľovi.',
      'Dedičské konanie sa začína automaticky. Notára určí súd a ozve sa vám sám — nemusíte oň žiadať.',
    ],
  },
];

export type Otazka = { readonly otazka: string; readonly odpoved: string };

/** §4 Podklad pre FAQPage JSON-LD. Len všeobecne platné odpovede. */
export const caste: readonly Otazka[] = [
  {
    otazka: 'Koho volať ako prvého pri úmrtí doma?',
    odpoved:
      'Tiesňovú linku 155 alebo 112. Lekár vykoná obhliadku zosnulého a vystaví List o prehliadke mŕtveho a štatistické hlásenie o úmrtí. Až potom môže nasledovať prevoz zosnulého.',
  },
  {
    otazka: 'Aké doklady sú potrebné na vybavenie pohrebu?',
    odpoved:
      'Občiansky preukaz zosnulého, jeho rodný list, sobášny list, ak bol ženatý alebo vydatá, a List o prehliadke mŕtveho od lekára. Potrebný je aj občiansky preukaz osoby, ktorá pohreb vybavuje.',
  },
  {
    otazka: 'Čo ak úmrtie nastalo v nemocnici?',
    odpoved:
      'Obhliadku aj potrebné doklady zabezpečí zdravotnícke zariadenie. Rodinu informuje telefonicky a oznámi, kedy si možno prevziať doklady.',
  },
  {
    otazka: 'Kde sa vybavuje úmrtný list?',
    odpoved:
      'Úmrtný list vydáva matričný úrad podľa miesta úmrtia na základe Listu o prehliadke mŕtveho.',
  },
  {
    otazka: 'Treba žiadať o dedičské konanie?',
    odpoved:
      'Nie. Dedičské konanie sa začína automaticky, notára určí súd a sám sa ozve pozostalým.',
  },
];
