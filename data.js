/* Daten: Zutaten-Katalog und Rezepte
   Nährwerte pro 100 g / 100 ml (bei Einheit „Stk“ pro Stück):
   [kcal, Eiweiß g, Kohlenhydrate g, Fett g, Ballaststoffe g, Eisen mg, Calcium mg]
   Grobe Durchschnittswerte, keine Laborwerte. */

const SECTIONS = [
  ['obst', 'Obst & Gemüse'],
  ['kuehl', 'Kühlregal'],
  ['pflanz', 'Pflanzliche Alternativen'],
  ['brot', 'Brot & Backwaren'],
  ['trocken', 'Hülsenfrüchte & Trockenware'],
  ['tk', 'Tiefkühl'],
  ['getraenke', 'Getränke'],
  ['gewuerz', 'Gewürze & Öle'],
  ['sonst', 'Sonstiges']
];

const ALLERGENS = {
  milch: 'Milch', ei: 'Ei', gluten: 'Gluten', soja: 'Soja', nuesse: 'Nüsse', erdnuss: 'Erdnuss',
  sesam: 'Sesam', senf: 'Senf', sellerie: 'Sellerie'
};

const ALT_HINT = 'im Kühlregal / Pflanzen-Regal';

// x: { al: Allergene, alt: pflanzliche Alternative, tip: Einkaufstipp, ap: [Menge je Stück, Bezeichnung],
//      fe: eisenreich, vc: Vitamin-C-reich, ca: Calcium-Quelle, basic: Grundzutat }
const ING = {};
function z(id, name, sec, unit, color, n, x = {}) { ING[id] = { id, name, sec, unit, color, n, ...x }; }

// Obst & Gemüse
z('moehre', 'Möhren', 'obst', 'g', '#f28c28', [36, 0.9, 7, 0.2, 2.8, 0.3, 35], { ap: [80, 'Stk'] });
z('brokkoli', 'Brokkoli', 'obst', 'g', '#3a8f3a', [34, 3.5, 4, 0.4, 3, 0.7, 47], { vc: 1, ca: 1, ap: [400, 'Kopf'] });
z('paprika', 'Paprika, rot', 'obst', 'g', '#e63b2e', [31, 1, 5, 0.3, 1.9, 0.4, 10], { vc: 1, ap: [150, 'Stk'] });
z('zucchini', 'Zucchini', 'obst', 'g', '#6aa84f', [19, 1.6, 2, 0.4, 1, 0.4, 20], { ap: [250, 'Stk'] });
z('spinat', 'Babyspinat', 'obst', 'g', '#2e6b30', [23, 2.9, 1.4, 0.4, 2.2, 2.7, 99], { fe: 1 });
z('tomate', 'Tomaten', 'obst', 'g', '#d9442b', [18, 0.9, 2.6, 0.2, 1.2, 0.3, 10], { vc: 1, ap: [100, 'Stk'] });
z('gurke', 'Salatgurke', 'obst', 'g', '#8bc34a', [13, 0.6, 1.8, 0.2, 0.5, 0.2, 15], { ap: [400, 'Stk'] });
z('zwiebel', 'Zwiebeln', 'obst', 'g', '#d8b98a', [30, 1.2, 5, 0.3, 1.8, 0.2, 25], { ap: [80, 'Stk'] });
z('fruehl', 'Frühlingszwiebeln', 'obst', 'g', '#7cb342', [32, 1.8, 5, 0.2, 2.6, 1.5, 72], { ap: [100, 'Bund'] });
z('avocado', 'Avocado (Fruchtfleisch)', 'obst', 'g', '#7a9a2e', [160, 2, 2, 15, 6.7, 0.6, 12], { ap: [150, 'Stk'] });
z('banane', 'Bananen', 'obst', 'g', '#f4d03f', [93, 1.2, 20, 0.2, 2, 0.4, 7], { ap: [120, 'Stk'] });
z('apfel', 'Äpfel', 'obst', 'g', '#c0392b', [54, 0.3, 12, 0.2, 2, 0.2, 6], { ap: [150, 'Stk'] });
z('zitrone', 'Zitronensaft (frisch)', 'obst', 'ml', '#f2d64b', [25, 0.4, 7, 0.2, 0.3, 0.1, 7], { vc: 1, ap: [40, 'Zitrone'] });
z('suesskart', 'Süßkartoffeln', 'obst', 'g', '#e67e22', [86, 1.6, 20, 0.1, 3, 0.6, 30], { ap: [300, 'Stk'] });
z('kartoffel', 'Kartoffeln, festkochend', 'obst', 'g', '#d4ac6e', [77, 2, 17, 0.1, 2, 0.4, 8]);
z('trauben', 'Weintrauben, kernlos', 'obst', 'g', '#8e44ad', [70, 0.7, 16, 0.2, 1.5, 0.4, 12]);
z('kirschtomaten', 'Kirschtomaten', 'obst', 'g', '#e0392b', [20, 1, 3, 0.3, 1.3, 0.4, 10], { vc: 1, ap: [250, 'Schale'] });
z('mandarine', 'Mandarinen', 'obst', 'g', '#f39c12', [50, 0.7, 10, 0.3, 1.7, 0.2, 35], { vc: 1, ap: [70, 'Stk'] });
z('erdbeeren', 'Erdbeeren', 'obst', 'g', '#e8364f', [32, 0.8, 5.5, 0.4, 1.6, 0.6, 20], { vc: 1, ap: [250, 'Schale'] });
z('heidelbeeren', 'Heidelbeeren', 'obst', 'g', '#3b4a8f', [42, 0.6, 7.4, 0.6, 4.9, 0.7, 10], { vc: 1, ap: [125, 'Schale'] });
z('kiwi', 'Kiwis', 'obst', 'g', '#7fae2f', [60, 1, 10, 0.6, 2.1, 0.4, 35], { vc: 1, ap: [80, 'Stk'] });
z('birne', 'Birnen, reif', 'obst', 'g', '#d8d26a', [55, 0.4, 12, 0.3, 3, 0.2, 9], { ap: [150, 'Stk'] });

// Kühlregal
z('ei', 'Eier', 'kuehl', 'Stk', '#f6d55c', [85, 7.5, 0.5, 6, 0, 1.1, 33], { al: ['ei'] });
z('tofu', 'Tofu natur', 'kuehl', 'g', '#efe8d6', [120, 13, 1.5, 7, 0.5, 2.5, 350], { al: ['soja'], ca: 1, tip: 'Auf „Calciumsulfat“ als Gerinnungsmittel achten – dann steckt viel Calcium drin.' });
z('raeuchertofu', 'Räuchertofu', 'kuehl', 'g', '#b08d57', [160, 16, 2, 9, 1, 2.5, 200], { al: ['soja'], ca: 1 });
z('hummus', 'Hummus natur', 'kuehl', 'g', '#e3c58f', [250, 7, 14, 18, 6, 2.2, 40], { al: ['sesam'], ap: [200, 'Becher'] });

// Pflanzliche Alternativen
const CA_TIP = 'Auf „mit Calcium“ und „ungesüßt“ achten.';
z('haferdrink', 'Haferdrink, mit Calcium, ungesüßt', 'pflanz', 'ml', '#ece2cc', [45, 0.7, 6.5, 1.5, 0.8, 0.1, 120], { alt: 1, ca: 1, al: ['gluten'], tip: CA_TIP });
z('sojadrink', 'Sojadrink, mit Calcium, ungesüßt', 'pflanz', 'ml', '#f1e9d2', [39, 3.3, 0.5, 1.8, 0.5, 0.4, 120], { alt: 1, ca: 1, al: ['soja'], tip: CA_TIP });
z('sojajoghurt', 'Soja-Joghurtalternative natur, mit Calcium, ungesüßt', 'pflanz', 'g', '#f7f2e6', [50, 4, 2, 2.5, 1, 0.5, 120], { alt: 1, ca: 1, al: ['soja'], tip: 'Natur-Variante wählen, „mit Calcium“ und „ungesüßt“.' });
z('hafercuisine', 'Hafer-Cuisine (Kochcreme)', 'pflanz', 'ml', '#eadcbc', [150, 1, 7, 13, 0.5, 0.1, 5], { alt: 1, al: ['gluten'], tip: 'Ersetzt Sahne – bleibt beim Kochen cremig.' });
z('sojacuisine', 'Soja-Cuisine (Kochcreme)', 'pflanz', 'ml', '#ede2c8', [150, 2.7, 4, 14, 0.3, 0.4, 5], { alt: 1, al: ['soja'], tip: 'Ersetzt Sahne oder Schmand.' });
z('kokosmilch', 'Kokosmilch (Dose)', 'pflanz', 'ml', '#f4efe4', [170, 1.5, 3, 17, 0, 1, 15], { alt: 1, ap: [400, 'Dose'], tip: 'Oft auch im Asia-Regal. Kokosmilch zum Kochen, kein Kokosdrink.' });
z('margarine', 'Pflanzliche Margarine', 'pflanz', 'g', '#f3dc6b', [710, 0.2, 0.4, 80, 0, 0, 10], { alt: 1, tip: 'Auf „vegan“ achten – manche Margarine enthält Molke oder Buttermilch.' });
z('hefeflocken', 'Hefeflocken', 'pflanz', 'g', '#e9b824', [360, 45, 30, 5, 20, 4, 40], { alt: 1, tip: 'Für würzig-käsigen Geschmack, ersetzt geriebenen Käse.' });

// Brot & Backwaren
z('vkbrot', 'Vollkornbrot', 'brot', 'g', '#8d6e63', [220, 7, 40, 1.5, 8, 2.5, 30], { al: ['gluten'], ap: [50, 'Scheiben'] });
z('wraps', 'Vollkorn-Wraps', 'brot', 'Stk', '#d7b98e', [180, 5, 30, 4, 4, 1.5, 40], { al: ['gluten'] });
z('paniermehl', 'Vollkorn-Paniermehl', 'brot', 'g', '#c69c6d', [360, 12, 70, 3, 8, 2.5, 40], { al: ['gluten'] });
z('cracker', 'Dinkel-Vollkorn-Cracker, salzarm', 'brot', 'g', '#d9a75f', [430, 11, 65, 13, 9, 2.5, 40], { al: ['gluten'], ap: [100, 'Packung'], tip: 'Ohne Zucker und mit wenig Salz (unter 1 g pro 100 g).' });
z('knaecke', 'Vollkorn-Knäckebrot', 'brot', 'g', '#c99a5b', [350, 10, 62, 2, 15, 3, 40], { al: ['gluten'], ap: [250, 'Packung'] });

// Hülsenfrüchte & Trockenware
z('linsenrot', 'Rote Linsen', 'trocken', 'g', '#e4774b', [340, 24, 49, 1.5, 11, 6.5, 50], { fe: 1 });
z('linsendose', 'Linsen (Dose, abgetropft)', 'trocken', 'g', '#8d6748', [100, 8, 13, 0.5, 4, 2.5, 20], { fe: 1, ap: [265, 'Dose'] });
z('kicher', 'Kichererbsen (Dose, abgetropft)', 'trocken', 'g', '#e0b469', [120, 7, 16, 2.5, 6, 1.8, 45], { fe: 1, ap: [240, 'Dose'] });
z('kidney', 'Kidneybohnen (Dose, abgetropft)', 'trocken', 'g', '#8b2e2e', [105, 7.5, 14, 0.5, 7, 2, 35], { ap: [240, 'Dose'] });
z('weiss', 'Weiße Bohnen (Dose, abgetropft)', 'trocken', 'g', '#e9dfc8', [95, 6.5, 12, 0.5, 6, 2, 60], { ap: [240, 'Dose'] });
z('schwarz', 'Schwarze Bohnen (Dose, abgetropft)', 'trocken', 'g', '#3a3540', [100, 7, 13, 0.5, 7, 2, 40], { ap: [240, 'Dose'] });
z('mais', 'Mais (Dose, abgetropft)', 'trocken', 'g', '#f7d046', [80, 3, 15, 1.2, 3, 0.5, 5], { ap: [140, 'Dose'] });
z('nudeln', 'Vollkorn-Nudeln', 'trocken', 'g', '#c8a165', [350, 13, 64, 2.5, 8, 3.5, 35], { al: ['gluten'] });
z('reis', 'Vollkornreis', 'trocken', 'g', '#d9c7a0', [350, 7.5, 74, 2.5, 3, 1.5, 15]);
z('hirse', 'Hirse', 'trocken', 'g', '#f1c95b', [360, 10, 69, 4, 4, 6.9, 10], { fe: 1 });
z('hafer', 'Haferflocken (zart)', 'trocken', 'g', '#d9bf8c', [370, 13.5, 59, 7, 10, 4.2, 50], { fe: 1, al: ['gluten'] });
z('couscous', 'Vollkorn-Couscous', 'trocken', 'g', '#e8cf8f', [350, 12, 65, 2, 8, 3, 30], { al: ['gluten'] });
z('quinoa', 'Quinoa', 'trocken', 'g', '#e9d9b0', [360, 14, 64, 6, 7, 4.6, 47], { fe: 1 });
z('tahin', 'Sesammus (Tahin)', 'trocken', 'g', '#c8a26b', [600, 22, 10, 55, 9, 9, 420], { al: ['sesam'], ca: 1, fe: 1, tip: 'Ungeschältes Sesammus enthält besonders viel Calcium.' });
z('erdnussmus', 'Erdnussmus (100 % Erdnüsse)', 'trocken', 'g', '#a0642c', [600, 25, 12, 50, 7, 2, 50], { al: ['erdnuss'], tip: 'Ohne Zucker- und Salzzusatz.' });
z('mandelmus', 'Mandelmus', 'trocken', 'g', '#e2cba5', [620, 24, 7, 55, 10, 3.7, 260], { al: ['nuesse'], ca: 1 });
z('mandeln', 'Mandeln, gemahlen', 'trocken', 'g', '#dcc39a', [600, 24, 6, 54, 10, 3.7, 250], { al: ['nuesse'], ca: 1 });
z('passiert', 'Passierte Tomaten', 'trocken', 'g', '#c0392b', [35, 1.5, 6, 0.2, 1.2, 0.6, 15], { vc: 1, ap: [500, 'Packung'] });
z('gehackt', 'Gehackte Tomaten (Dose)', 'trocken', 'g', '#cf3d2e', [22, 1.2, 3.5, 0.2, 1, 0.6, 15], { vc: 1, ap: [400, 'Dose'] });
z('weizenmehl', 'Weizenmehl Type 405', 'trocken', 'g', '#f1e8d8', [350, 10, 72, 1, 4, 1, 15], { al: ['gluten'] });
z('mehl', 'Dinkel-Vollkornmehl', 'trocken', 'g', '#e5d3b3', [340, 13, 62, 2.5, 9, 3.2, 30], { al: ['gluten'] });
z('datteln', 'Datteln, getrocknet, entsteint', 'trocken', 'g', '#7b4a2a', [282, 2.5, 65, 0.4, 8, 1, 39]);
z('kakao', 'Backkakao, ungesüßt', 'trocken', 'g', '#5d3a1a', [350, 20, 11, 21, 30, 12, 120]);
z('staerke', 'Speisestärke', 'trocken', 'g', '#f4f1ea', [350, 0.3, 86, 0.1, 0.9, 0.5, 2]);

// Tiefkühl
z('erbsen', 'Erbsen (TK)', 'tk', 'g', '#6ab04c', [81, 5.4, 11, 0.4, 5, 1.5, 25]);
z('gruenkohl', 'Grünkohl (TK)', 'tk', 'g', '#2f5d2f', [40, 4, 3, 0.9, 4, 1.7, 150], { vc: 1, ca: 1 });
z('tkspinat', 'Blattspinat (TK)', 'tk', 'g', '#1e5631', [22, 2.5, 0.6, 0.4, 2.5, 2, 120], { fe: 1 });
z('beeren', 'Beerenmischung (TK)', 'tk', 'g', '#8e2c5f', [45, 1, 8, 0.4, 4, 0.8, 25], { vc: 1 });

z('salat', 'Kopfsalat', 'obst', 'g', '#8bc34a', [13, 1.2, 1, 0.2, 1.4, 0.6, 35], { ap: [300, 'Kopf'] });
z('champignons', 'Champignons', 'obst', 'g', '#e2d3bc', [22, 3, 0.6, 0.3, 2, 0.4, 8], { ap: [250, 'Schale'] });
z('kuerbis', 'Hokkaido-Kürbis', 'obst', 'g', '#ef8a2a', [40, 1.1, 8, 0.2, 2, 0.8, 22], { vc: 1, ap: [800, 'Stk'] });
z('radieschen', 'Radieschen', 'obst', 'g', '#d6336c', [16, 0.7, 2, 0.1, 1.6, 0.3, 25], { vc: 1, ap: [150, 'Bund'] });
z('rotebete', 'Rote Bete, gekocht (vakuumverpackt)', 'kuehl', 'g', '#8e1f4a', [40, 1.5, 8, 0.1, 2.5, 0.8, 20], { ap: [500, 'Packung'] });
z('frischkaese', 'Pflanzliche Frischkäse-Alternative', 'pflanz', 'g', '#f7f2e6', [230, 3, 6, 21, 1, 0.5, 10], { alt: 1, ap: [150, 'Becher'], tip: 'Natur-Variante wählen. In herzhaften Gerichten passt auch Hummus.' });
z('burgerbun', 'Vollkorn-Burgerbrötchen', 'brot', 'Stk', '#c98a45', [190, 7, 33, 3, 5, 1.6, 50], { al: ['gluten'], tip: 'Für die vegane Variante: ohne Milch und Butter.' });
z('sojagranulat', 'Soja-Hack (Sojagranulat, trocken)', 'trocken', 'g', '#a0703a', [340, 48, 14, 1.5, 17, 9, 250], { al: ['soja'], fe: 1, ca: 1, tip: 'Steht meist bei Reis und Hülsenfrüchten oder im Bio-Regal.' });
z('mie', 'Mie-Nudeln ohne Ei', 'trocken', 'g', '#e8c27a', [350, 11, 70, 2, 4, 1.5, 25], { al: ['gluten'], tip: 'Auf „ohne Ei“ achten – oder Vollkorn-Spaghetti nehmen.' });
z('kokos', 'Kokosraspel', 'trocken', 'g', '#f4efe4', [620, 6, 6, 62, 14, 3, 25]);
z('griess', 'Dinkel-Vollkorngrieß', 'trocken', 'g', '#ead9b0', [340, 12, 68, 2, 7, 2, 25], { al: ['gluten'] });
z('apfelmus', 'Apfelmus, ungesüßt', 'trocken', 'g', '#e6c26a', [45, 0.3, 10, 0.1, 1.5, 0.2, 5], { ap: [355, 'Glas'] });
z('tkasia', 'Asia-Gemüsemischung (TK)', 'tk', 'g', '#7fae2f', [30, 2, 4, 0.3, 2.5, 0.6, 30], { vc: 1 });
z('edamame', 'Edamame, geschält (TK)', 'tk', 'g', '#7cb342', [125, 11, 7, 5, 5, 2.3, 60], { al: ['soja'], fe: 1, ca: 1 });

// Getränke
z('wasser', 'Mineralwasser, calciumreich', 'getraenke', 'l', '#9fd3e8', null, { ca: 1, tip: 'Auf dem Etikett nach über 150 mg Calcium pro Liter schauen.' });

// Gewürze & Öle (zählen nicht als Hauptzutat)
const B = { basic: 1 };
const N0 = [0, 0, 0, 0, 0, 0, 0];
z('rapsoel', 'Rapsöl', 'gewuerz', 'ml', '#e8c547', [820, 0, 0, 92, 0, 0, 0], B);
z('olivenoel', 'Olivenöl', 'gewuerz', 'ml', '#a3a83a', [820, 0, 0, 92, 0, 0, 0], B);
z('rosinen', 'Rosinen (ungeschwefelt)', 'trocken', 'g', '#6b3f2a', [300, 3, 68, 0.6, 5, 2, 50], {});
z('loeffelbiskuit', 'Löffelbiskuits', 'trocken', 'g', '#e8c98a', [390, 8, 80, 4, 1, 1, 30], { al: ['ei', 'gluten'] });
z('schlagcreme', 'Pflanzliche Schlagcreme, aufschlagbar', 'pflanz', 'ml', '#fbf7ee', [280, 1, 8, 27, 0.5, 0.2, 10], { alt: 1, al: ['soja'], tip: 'Auf „aufschlagbar“ achten und gut gekühlt verwenden.' });
z('himbeeren', 'Himbeeren', 'obst', 'g', '#c2255c', [43, 1.3, 5, 0.3, 5, 1, 40], { vc: 1 });
z('kaffee', 'Kaffee oder Espresso, gemahlen', 'getraenke', 'g', '#3b2314', null, {});
z('gfmehl', 'Mehlmischung, glutenfrei', 'trocken', 'g', '#f3ead8', [350, 4, 79, 1, 3, 1, 15], { tip: 'Normales Weizenmehl geht auch – dann ist das Gebäck nicht glutenfrei.' });
z('lemoncurd', 'Lemon Curd, vegan', 'trocken', 'g', '#f5d020', [300, 0.5, 60, 6, 0, 0.2, 5], { tip: 'Auf „vegan“ achten – klassischer Lemon Curd enthält Butter und Ei.' });
z('joghurt', 'Naturjoghurt, ungesüßt', 'kuehl', 'g', '#fbfaf5', [65, 3.8, 4.5, 3.6, 0, 0.1, 125], { al: ['milch'], ca: 1, ap: [500, 'Becher'], tip: 'Ohne Gelatine – steht in der Zutatenliste.' });
z('frischk', 'Frischkäse natur', 'kuehl', 'g', '#fbf8ee', [250, 6, 3, 24, 0, 0.1, 85], { al: ['milch'], ap: [200, 'Becher'] });
z('kaese', 'Milder Käse, gerieben (z. B. junger Gouda)', 'kuehl', 'g', '#f6cf5a', [350, 24, 1, 28, 0, 0.3, 750], { al: ['milch'], ca: 1, ap: [200, 'Packung'], tip: 'Vegetarisch einkaufen: auf „mikrobielles Lab“ achten.' });
z('hartkaese', 'Würziger Hartkäse, gerieben', 'kuehl', 'g', '#f0dc9a', [390, 32, 0.5, 29, 0, 0.3, 1000], { al: ['milch'], ca: 1, ap: [100, 'Packung'], tip: 'Vegetarisch einkaufen: auf „mikrobielles Lab“ achten. Echter Parmesan enthält immer Kälberlab.' });
z('halloumi', 'Grillkäse (Halloumi)', 'kuehl', 'g', '#f7f0d8', [320, 22, 2, 25, 0, 0.3, 700], { al: ['milch'], ca: 1, ap: [200, 'Packung'], tip: 'Vegetarisch einkaufen: auf „mikrobielles Lab“ achten.' });
z('mozzarella', 'Mozzarella', 'kuehl', 'g', '#fdfcf6', [250, 18, 1, 19, 0, 0.2, 400], { al: ['milch'], ca: 1, ap: [125, 'Packung'], tip: 'Vegetarisch einkaufen: auf „mikrobielles Lab“ achten.' });
// Vegane Alternativen zu Ei und Gebäck
z('kichermehl', 'Kichererbsenmehl', 'trocken', 'g', '#ead08a', [350, 21, 50, 6, 11, 5, 50], { tip: 'Bei Mehl, Bio-Produkten oder im internationalen Regal. Immer ganz durchgaren.' });
z('leinsamen', 'Leinsamen, geschrotet', 'trocken', 'g', '#8a5a34', [500, 22, 5, 37, 25, 6, 200], {});
z('vbiskuit', 'Vegane Löffelbiskuits oder Zwieback', 'trocken', 'g', '#e8c98a', [390, 8, 78, 5, 2, 1, 30], { al: ['gluten'], tip: 'Auf „vegan“ achten.' });
z('milch', 'Milch', 'kuehl', 'ml', '#fdfdf8', [64, 3.4, 4.8, 3.5, 0, 0, 120], { al: ['milch'], ca: 1 });
z('butter', 'Butter', 'kuehl', 'g', '#f7e08a', [740, 0.7, 0.6, 82, 0, 0, 15], { al: ['milch'], ap: [250, 'Packung'] });
z('kondensmilch', 'Kondensmilch', 'trocken', 'ml', '#f3e6c8', [135, 6.5, 10, 7.5, 0, 0.1, 240], { al: ['milch'] });
z('mascarpone', 'Mascarpone', 'kuehl', 'g', '#fbf6e6', [400, 4.5, 4, 41, 0, 0, 80], { al: ['milch'], ap: [250, 'Becher'] });
z('sahne', 'Schlagsahne', 'kuehl', 'ml', '#fdf9ec', [300, 2.4, 3.3, 31, 0, 0, 80], { al: ['milch'], ap: [200, 'Becher'] });
z('lemoncurdb', 'Lemon Curd', 'trocken', 'g', '#f5d020', [300, 1.5, 58, 7, 0, 0.2, 10], { al: ['ei', 'milch'] });
z('puderzucker', 'Puderzucker', 'trocken', 'g', '#f7f5f0', [400, 0, 100, 0, 0, 0, 1], {});
z('konfituere', 'Gelee oder Konfitüre (z. B. Johannisbeere)', 'trocken', 'g', '#b3263a', [250, 0.3, 60, 0, 1, 0.3, 10], {});
z('biozitrone', 'Bio-Zitrone (für die Schale)', 'obst', 'Stk', '#f2d64b', null, {});
z('zucker', 'Zucker', 'gewuerz', 'g', '#f4f1ea', [400, 0, 100, 0, 0, 0, 1], B);
z('salz', 'Salz (jodiert)', 'gewuerz', 'Prise', '#ddd', N0, B);
z('pfeffer', 'Pfeffer', 'gewuerz', 'Prise', '#555', N0, B);
z('paprikapulver', 'Paprikapulver (edelsüß)', 'gewuerz', 'TL', '#c0392b', N0, B);
z('curry', 'Currypulver (mild)', 'gewuerz', 'TL', '#e1a32c', N0, B);
z('kreuzkuemmel', 'Kreuzkümmel (gemahlen)', 'gewuerz', 'TL', '#a67c35', N0, B);
z('kurkuma', 'Kurkuma', 'gewuerz', 'TL', '#f0a500', N0, B);
z('zimt', 'Zimt', 'gewuerz', 'TL', '#8b5a2b', N0, B);
z('oregano', 'Oregano (getrocknet)', 'gewuerz', 'TL', '#6b8e23', N0, B);
z('muskat', 'Muskat', 'gewuerz', 'Prise', '#9c6b3c', N0, B);
z('bruehe', 'Gemüsebrühe-Pulver (salzarm)', 'gewuerz', 'TL', '#c9a227', N0, { ...B, al: ['sellerie'] });
z('knoblauch', 'Knoblauch', 'gewuerz', 'Zehe', '#f2efe6', N0, B);
z('ingwer', 'Ingwer (frisch)', 'gewuerz', 'g', '#d9b36c', N0, B);
z('sojasauce', 'Sojasauce (salzreduziert)', 'gewuerz', 'EL', '#4a2c17', N0, { ...B, al: ['soja', 'gluten'] });
z('senf', 'Senf (mittelscharf)', 'gewuerz', 'TL', '#d4a017', N0, { ...B, al: ['senf'] });
z('essig', 'Apfelessig', 'gewuerz', 'EL', '#c79a3c', N0, B);
z('tomatenmark', 'Tomatenmark', 'gewuerz', 'EL', '#b22222', N0, B);
z('backpulver', 'Backpulver', 'gewuerz', 'TL', '#eee', N0, B);

const PROTEIN = {
  linsen: 'Linsen', bohnen: 'Bohnen', kichererbsen: 'Kichererbsen', tofu: 'Tofu', ei: 'Ei', milch: 'Milch & Käse', soja: 'Soja', erbsen: 'Erbsen', getreide: 'Vollkorn & Hirse'
};

const CATS = {
  warm: { name: 'Warme Gerichte', short: 'Warm', color: '#ff7a2f', tint: '#fff0e6' },
  kalt: { name: 'Kalte Gerichte', short: 'Kalt', color: '#1f9d8b', tint: '#e5f6f3' },
  kita: { name: 'Kita-Vesperbox', short: 'Vesperbox', color: '#3b7dd8', tint: '#e8f0fc' },
  suess: { name: 'Süßes mit wenig Zucker', short: 'Süß', color: '#d6487e', tint: '#fceaf1' }
};

/* Rezept: id, cat, t (Titel), d (Kurzbeschreibung), min, lvl, srv (Portionen), y (Ergibt),
   ing (max. 5 Hauptzutaten [id, Menge]), bas (Grundzutaten), st (max. 6 Schritte; {x ml} wird mit umgerechnet),
   p (Eiweißquelle), kid, prep, sea (Saison), safe (Kita-Sicherheit), v (Illustration) */
/* sw: Zutat → vegane Alternative: 'id' (gleiche Menge), ['id', Menge] oder Liste davon.
   Schritte: [vegetarisch|vegan] – die App zeigt die passende Fassung. ex: passt als Extra dazu, wenn es nicht vegan sein soll. */
const RECIPES = [
  // ---------- Warme Gerichte (3 Portionen) ----------
  {
    id: 'w1', cat: 'warm', t: 'Cremige Brokkoli-Pasta mit weißen Bohnen', d: 'Sahnige Soße mit weißen Bohnen und würzigem Käse.', min: 25, lvl: 'leicht', srv: 3, p: 'bohnen', kid: 1, prep: 1, sea: ['all'],
    sw: { sahne: 'hafercuisine', hartkaese: ['hefeflocken', 15] },
    ing: [['nudeln', 240], ['brokkoli', 300], ['weiss', 180], ['sahne', 150], ['hartkaese', 40]],
    bas: [['olivenoel', 10], ['knoblauch', 1], ['muskat', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Reichlich Wasser in einem großen Topf aufkochen und leicht salzen. Brokkoli in kleine Röschen teilen, den Stiel schälen und fein würfeln.',
      'Nudeln nach Packungsangabe kochen. 4 Minuten vor Ende den Brokkoli mit in den Topf geben.',
      'Inzwischen den Knoblauch fein hacken. Bohnen in einem Sieb abspülen und abtropfen lassen.',
      'Öl in einer großen Pfanne erhitzen und den Knoblauch 1 Minute andünsten. Bohnen und [Sahne|Hafer-Cuisine] zugeben und kurz aufkochen.',
      'Nudeln und Brokkoli abgießen, dabei {75 ml} Kochwasser auffangen. Alles mit der Soße mischen, bei Bedarf etwas Kochwasser zugeben.',
      '[Geriebenen Käse|Hefeflocken] unterrühren, mit Muskat und Pfeffer abschmecken.'
    ],
    v: {'k':'pasta','sauce':'#f1e6cf','items':['brokkoli','weiss'],'spr':'#e9b824'}
  },
  {
    id: 'w2', cat: 'warm', t: 'Rotes Linsen-Curry mit Kokosmilch', d: 'Mildes Curry mit Paprika und Spinat – Eisen und Vitamin C im Doppelpack.', min: 30, lvl: 'leicht', srv: 3, p: 'linsen', kid: 1, prep: 1, sea: ['herbst','winter'],
    ex: 'ein Klecks Naturjoghurt',
    ing: [['linsenrot', 190], ['kokosmilch', 300], ['paprika', 230], ['tkspinat', 230], ['reis', 190]],
    bas: [['rapsoel', 10], ['curry', 1.5], ['kurkuma', 1], ['ingwer', 8], ['bruehe', 1], ['salz', 1]],
    st: [
      'Reis nach Packungsangabe kochen (meist ca. 25 Minuten).',
      'Linsen in einem Sieb gründlich abspülen. Paprika waschen, entkernen und klein würfeln.',
      'Öl in einem Topf erhitzen. Ingwer fein reiben und mit Curry und Kurkuma 1 Minute anrösten.',
      'Linsen, Paprika, Kokosmilch, {300 ml} Wasser und Brühpulver zugeben. Aufkochen und 12 Minuten leise köcheln lassen, ab und zu umrühren.',
      'Den gefrorenen Spinat zugeben und weitere 5 Minuten köcheln, bis die Linsen weich sind.',
      'Mit wenig Salz abschmecken und mit dem Reis servieren.'
    ],
    v: {'k':'curry','sauce':'#e8913c','side':'reis','items':['paprika','tkspinat','linsenrot']}
  },
  {
    id: 'w3', cat: 'warm', t: 'Kichererbsen-Gemüse-Pfanne mit Couscous', d: 'Bunt gebratenes Gemüse, würzige Kichererbsen und ein cremiger Knoblauch-Dip.', min: 20, lvl: 'leicht', srv: 3, p: 'kichererbsen', kid: 1, prep: 1, sea: ['sommer','herbst'],
    sw: { joghurt: 'sojajoghurt' },
    ing: [['kicher', 360], ['zucchini', 230], ['paprika', 230], ['couscous', 190], ['joghurt', 190]],
    bas: [['olivenoel', 25], ['paprikapulver', 1.5], ['kreuzkuemmel', 1], ['knoblauch', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Couscous in eine Schüssel geben, mit {225 ml} kochendem Wasser übergießen, abdecken und 5 Minuten quellen lassen.',
      'Zucchini und Paprika waschen und in mundgerechte Würfel schneiden. Kichererbsen abspülen und abtropfen lassen.',
      'Öl in einer großen Pfanne erhitzen. Das Gemüse 5 Minuten bei mittlerer Hitze braten.',
      'Kichererbsen, Paprikapulver und Kreuzkümmel zugeben und weitere 4 Minuten braten.',
      'Knoblauch fein reiben und mit dem [Joghurt|Sojajoghurt], 1 Prise Salz und Pfeffer zu einem Dip verrühren.',
      'Couscous mit einer Gabel auflockern und mit Gemüse und Dip servieren.'
    ],
    v: {'k':'pan','side':'couscous','dip':'#f7f2e6','items':['kicher','zucchini','paprika']}
  },
  {
    id: 'w4', cat: 'warm', t: 'Gemüse-Omelett mit Vollkornbrot', d: 'In 15 Minuten fertig – fluffig, durchgegart und voller Gemüse.', min: 15, lvl: 'leicht', srv: 3, p: 'ei', kid: 1, prep: 0, sea: ['all'],
    sw: { ei: ['kichermehl', 150], milch: ['sojadrink', 300] },
    ing: [['ei', 6], ['milch', 60], ['paprika', 150], ['spinat', 75], ['vkbrot', 230]],
    bas: [['rapsoel', 10], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Paprika waschen, entkernen und klein würfeln. Spinat waschen und grob hacken.',
      '[Eier mit Milch, 1 Prise Salz und Pfeffer in einer Schüssel verquirlen.|Kichererbsenmehl mit Sojadrink, 1 Prise Salz und Pfeffer glatt rühren und 5 Minuten quellen lassen.]',
      'Die Hälfte des Öls in einer beschichteten Pfanne erhitzen. Die Hälfte der Paprika 2 Minuten anbraten, die Hälfte des Spinats kurz zusammenfallen lassen.',
      '[Die Hälfte der Eimasse darübergießen, Deckel auflegen und bei kleiner Hitze 5–6 Minuten stocken lassen, bis das Ei ganz fest ist.|Die Hälfte des Teigs darübergießen und mit Deckel bei mittlerer Hitze 5 Minuten braten. Wenden und weitere 3–4 Minuten braten, bis er ganz durch ist.]',
      'Omelett auf einen Teller gleiten lassen und aus dem Rest ein zweites Omelett braten.',
      'In Stücke schneiden und mit Vollkornbrot servieren.'
    ],
    v: {'k':'omelette','items':['paprika','spinat']}
  },
  {
    id: 'w5', cat: 'warm', t: 'Tofu-Brokkoli-Pfanne mit Sesamsoße', d: 'Knuspriger Calcium-Tofu, Gemüse und eine cremige Tahin-Soße.', min: 30, lvl: 'leicht', srv: 3, p: 'tofu', kid: 1, prep: 1, sea: ['all'],
    ex: 'ein Spiegelei',
    ing: [['tofu', 300], ['brokkoli', 300], ['moehre', 150], ['reis', 190], ['tahin', 30]],
    bas: [['rapsoel', 25], ['sojasauce', 1.5], ['ingwer', 8], ['knoblauch', 1]],
    st: [
      'Reis nach Packungsangabe kochen.',
      'Tofu mit Küchenpapier trocken tupfen und in 2 cm große Würfel schneiden. Brokkoli in Röschen teilen, Möhren in dünne Scheiben schneiden.',
      'Öl in einer großen Pfanne erhitzen. Tofu darin 8 Minuten rundum goldbraun braten und herausnehmen.',
      'Brokkoli und Möhren in die Pfanne geben, {40 ml} Wasser zugießen, Deckel auflegen und 6 Minuten garen.',
      'Tahin, Sojasauce, geriebenen Ingwer, gehackten Knoblauch und 4 EL Wasser glatt rühren.',
      'Tofu zurück in die Pfanne geben, die Soße unterrühren und mit dem Reis servieren.'
    ],
    v: {'k':'pan','side':'reis','drz':'#c8a26b','items':['tofu','brokkoli','moehre']}
  },
  {
    id: 'w6', cat: 'warm', t: 'Mildes Bohnen-Chili mit Reis', d: 'Familien-Chili ohne Schärfe – Erwachsene würzen am Tisch nach.', min: 30, lvl: 'leicht', srv: 3, p: 'bohnen', kid: 1, prep: 1, sea: ['herbst','winter'],
    ex: 'ein Klecks Naturjoghurt oder etwas geriebener Käse',
    ing: [['kidney', 360], ['mais', 110], ['gehackt', 600], ['paprika', 230], ['reis', 190]],
    bas: [['rapsoel', 10], ['paprikapulver', 1.5], ['kreuzkuemmel', 1], ['oregano', 1], ['knoblauch', 1], ['salz', 1]],
    st: [
      'Reis nach Packungsangabe kochen.',
      'Paprika waschen, entkernen und würfeln. Knoblauch fein hacken. Bohnen und Mais in einem Sieb abspülen.',
      'Öl in einem Topf erhitzen und die Paprika 3 Minuten anbraten. Knoblauch, Paprikapulver, Kreuzkümmel und Oregano 1 Minute mitrösten.',
      'Gehackte Tomaten, Bohnen und Mais zugeben. Aufkochen und offen 15 Minuten köcheln lassen.',
      'Mit wenig Salz abschmecken. Erwachsene können am Tisch mit Chiliflocken nachschärfen.',
      'Chili mit dem Reis servieren.'
    ],
    v: {'k':'curry','sauce':'#b8392b','side':'reis','items':['kidney','mais','paprika']}
  },
  {
    id: 'w7', cat: 'warm', t: 'Hirse-Gemüse-Pfanne mit Spiegelei', d: 'Eisenreiche Hirse mit Paprika – das Vitamin C hilft bei der Aufnahme.', min: 25, lvl: 'leicht', srv: 3, p: 'ei', kid: 1, prep: 0, sea: ['sommer','herbst'],
    sw: { ei: ['kicher', 240] },
    ing: [['hirse', 190], ['zucchini', 230], ['paprika', 230], ['ei', 3], ['fruehl', 40]],
    bas: [['rapsoel', 25], ['bruehe', 1], ['paprikapulver', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Hirse in einem Sieb heiß abspülen. Mit {375 ml} Wasser und Brühpulver aufkochen und zugedeckt bei kleiner Hitze 10 Minuten garen, dann 5 Minuten quellen lassen.',
      'Zucchini und Paprika würfeln, Frühlingszwiebeln in feine Ringe schneiden.',
      'Die Hälfte des Öls in einer großen Pfanne erhitzen und das Gemüse 6 Minuten braten. Mit Paprikapulver würzen.',
      'Die Hirse unter das Gemüse mischen und warm halten.',
      'Restliches Öl in einer zweiten Pfanne erhitzen. [Eier hineingeben und mit Deckel 5–6 Minuten braten, bis Eiweiß und Eigelb ganz fest sind.|Kichererbsen abspülen, trocken tupfen und darin 6 Minuten knusprig braten.]',
      'Hirse-Pfanne mit [je einem Spiegelei|den Kichererbsen] servieren und mit Frühlingszwiebeln bestreuen.'
    ],
    v: {'k':'egg','base':'hirse','items':['zucchini','paprika','fruehl']}
  },
  {
    id: 'w8', cat: 'warm', t: 'Linsen-Bolognese mit Vollkorn-Spaghetti', d: 'Der Klassiker in vegetarisch: rote Linsen werden in der Tomatensoße schön sämig.', min: 30, lvl: 'leicht', srv: 3, p: 'linsen', kid: 1, prep: 1, sea: ['all'],
    sw: { hartkaese: ['hefeflocken', 15] },
    ing: [['linsenrot', 150], ['passiert', 530], ['moehre', 150], ['nudeln', 300], ['hartkaese', 40]],
    bas: [['olivenoel', 10], ['tomatenmark', 1], ['oregano', 1], ['knoblauch', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Möhren schälen und sehr fein würfeln oder raspeln. Knoblauch fein hacken.',
      'Öl in einem Topf erhitzen. Möhren 3 Minuten andünsten, Knoblauch und Tomatenmark 1 Minute mitrösten.',
      'Abgespülte Linsen, passierte Tomaten, {225 ml} Wasser und Oregano zugeben. Aufkochen und 15 Minuten köcheln lassen, gelegentlich umrühren.',
      'Inzwischen die Spaghetti in leicht gesalzenem Wasser nach Packungsangabe kochen.',
      'Bolognese mit wenig Salz und Pfeffer abschmecken.',
      'Spaghetti abgießen, mit der Soße servieren und mit [geriebenem Käse|Hefeflocken] bestreuen.'
    ],
    v: {'k':'pasta','sauce':'#c0392b','items':['linsenrot','moehre'],'spr':'#e9b824'}
  },
  {
    id: 'w9', cat: 'warm', t: 'Grünkohl-Kartoffel-Pfanne mit Räuchertofu', d: 'Wintergericht mit viel Calcium aus Grünkohl und Tofu.', min: 30, lvl: 'leicht', srv: 3, p: 'tofu', kid: 1, prep: 1, sea: ['winter'],
    sw: { sahne: 'sojacuisine' },
    ing: [['kartoffel', 600], ['gruenkohl', 340], ['raeuchertofu', 150], ['zwiebel', 75], ['sahne', 150]],
    bas: [['rapsoel', 25], ['senf', 1], ['muskat', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Kartoffeln schälen, in 2 cm große Würfel schneiden und in Salzwasser 12 Minuten kochen. Abgießen.',
      'Zwiebel und Räuchertofu klein würfeln.',
      'Öl in einer großen Pfanne erhitzen. Tofu und Zwiebel 5 Minuten anbraten.',
      'Den gefrorenen Grünkohl zugeben und 8 Minuten unter Rühren garen.',
      'Kartoffeln, [Sahne|Soja-Cuisine] und Senf unterrühren und 3 Minuten erhitzen.',
      'Mit Muskat, Pfeffer und wenig Salz abschmecken.'
    ],
    v: {'k':'pan','items':['kartoffel','gruenkohl','raeuchertofu','zwiebel']}
  },
  {
    id: 'w10', cat: 'warm', t: 'Süßkartoffel-Bohnen-Eintopf mit Erdnussmus', d: 'Wärmender Eintopf, cremig durch Erdnussmus.', min: 30, lvl: 'leicht', srv: 3, p: 'bohnen', kid: 1, prep: 1, sea: ['herbst','winter'],
    ex: 'ein Klecks Naturjoghurt',
    ing: [['suesskart', 380], ['schwarz', 360], ['gehackt', 300], ['tkspinat', 230], ['erdnussmus', 45]],
    bas: [['rapsoel', 10], ['kreuzkuemmel', 1], ['paprikapulver', 1], ['bruehe', 1], ['ingwer', 8]],
    st: [
      'Süßkartoffeln schälen und in 1,5 cm große Würfel schneiden. Ingwer fein reiben.',
      'Öl in einem Topf erhitzen. Süßkartoffeln und Ingwer mit Kreuzkümmel und Paprikapulver 2 Minuten anbraten.',
      'Tomaten, {375 ml} Wasser und Brühpulver zugeben, aufkochen und 12 Minuten köcheln lassen.',
      'Bohnen abspülen und mit dem gefrorenen Spinat zugeben. Weitere 6 Minuten köcheln.',
      'Erdnussmus mit etwas heißer Brühe glatt rühren und unter den Eintopf mischen.',
      'Abschmecken und servieren – dazu passt Vollkornbrot.'
    ],
    v: {'k':'curry','sauce':'#d9682b','items':['suesskart','schwarz','tkspinat']}
  },
  {
    id: 'w11', cat: 'warm', t: 'Spaghetti Bolognese mit Soja-Hack', d: 'Wie der Klassiker – Soja-Hack bringt Biss und viel Eiweiß.', min: 30, lvl: 'leicht', srv: 3, p: 'soja', kid: 1, prep: 1, sea: ['all'],
    ex: 'geriebener Käse',
    ing: [['nudeln', 300], ['sojagranulat', 75], ['passiert', 500], ['moehre', 150], ['zwiebel', 80]],
    bas: [['olivenoel', 15], ['tomatenmark', 1], ['oregano', 1], ['bruehe', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Soja-Hack mit {200 ml} heißem Wasser und dem Brühpulver übergießen und 10 Minuten quellen lassen.',
      'Zwiebel und Möhren schälen und sehr fein würfeln.',
      'Öl in einem Topf erhitzen. Soja-Hack gut ausdrücken und 5 Minuten krümelig braten. Zwiebel, Möhren und Tomatenmark 3 Minuten mitbraten.',
      'Passierte Tomaten und Oregano zugeben und 12 Minuten leise köcheln lassen.',
      'Inzwischen die Spaghetti in leicht gesalzenem Wasser nach Packungsangabe kochen.',
      'Soße mit wenig Salz und Pfeffer abschmecken und mit den Spaghetti servieren.'
    ],
    v: {'k':'pasta','sauce':'#b8392b','items':['sojagranulat','moehre']}
  },
  {
    id: 'w12', cat: 'warm', t: 'One-Pot-Tomaten-Linsen-Nudeln', d: 'Alles in einem Topf – die roten Linsen machen die Soße cremig.', min: 25, lvl: 'leicht', srv: 3, p: 'linsen', kid: 1, prep: 1, sea: ['all'],
    sw: { hartkaese: ['hefeflocken', 15] },
    ing: [['nudeln', 250], ['linsenrot', 100], ['passiert', 500], ['zucchini', 200], ['hartkaese', 40]],
    bas: [['olivenoel', 15], ['knoblauch', 1], ['oregano', 1], ['bruehe', 1], ['salz', 1]],
    st: [
      'Zucchini klein würfeln, Knoblauch fein hacken. Linsen in einem Sieb abspülen.',
      'Öl in einem großen Topf erhitzen, Zucchini und Knoblauch 2 Minuten andünsten.',
      'Nudeln, Linsen, passierte Tomaten, {500 ml} Wasser, Brühpulver und Oregano zugeben und aufkochen.',
      'Zugedeckt bei mittlerer Hitze 12–14 Minuten köcheln, dabei öfter umrühren, bis die Nudeln gar sind.',
      '[Geriebenen Käse|Hefeflocken] unterrühren und mit wenig Salz abschmecken.'
    ],
    v: {'k':'pasta','sauce':'#c0392b','items':['zucchini','linsenrot'],'spr':'#e9b824'}
  },
  {
    id: 'w13', cat: 'warm', t: 'Cremige Spinat-Nudeln mit Kichererbsen', d: 'Grüne Rahmsoße mit Spinat – Tomaten liefern das Vitamin C.', min: 25, lvl: 'leicht', srv: 3, p: 'kichererbsen', kid: 1, prep: 1, sea: ['all'],
    sw: { sahne: 'hafercuisine' },
    ing: [['nudeln', 300], ['kicher', 240], ['tkspinat', 225], ['tomate', 300], ['sahne', 150]],
    bas: [['olivenoel', 15], ['knoblauch', 1], ['muskat', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Nudeln in leicht gesalzenem Wasser nach Packungsangabe kochen.',
      'Tomaten würfeln, Knoblauch fein hacken. Kichererbsen abspülen.',
      'Öl in einer großen Pfanne erhitzen. Knoblauch und gefrorenen Spinat bei mittlerer Hitze 6 Minuten auftauen lassen.',
      '[Sahne|Hafer-Cuisine] und Kichererbsen zugeben und 3 Minuten köcheln.',
      'Tomaten unterheben und mit Muskat, Salz und Pfeffer abschmecken.',
      'Nudeln abgießen und mit der Soße mischen.'
    ],
    v: {'k':'pasta','sauce':'#4f8a3a','items':['kicher','tomate','tkspinat']}
  },
  {
    id: 'w14', cat: 'warm', t: 'Kichererbsen-Burger', d: 'Saftige Patties aus Kichererbsen und Haferflocken – mit Salat und Tomate.', min: 30, lvl: 'mittel', srv: 3, p: 'kichererbsen', kid: 1, prep: 0, sea: ['all'],
    ex: 'eine Scheibe Käse auf dem Patty',
    ing: [['burgerbun', 3], ['kicher', 240], ['hafer', 50], ['salat', 60], ['tomate', 150]],
    bas: [['rapsoel', 20], ['tomatenmark', 1], ['paprikapulver', 1], ['kreuzkuemmel', 0.5], ['senf', 1], ['salz', 1]],
    st: [
      'Kichererbsen abspülen, gut abtropfen lassen und mit einer Gabel fein zerdrücken.',
      'Haferflocken, Tomatenmark, Paprikapulver, Kreuzkümmel und 1 Prise Salz unterkneten. 5 Minuten quellen lassen.',
      'Mit feuchten Händen 3 flache Patties formen.',
      'Öl in einer Pfanne erhitzen und die Patties pro Seite 4–5 Minuten goldbraun braten.',
      'Brötchen aufschneiden und kurz rösten. Salat waschen, Tomaten in Scheiben schneiden.',
      'Brötchen mit Senf bestreichen und mit Salat, Patty und Tomate belegen. Für das Kind in kleine Stücke schneiden.'
    ],
    v: {'k':'burger','patty':'#c9893f'}
  },
  {
    id: 'w15', cat: 'warm', t: 'Schwarze-Bohnen-Burger', d: 'Kräftige Bohnen-Patties – schnell gemacht.', min: 25, lvl: 'mittel', srv: 3, p: 'bohnen', kid: 1, prep: 0, sea: ['all'],
    sw: { ei: ['leinsamen', 10] },
    ex: 'eine Scheibe Käse auf dem Patty',
    ing: [['burgerbun', 3], ['schwarz', 240], ['hafer', 40], ['ei', 1], ['salat', 60]],
    bas: [['rapsoel', 20], ['tomatenmark', 1], ['paprikapulver', 1], ['kreuzkuemmel', 0.5], ['salz', 1]],
    st: [
      'Bohnen abspülen, abtropfen lassen und mit einer Gabel grob zerdrücken.',
      '[Ei, Haferflocken, Tomatenmark und Gewürze unterrühren und 5 Minuten quellen lassen.|Leinsamen mit 3 EL Wasser verrühren und 5 Minuten quellen lassen. Mit Haferflocken, Tomatenmark und Gewürzen unter die Bohnen kneten.]',
      '3 Patties formen und in Öl pro Seite 4–5 Minuten braten, bis sie ganz fest sind.',
      'Brötchen aufschneiden und kurz rösten. Salat waschen.',
      'Brötchen mit Salat und Patty belegen. Für das Kind in Stücke schneiden.'
    ],
    v: {'k':'burger','patty':'#3f3540'}
  },
  {
    id: 'w16', cat: 'warm', t: 'Räuchertofu-Burger mit Joghurt-Soße', d: 'Knusprige Tofuscheiben und eine milde Burgersoße.', min: 20, lvl: 'leicht', srv: 3, p: 'tofu', kid: 1, prep: 0, sea: ['all'],
    sw: { joghurt: 'sojajoghurt' },
    ing: [['burgerbun', 3], ['raeuchertofu', 200], ['salat', 60], ['tomate', 150], ['joghurt', 100]],
    bas: [['rapsoel', 15], ['senf', 1], ['tomatenmark', 1], ['paprikapulver', 0.5]],
    st: [
      'Räuchertofu in 6 dünne Scheiben schneiden.',
      'Öl in einer Pfanne erhitzen und den Tofu pro Seite 3 Minuten knusprig braten.',
      '[Joghurt|Sojajoghurt] mit Senf, Tomatenmark und Paprikapulver zu einer Burgersoße verrühren.',
      'Salat waschen, Tomaten in Scheiben schneiden. Brötchen aufschneiden und kurz rösten.',
      'Brötchen mit Soße bestreichen und mit Salat, je 2 Tofuscheiben und Tomate belegen.'
    ],
    v: {'k':'burger','patty':'#b08d57'}
  },
  {
    id: 'w17', cat: 'warm', t: 'Gebratener Reis mit Ei und Erbsen', d: 'Asiatischer Pfannen-Klassiker – am besten mit Reis vom Vortag.', min: 30, lvl: 'leicht', srv: 3, p: 'ei', kid: 1, prep: 1, sea: ['all'],
    sw: { ei: ['edamame', 150] },
    ing: [['reis', 190], ['ei', 3], ['erbsen', 150], ['moehre', 150], ['fruehl', 40]],
    bas: [['rapsoel', 20], ['sojasauce', 1.5], ['ingwer', 8], ['knoblauch', 1]],
    st: [
      'Reis nach Packungsangabe kochen und gut ausdampfen lassen (oder Reis vom Vortag nehmen).',
      'Möhren klein würfeln, Frühlingszwiebeln in Ringe schneiden, Ingwer und Knoblauch fein reiben.',
      'Öl in einer großen Pfanne erhitzen. Möhren 4 Minuten braten, Erbsen, Ingwer und Knoblauch 2 Minuten mitbraten.',
      'Gemüse an den Rand schieben, [Eier in die Mitte geben und unter Rühren vollständig stocken lassen.|Edamame in die Mitte geben und 4 Minuten braten.]',
      'Reis zugeben und alles 3–4 Minuten kräftig braten.',
      'Mit Sojasauce abschmecken und mit Frühlingszwiebeln bestreuen.'
    ],
    v: {'k':'pan','base':'reis','items':['ei_scr','erbsen','moehre','fruehl']}
  },
  {
    id: 'w18', cat: 'warm', t: 'Asia-Nudelpfanne mit Tofu und Erdnusssoße', d: 'Mild-nussige Soße und buntes Gemüse – in 20 Minuten auf dem Tisch.', min: 20, lvl: 'leicht', srv: 3, p: 'tofu', kid: 1, prep: 1, sea: ['all'],
    ex: 'ein Spiegelei',
    ing: [['mie', 200], ['tofu', 200], ['tkasia', 400], ['erdnussmus', 40], ['fruehl', 30]],
    bas: [['rapsoel', 20], ['sojasauce', 1.5], ['ingwer', 8], ['knoblauch', 1]],
    st: [
      'Nudeln nach Packungsangabe garen und abgießen.',
      'Tofu trocken tupfen und würfeln. Öl in einer großen Pfanne erhitzen und den Tofu 6 Minuten rundum braten.',
      'Gefrorenes Gemüse zugeben und 6 Minuten unter Rühren braten.',
      'Erdnussmus, Sojasauce, geriebenen Ingwer und Knoblauch mit {100 ml} warmem Wasser glatt rühren.',
      'Nudeln und Soße in die Pfanne geben und 2 Minuten durchschwenken.',
      'Mit Frühlingszwiebeln bestreuen. Für das Kind die Nudeln etwas klein schneiden.'
    ],
    v: {'k':'pan','nood':1,'items':['tofu','tkasia','fruehl']}
  },
  {
    id: 'w19', cat: 'warm', t: 'Mildes Kokos-Curry mit Kichererbsen und Brokkoli', d: 'Thai-Curry für die ganze Familie – ganz ohne Schärfe.', min: 30, lvl: 'leicht', srv: 3, p: 'kichererbsen', kid: 1, prep: 1, sea: ['all'],
    ex: 'ein Klecks Naturjoghurt',
    ing: [['kicher', 240], ['kokosmilch', 300], ['brokkoli', 300], ['paprika', 150], ['reis', 190]],
    bas: [['rapsoel', 10], ['curry', 1.5], ['ingwer', 8], ['sojasauce', 1], ['bruehe', 0.5]],
    st: [
      'Reis nach Packungsangabe kochen.',
      'Brokkoli in kleine Röschen teilen, Paprika in Streifen schneiden, Kichererbsen abspülen.',
      'Öl in einem Topf erhitzen, geriebenen Ingwer und Curry 1 Minute anrösten.',
      'Kokosmilch, {100 ml} Wasser und Brühpulver zugeben und aufkochen.',
      'Brokkoli, Paprika und Kichererbsen zugeben und 8 Minuten köcheln lassen.',
      'Mit Sojasauce abschmecken und mit dem Reis servieren.'
    ],
    v: {'k':'curry','sauce':'#f0d49c','side':'reis','items':['kicher','brokkoli','paprika']}
  },
  {
    id: 'w20', cat: 'warm', t: 'Asiatische Nudelsuppe mit Tofu', d: 'Wärmende Brühe mit Nudeln, Pilzen und Tofu – einfach und mild.', min: 20, lvl: 'leicht', srv: 3, p: 'tofu', kid: 1, prep: 0, sea: ['herbst','winter'],
    ex: 'ein hart gekochtes Ei',
    ing: [['mie', 150], ['tofu', 200], ['champignons', 150], ['moehre', 100], ['fruehl', 30]],
    bas: [['bruehe', 2], ['sojasauce', 1.5], ['ingwer', 8], ['rapsoel', 10]],
    st: [
      'Champignons in Scheiben, Möhren in dünne Stifte, Frühlingszwiebeln in Ringe schneiden. Tofu würfeln.',
      'Öl in einem Topf erhitzen, Champignons und Möhren 3 Minuten anbraten.',
      '{1000 ml} Wasser, Brühpulver und geriebenen Ingwer zugeben und aufkochen.',
      'Nudeln und Tofu zugeben und nach Packungsangabe 4–5 Minuten garen.',
      'Mit Sojasauce abschmecken und mit Frühlingszwiebeln bestreuen.',
      'Für das Kind die Nudeln mit der Küchenschere kürzer schneiden und etwas abkühlen lassen.'
    ],
    v: {'k':'curry','sauce':'#e8c77a','nood':1,'items':['tofu','champignons','moehre','fruehl']}
  },
  {
    id: 'w21', cat: 'warm', t: 'Bratkartoffeln mit Spinat-Rührei', d: 'Deftig und schnell – das Rührei wird ganz durchgegart.', min: 30, lvl: 'leicht', srv: 3, p: 'ei', kid: 1, prep: 0, sea: ['all'],
    sw: { ei: ['kichermehl', 120], milch: ['sojadrink', 240] },
    ing: [['kartoffel', 600], ['ei', 5], ['spinat', 100], ['fruehl', 30], ['milch', 50]],
    bas: [['rapsoel', 25], ['paprikapulver', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Kartoffeln schälen, in dünne Scheiben schneiden und in Salzwasser 5 Minuten vorkochen. Abgießen und ausdampfen lassen.',
      'Öl in einer großen Pfanne erhitzen und die Kartoffeln 12–15 Minuten goldbraun braten, öfter wenden. Mit Paprikapulver würzen.',
      '[Eier mit Milch|Kichererbsenmehl mit Sojadrink], Salz und Pfeffer [verquirlen|glatt rühren]. Spinat grob hacken, Frühlingszwiebeln in Ringe schneiden.',
      'Kartoffeln an den Rand schieben, Spinat und Frühlingszwiebeln kurz anbraten.',
      '[Eimasse zugeben und unter Rühren vollständig stocken lassen.|Teig zugeben, 3 Minuten stocken lassen, dann in Stücke teilen und 4–5 Minuten braten, bis nichts mehr flüssig ist.]'
    ],
    v: {'k':'pan','items':['kartoffel','ei_scr','spinat','fruehl']}
  },
  {
    id: 'w22', cat: 'warm', t: 'Mexikanische Reispfanne mit Bohnen', d: 'Bunte One-Pan-Pfanne – mild gewürzt, Erwachsene schärfen nach.', min: 30, lvl: 'leicht', srv: 3, p: 'bohnen', kid: 1, prep: 1, sea: ['herbst','winter'],
    ex: 'etwas geriebener Käse',
    ing: [['reis', 190], ['kidney', 240], ['mais', 140], ['paprika', 230], ['zwiebel', 80]],
    bas: [['rapsoel', 15], ['paprikapulver', 2], ['kreuzkuemmel', 1], ['tomatenmark', 1], ['bruehe', 1]],
    st: [
      'Zwiebel und Paprika würfeln. Bohnen und Mais abspülen.',
      'Öl in einer großen Pfanne mit Deckel erhitzen, Zwiebel und Paprika 3 Minuten anbraten.',
      'Reis, Tomatenmark und Gewürze zugeben und 1 Minute mitrösten.',
      '{500 ml} Wasser und Brühpulver zugießen, aufkochen und zugedeckt bei kleiner Hitze 20 Minuten garen (am schnellsten mit Parboiled-Vollkornreis).',
      'Bohnen und Mais unterheben und 3 Minuten mit erhitzen.'
    ],
    v: {'k':'pan','base':'reis','items':['kidney','mais','paprika']}
  },
  {
    id: 'w23', cat: 'warm', t: 'Burrito-Wraps mit Bohnen und Reis', d: 'Warm gefüllte Wraps – gut vorzubereiten und zum Mitnehmen.', min: 30, lvl: 'leicht', srv: 3, p: 'bohnen', kid: 1, prep: 1, sea: ['all'],
    sw: { joghurt: 'sojajoghurt' },
    ing: [['wraps', 5], ['schwarz', 240], ['reis', 100], ['paprika', 150], ['joghurt', 100]],
    bas: [['rapsoel', 10], ['kreuzkuemmel', 1], ['paprikapulver', 1], ['salz', 1]],
    st: [
      'Reis nach Packungsangabe kochen.',
      'Paprika würfeln und in Öl 4 Minuten braten.',
      'Bohnen abspülen, zugeben, mit Kreuzkümmel, Paprikapulver und Salz würzen und leicht zerdrücken.',
      'Reis unter die Bohnenmischung heben.',
      'Wraps kurz erwärmen, mit [Joghurt|Sojajoghurt] bestreichen und die Füllung daraufgeben.',
      'Seiten einschlagen, fest aufrollen und halbieren.'
    ],
    v: {'k':'wraps','items':['schwarz','paprika']}
  },
  {
    id: 'w24', cat: 'warm', t: 'Bohnen-Mais-Quesadillas mit Käse', d: 'Knusprige Tortilla-Ecken mit geschmolzenem Käse.', min: 20, lvl: 'leicht', srv: 3, p: 'bohnen', kid: 1, prep: 0, sea: ['all'],
    sw: { kaese: ['hefeflocken', 15] },
    ing: [['wraps', 6], ['kidney', 240], ['mais', 140], ['paprika', 150], ['kaese', 120]],
    bas: [['rapsoel', 10], ['paprikapulver', 1], ['kreuzkuemmel', 0.5]],
    st: [
      'Bohnen abspülen und mit einer Gabel grob zerdrücken.',
      'Paprika fein würfeln und mit Mais, [Käse|Hefeflocken] und Gewürzen unter die Bohnen mischen.',
      '3 Wraps mit der Mischung bestreichen und mit je einem zweiten Wrap belegen.',
      'Wenig Öl in einer großen Pfanne erhitzen und jede Quesadilla pro Seite 2–3 Minuten knusprig braten.',
      'In Ecken schneiden und warm servieren.'
    ],
    v: {'k':'wedges','items':['kidney','mais','paprika']}
  },
  {
    id: 'w25', cat: 'warm', t: 'Kürbis-Linsen-Suppe mit Kokosmilch', d: 'Samtige Wintersuppe – Hokkaido muss nicht geschält werden.', min: 30, lvl: 'leicht', srv: 3, p: 'linsen', kid: 1, prep: 1, sea: ['herbst','winter'],
    ex: 'ein Klecks Naturjoghurt',
    ing: [['kuerbis', 600], ['linsenrot', 150], ['kokosmilch', 200], ['moehre', 150], ['vkbrot', 150]],
    bas: [['rapsoel', 10], ['curry', 1], ['ingwer', 8], ['bruehe', 1.5], ['salz', 1]],
    st: [
      'Kürbis waschen, entkernen und mit Schale würfeln. Möhren schälen und würfeln.',
      'Öl in einem Topf erhitzen, Gemüse und geriebenen Ingwer mit Curry 3 Minuten anbraten.',
      'Abgespülte Linsen, {800 ml} Wasser und Brühpulver zugeben. Aufkochen und 15 Minuten köcheln lassen.',
      'Kokosmilch zugeben und alles fein pürieren.',
      'Mit wenig Salz abschmecken und mit Vollkornbrot servieren.'
    ],
    v: {'k':'curry','sauce':'#ec9a3a','items':['kuerbis'],'swirl':1}
  },
  {
    id: 'w26', cat: 'warm', t: 'Pasta mit Erbsen-Pesto', d: 'Leuchtend grünes Pesto aus Erbsen, Mandeln und Zitrone.', min: 20, lvl: 'leicht', srv: 3, p: 'erbsen', kid: 1, prep: 1, sea: ['fruehling','sommer'],
    sw: { hartkaese: ['hefeflocken', 15] },
    ing: [['nudeln', 300], ['erbsen', 300], ['mandeln', 30], ['hartkaese', 40], ['zitrone', 20]],
    bas: [['olivenoel', 30], ['knoblauch', 0.5], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Nudeln in leicht gesalzenem Wasser nach Packungsangabe kochen.',
      'Erbsen in wenig Wasser 3 Minuten garen und abgießen. Eine Handvoll zum Bestreuen beiseitelegen.',
      'Erbsen mit Mandeln, [geriebenem Käse|Hefeflocken], Zitronensaft, Öl, Knoblauch und 4 EL Nudelwasser fein pürieren.',
      'Mit Salz und Pfeffer abschmecken.',
      'Nudeln abgießen, mit dem Pesto mischen und mit den übrigen Erbsen bestreuen.'
    ],
    v: {'k':'pasta','sauce':'#7cbf4a','items':['erbsen'],'spr':'#dcc39a'}
  },

  // ---------- Kalte Gerichte (3 Portionen) ----------
  {
    id: 'k1', cat: 'kalt', t: 'Hummus-Gemüse-Wraps', d: 'Knackige Rohkost und cremiger Hummus – schnell gerollt.', min: 15, lvl: 'leicht', srv: 3, p: 'kichererbsen', kid: 1, prep: 0, sea: ['all'],
    ex: 'zerbröselter Feta',
    ing: [['wraps', 5], ['hummus', 150], ['paprika', 150], ['gurke', 150], ['spinat', 45]],
    bas: [['paprikapulver', 1], ['pfeffer', 1]],
    st: [
      'Paprika und Gurke waschen und in dünne Streifen schneiden. Spinat waschen und trocken schütteln.',
      'Wraps kurz in einer trockenen Pfanne erwärmen, damit sie geschmeidig werden.',
      'Jeden Wrap dünn mit Hummus bestreichen und leicht mit Paprikapulver bestäuben.',
      'Spinat, Paprika- und Gurkenstreifen auf das untere Drittel legen.',
      'Seiten einschlagen und von unten fest aufrollen. Schräg halbieren.',
      'Für das Kind die Rolle in schmale Scheiben schneiden.'
    ],
    v: {'k':'wraps','items':['paprika','gurke','spinat']}
  },
  {
    id: 'k2', cat: 'kalt', t: 'Bunte Quinoa-Bowl mit schwarzen Bohnen', d: 'Sattmacher-Bowl mit Avocado, Mais und Paprika.', min: 25, lvl: 'leicht', srv: 3, p: 'bohnen', kid: 1, prep: 1, sea: ['sommer','herbst'],
    ex: 'zerbröselter Feta',
    ing: [['quinoa', 190], ['schwarz', 360], ['mais', 110], ['paprika', 230], ['avocado', 230]],
    bas: [['olivenoel', 25], ['essig', 1.5], ['kreuzkuemmel', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Quinoa in einem Sieb gründlich abspülen. Mit {375 ml} Wasser aufkochen und 15 Minuten bei kleiner Hitze garen. Etwas abkühlen lassen.',
      'Bohnen und Mais abspülen und abtropfen lassen.',
      'Paprika klein würfeln. Avocado halbieren, den Kern entfernen und das Fruchtfleisch würfeln.',
      'Öl, Essig, Kreuzkümmel, Salz und Pfeffer zu einem Dressing verrühren.',
      'Quinoa auf Schalen verteilen und Bohnen, Mais, Paprika und Avocado darauf anrichten.',
      'Mit dem Dressing beträufeln. Zum Vorbereiten die Avocado erst kurz vor dem Essen schneiden.'
    ],
    v: {'k':'bowl','base':'quinoa','items':['schwarz','mais','paprika','avocado']}
  },
  {
    id: 'k3', cat: 'kalt', t: 'Eiersalat-Brote mit Gurke', d: 'Cremiger Eiersalat mit Joghurt statt Mayo.', min: 20, lvl: 'leicht', srv: 3, p: 'ei', kid: 1, prep: 1, sea: ['all'],
    sw: { ei: ['kicher', 300], joghurt: 'sojajoghurt' },
    ing: [['ei', 5], ['joghurt', 110], ['vkbrot', 300], ['gurke', 110], ['fruehl', 25]],
    bas: [['senf', 1], ['salz', 1], ['pfeffer', 1], ['paprikapulver', 1]],
    st: [
      '[Eier in kochendes Wasser legen und 10 Minuten hart kochen. Kalt abschrecken und abkühlen lassen.|Kichererbsen abspülen und gut abtropfen lassen.]',
      'Inzwischen Gurke in dünne Scheiben und Frühlingszwiebeln in feine Ringe schneiden.',
      '[Joghurt|Sojajoghurt] mit Senf, 1 Prise Salz und Pfeffer verrühren.',
      '[Eier pellen, klein hacken|Kichererbsen mit einer Gabel grob zerdrücken] und mit den Frühlingszwiebeln unter die Joghurtcreme heben.',
      'Brot mit Gurkenscheiben belegen und den [Eiersalat|Kichererbsen-Salat] daraufgeben.',
      'Mit etwas Paprikapulver bestreuen. Der Salat hält sich 2 Tage im Kühlschrank.'
    ],
    v: {'k':'bread','top':'#f6e7a0','items':['ei','fruehl'],'under':'gurke'}
  },
  {
    id: 'k4', cat: 'kalt', t: 'Linsensalat mit Paprika und Spinat', d: 'Eisenreiche Linsen treffen Vitamin-C-reiche Paprika.', min: 15, lvl: 'leicht', srv: 3, p: 'linsen', kid: 1, prep: 1, sea: ['all'],
    ex: 'zerbröselter Feta oder ein hart gekochtes Ei',
    ing: [['linsendose', 400], ['paprika', 230], ['gurke', 150], ['spinat', 75], ['vkbrot', 230]],
    bas: [['olivenoel', 25], ['essig', 1.5], ['senf', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Linsen in einem Sieb abspülen und gut abtropfen lassen.',
      'Paprika und Gurke in kleine Würfel schneiden. Spinat waschen und grob hacken.',
      'Öl, Essig, Senf, Salz und Pfeffer in einer großen Schüssel verrühren.',
      'Linsen, Gemüse und Spinat zugeben und gut mischen.',
      '10 Minuten ziehen lassen, damit die Linsen das Dressing aufnehmen.',
      'Mit Vollkornbrot servieren.'
    ],
    v: {'k':'salad','items':['linsendose','paprika','gurke','spinat']}
  },
  {
    id: 'k5', cat: 'kalt', t: 'Kalter Sesam-Nudelsalat mit Tofu', d: 'Perfekt zum Vorbereiten – schmeckt am nächsten Tag noch besser.', min: 25, lvl: 'leicht', srv: 3, p: 'tofu', kid: 1, prep: 1, sea: ['all'],
    ex: 'ein hart gekochtes Ei',
    ing: [['nudeln', 230], ['tofu', 230], ['brokkoli', 230], ['moehre', 150], ['tahin', 45]],
    bas: [['sojasauce', 1.5], ['essig', 1], ['rapsoel', 10], ['ingwer', 4]],
    st: [
      'Nudeln nach Packungsangabe kochen, 3 Minuten vor Ende die Brokkoliröschen mitgaren. Abgießen und kalt abschrecken.',
      'Tofu trocken tupfen und in kleine Würfel schneiden. Möhren grob raspeln.',
      'Öl in einer Pfanne erhitzen und den Tofu 6 Minuten goldbraun braten. Abkühlen lassen.',
      'Tahin, Sojasauce, Essig, geriebenen Ingwer und 5 EL Wasser zu einer cremigen Soße verrühren.',
      'Nudeln, Brokkoli, Möhren und Tofu mit der Soße mischen.',
      'Kalt servieren – hält sich 2 Tage im Kühlschrank.'
    ],
    v: {'k':'pasta','sauce':'#e3cc9c','items':['tofu','brokkoli','moehre'],'cold':1}
  },
  {
    id: 'k6', cat: 'kalt', t: 'Couscous-Salat mit Kichererbsen und Zitrone', d: 'Frisch, zitronig und in 15 Minuten fertig.', min: 15, lvl: 'leicht', srv: 3, p: 'kichererbsen', kid: 1, prep: 1, sea: ['fruehling','sommer'],
    ex: 'zerbröselter Feta',
    ing: [['couscous', 190], ['kicher', 180], ['gurke', 150], ['tomate', 230], ['zitrone', 30]],
    bas: [['olivenoel', 25], ['kreuzkuemmel', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Couscous mit {225 ml} kochendem Wasser übergießen, abdecken und 5 Minuten quellen lassen. Mit einer Gabel auflockern.',
      'Kichererbsen abspülen und abtropfen lassen.',
      'Gurke und Tomaten in kleine Würfel schneiden.',
      'Zitronensaft, Öl, Kreuzkümmel, Salz und Pfeffer verrühren.',
      'Alles in einer Schüssel mischen und 5 Minuten ziehen lassen.'
    ],
    v: {'k':'salad','base':'couscous','items':['kicher','gurke','tomate']}
  },
  {
    id: 'k7', cat: 'kalt', t: 'Weiße-Bohnen-Aufstrich mit Rohkost', d: 'Selbstgemachter Aufstrich mit Sesammus – liefert Eiweiß und Calcium.', min: 15, lvl: 'leicht', srv: 3, p: 'bohnen', kid: 1, prep: 1, sea: ['all'],
    ex: 'ein hart gekochtes Ei',
    ing: [['weiss', 180], ['tahin', 25], ['vkbrot', 300], ['moehre', 150], ['paprika', 150]],
    bas: [['olivenoel', 10], ['knoblauch', 0.5], ['paprikapulver', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Bohnen abspülen und abtropfen lassen.',
      'Bohnen mit Tahin, Öl, einer halben Knoblauchzehe, 3 EL Wasser und 1 Prise Salz fein pürieren.',
      'Mit Paprikapulver und Pfeffer abschmecken.',
      'Möhren schälen und in Sticks schneiden, Paprika in Streifen schneiden.',
      'Brot dick mit dem Aufstrich bestreichen und mit der Rohkost servieren.',
      'Für das Kind die Möhren fein raspeln statt Sticks – wegen Verschluckungsgefahr.'
    ],
    v: {'k':'bread','top':'#efe7d4','items':[],'sticks':['moehre','paprika']}
  },
  {
    id: 'k8', cat: 'kalt', t: 'Hirse-Bowl mit Räuchertofu und Knoblauch-Dip', d: 'Herzhafte Bowl mit knusprigen Tofuwürfeln und frischem Gemüse.', min: 25, lvl: 'leicht', srv: 3, p: 'tofu', kid: 1, prep: 1, sea: ['all'],
    sw: { joghurt: 'sojajoghurt' },
    ing: [['hirse', 150], ['raeuchertofu', 150], ['gurke', 150], ['moehre', 150], ['joghurt', 150]],
    bas: [['rapsoel', 10], ['bruehe', 1], ['knoblauch', 0.5], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Hirse heiß abspülen, mit {300 ml} Wasser und Brühpulver aufkochen und 10 Minuten zugedeckt garen. 5 Minuten quellen und dann abkühlen lassen.',
      'Räuchertofu würfeln und im Öl 5 Minuten knusprig braten.',
      'Gurke würfeln, Möhren grob raspeln.',
      '[Joghurt|Sojajoghurt] mit fein geriebenem Knoblauch, Salz und Pfeffer verrühren.',
      'Hirse in Schalen verteilen, Gemüse und Tofu daraufgeben und mit dem Dip servieren.'
    ],
    v: {'k':'bowl','base':'hirse','dip':'#f7f2e6','items':['raeuchertofu','gurke','moehre']}
  },
  {
    id: 'k9', cat: 'kalt', t: 'Kartoffelsalat mit Ei und Joghurt-Dressing', d: 'Leichter Kartoffelsalat ganz ohne Mayonnaise.', min: 30, lvl: 'leicht', srv: 3, p: 'ei', kid: 1, prep: 1, sea: ['fruehling','sommer'],
    sw: { ei: ['kicher', 180], joghurt: 'sojajoghurt' },
    ing: [['kartoffel', 600], ['ei', 3], ['joghurt', 150], ['gurke', 150], ['fruehl', 30]],
    bas: [['senf', 1], ['essig', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Kartoffeln mit Schale in Salzwasser ca. 20 Minuten garen. [Die Eier in den letzten 10 Minuten mitkochen.|Kichererbsen abspülen und abtropfen lassen.]',
      'Kartoffeln [und Eier |]abgießen, kalt abschrecken und kurz abkühlen lassen.',
      'Inzwischen [Joghurt|Sojajoghurt] mit Senf, Essig, Salz und Pfeffer verrühren. Gurke in dünne Scheiben, Frühlingszwiebeln in Ringe schneiden.',
      'Kartoffeln pellen und in Scheiben schneiden.[ Eier pellen und würfeln.|]',
      'Alles vorsichtig mit dem Dressing mischen.'
    ],
    v: {'k':'salad','items':['kartoffel','ei','gurke','fruehl'],'drz':'#f7f2e6'}
  },
  {
    id: 'k10', cat: 'kalt', t: 'Bohnen-Wraps mit Avocado-Creme', d: 'Cremige Avocado, Bohnen und Tomaten – schnell gerollt.', min: 15, lvl: 'leicht', srv: 3, p: 'bohnen', kid: 1, prep: 0, sea: ['all'],
    ex: 'etwas geriebener Käse',
    ing: [['wraps', 5], ['avocado', 200], ['kidney', 240], ['tomate', 150], ['salat', 60]],
    bas: [['kreuzkuemmel', 0.5], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Avocado halbieren, entkernen und das Fruchtfleisch mit einer Gabel zu einer Creme zerdrücken. Mit Salz und Pfeffer würzen.',
      'Bohnen abspülen, abtropfen lassen, leicht zerdrücken und mit Kreuzkümmel würzen.',
      'Tomaten würfeln, Salat waschen und in Streifen schneiden.',
      'Wraps mit der Avocado-Creme bestreichen, Bohnen, Tomaten und Salat daraufgeben.',
      'Fest aufrollen und schräg halbieren.'
    ],
    v: {'k':'wraps','items':['kidney','tomate','avocado']}
  },
  {
    id: 'k11', cat: 'kalt', t: 'Eiersalat-Wraps mit Gurke', d: 'Eiersalat mit Joghurt statt Mayo – im Wrap zum Mitnehmen.', min: 20, lvl: 'leicht', srv: 3, p: 'ei', kid: 1, prep: 1, sea: ['all'],
    sw: { ei: ['kicher', 300], joghurt: 'sojajoghurt' },
    ing: [['wraps', 5], ['ei', 5], ['joghurt', 100], ['gurke', 150], ['salat', 60]],
    bas: [['senf', 1], ['paprikapulver', 0.5], ['salz', 1], ['pfeffer', 1]],
    st: [
      '[Eier 10 Minuten hart kochen, kalt abschrecken und pellen.|Kichererbsen abspülen und gut abtropfen lassen.]',
      '[Eier fein hacken und mit Joghurt|Kichererbsen grob zerdrücken und mit Sojajoghurt], Senf, Salz und Pfeffer verrühren.',
      'Gurke in dünne Stifte schneiden, Salat waschen.',
      'Wraps mit Salat belegen, [Eiersalat|Kichererbsen-Salat] und Gurke daraufgeben.',
      'Fest aufrollen und halbieren.'
    ],
    v: {'k':'wraps','items':['ei','gurke','salat']}
  },
  {
    id: 'k12', cat: 'kalt', t: 'Asiatischer Nudelsalat mit Edamame', d: 'Nussige Soße, knackiges Gemüse und eiweißreiche Edamame.', min: 20, lvl: 'leicht', srv: 3, p: 'soja', kid: 1, prep: 1, sea: ['all'],
    ex: 'ein hart gekochtes Ei',
    ing: [['mie', 200], ['edamame', 200], ['moehre', 150], ['gurke', 150], ['erdnussmus', 40]],
    bas: [['sojasauce', 1.5], ['essig', 1], ['rapsoel', 10], ['ingwer', 5]],
    st: [
      'Nudeln nach Packungsangabe garen, in den letzten 3 Minuten die Edamame mitgaren. Abgießen und kalt abschrecken.',
      'Möhren grob raspeln, Gurke in dünne Stifte schneiden.',
      'Erdnussmus, Sojasauce, Essig, Öl, geriebenen Ingwer und 4 EL Wasser glatt rühren.',
      'Alles in einer Schüssel mit der Soße mischen.',
      'Für das Kind die Edamame leicht zerdrücken.'
    ],
    v: {'k':'pasta','sauce':'#d9b67a','items':['edamame','moehre','gurke']}
  },
  {
    id: 'k13', cat: 'kalt', t: 'Italienischer Nudelsalat mit weißen Bohnen', d: 'Bunter Sommer-Nudelsalat mit Kräuter-Dressing.', min: 25, lvl: 'leicht', srv: 3, p: 'bohnen', kid: 1, prep: 1, sea: ['fruehling','sommer'],
    ex: 'Mozzarella in kleinen Würfeln',
    ing: [['nudeln', 250], ['weiss', 240], ['tomate', 200], ['gurke', 150], ['paprika', 150]],
    bas: [['olivenoel', 30], ['essig', 2], ['oregano', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Nudeln nach Packungsangabe kochen, abgießen und kalt abschrecken.',
      'Bohnen abspülen und abtropfen lassen.',
      'Tomaten, Gurke und Paprika klein würfeln.',
      'Öl, Essig, Oregano, Salz und Pfeffer verrühren.',
      'Alles mischen und mindestens 10 Minuten ziehen lassen.'
    ],
    v: {'k':'pasta','sauce':'#f0e2c0','items':['weiss','tomate','gurke','paprika']}
  },
  {
    id: 'k14', cat: 'kalt', t: 'Kichererbsen-Salat-Brote', d: 'Zerdrückte Kichererbsen mit Joghurt – herzhaft wie Thunfischsalat.', min: 15, lvl: 'leicht', srv: 3, p: 'kichererbsen', kid: 1, prep: 1, sea: ['all'],
    sw: { joghurt: 'sojajoghurt' },
    ing: [['kicher', 240], ['joghurt', 100], ['vkbrot', 300], ['gurke', 150], ['mais', 70]],
    bas: [['senf', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Kichererbsen abspülen, abtropfen lassen und mit einer Gabel grob zerdrücken.',
      '[Joghurt|Sojajoghurt], Senf, Salz und Pfeffer unterrühren.',
      'Gurke fein würfeln, Mais abtropfen lassen und beides unterheben.',
      'Brot mit dem Kichererbsen-Salat bestreichen und servieren.'
    ],
    v: {'k':'bread','top':'#e8d4a0','items':['kicher','mais'],'under':'gurke'}
  },
  {
    id: 'k15', cat: 'kalt', t: 'Räuchertofu-Aufstrich-Brote mit Radieschen', d: 'Würziger Aufstrich aus Räuchertofu – hält 3 Tage im Kühlschrank.', min: 15, lvl: 'leicht', srv: 3, p: 'tofu', kid: 1, prep: 1, sea: ['all'],
    sw: { joghurt: 'sojajoghurt' },
    ing: [['raeuchertofu', 150], ['joghurt', 80], ['vkbrot', 300], ['radieschen', 150], ['fruehl', 20]],
    bas: [['tomatenmark', 1], ['paprikapulver', 0.5], ['pfeffer', 1]],
    st: [
      'Räuchertofu grob zerbröseln.',
      'Mit [Joghurt|Sojajoghurt], Tomatenmark und Paprikapulver fein pürieren.',
      'Radieschen in dünne Scheiben, Frühlingszwiebeln in feine Ringe schneiden.',
      'Brot mit dem Aufstrich bestreichen und mit Radieschen und Frühlingszwiebeln belegen.',
      'Für das Kind die Radieschen sehr dünn hobeln oder weglassen.'
    ],
    v: {'k':'bread','top':'#d9a986','items':['radieschen','fruehl']}
  },
  {
    id: 'k16', cat: 'kalt', t: 'Rote-Bete-Linsen-Salat mit Apfel', d: 'Fruchtig-erdiger Wintersalat mit viel Eisen.', min: 15, lvl: 'leicht', srv: 3, p: 'linsen', kid: 1, prep: 1, sea: ['herbst','winter'],
    ex: 'zerbröselter Feta',
    ing: [['rotebete', 250], ['linsendose', 265], ['apfel', 150], ['salat', 60], ['vkbrot', 200]],
    bas: [['olivenoel', 25], ['essig', 2], ['senf', 1], ['salz', 1], ['pfeffer', 1]],
    st: [
      'Linsen abspülen und abtropfen lassen.',
      'Rote Bete und Apfel in kleine Würfel schneiden.',
      'Öl, Essig, Senf, Salz und Pfeffer verrühren.',
      'Linsen, Rote Bete und Apfel mit dem Dressing mischen.',
      'Auf Salatblättern anrichten und mit Vollkornbrot servieren.'
    ],
    v: {'k':'salad','items':['rotebete','linsendose','apfel','salat']}
  },

  // ---------- Kita-Vesperbox (1 Box = 1 Kind, 3 Snacks, ohne Dip) ----------
  {
    id: 'v1', cat: 'kita', t: 'Vesperbox: Eierkuchen-Röllchen, Gurke & Cracker', d: 'Kleine Eierkuchen zum Aufrollen, dazu Gurke und Cracker.', min: 15, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'ei', kid: 1, prep: 1, sea: ['all'],
    sw: { ei: ['kichermehl', 10], milch: ['haferdrink', 75] },
    ing: [['mehl', 30], ['ei', 1], ['milch', 60], ['gurke', 60], ['cracker', 15]],
    bas: [['rapsoel', 5]],
    st: [
      '[Mehl, Ei und Milch glatt rühren.|Mehl, Kichererbsenmehl und Haferdrink glatt rühren und 5 Minuten quellen lassen.]',
      'Wenig Öl in einer beschichteten Pfanne erhitzen und 2 kleine Eierkuchen pro Seite 2 Minuten durchbacken.',
      'Abkühlen lassen, aufrollen und in Röllchen schneiden.',
      'Gurke in dünne Sticks schneiden.',
      'Röllchen, Gurke und Cracker in die drei Fächer der Box legen.'
    ],
    safe: ['Eierkuchen vollständig durchbacken.','Tipp: am Vorabend backen – die Röllchen schmecken kalt.'],
    v: {'k':'box','c':['roll:#eec36a','gurke','cracker']}
  },
  {
    id: 'v2', cat: 'kita', t: 'Vesperbox: Hummus-Wrap-Schnecken, Paprika & Apfel', d: 'Wrap mit Hummus bestrichen und in Schnecken geschnitten.', min: 10, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'kichererbsen', kid: 1, prep: 1, sea: ['all'],
    ing: [['wraps', 1], ['hummus', 25], ['paprika', 50], ['apfel', 60]],
    bas: [],
    st: [
      'Wrap dünn mit Hummus bestreichen, fest aufrollen und in 2 cm breite Schnecken schneiden.',
      'Paprika in dünne Streifen schneiden.',
      'Apfel entkernen und in hauchdünne Spalten schneiden.',
      'Alles in die Fächer der Box legen.'
    ],
    safe: ['Apfel hauchdünn schneiden – rohe Apfelstücke sind hart.'],
    v: {'k':'box','c':['roll:#e3c58f','paprika','apfel']}
  },
  {
    id: 'v3', cat: 'kita', t: 'Vesperbox: Ei, Brotwürfel & Kirschtomaten', d: 'Hart gekochtes Ei, Butterbrot-Würfel und geviertelte Tomaten.', min: 15, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'ei', kid: 1, prep: 0, sea: ['all'],
    sw: { ei: ['kicher', 40], butter: 'margarine' },
    ing: [['ei', 1], ['vkbrot', 40], ['butter', 5], ['kirschtomaten', 50]],
    bas: [],
    st: [
      '[Ei 10 Minuten hart kochen, abschrecken, pellen und längs vierteln.|Kichererbsen mit einer Gabel fein zerdrücken, mit 1 TL Haferflocken verkneten, 4 kleine Taler formen und in wenig Öl pro Seite 3 Minuten braten. Abkühlen lassen.]',
      'Brot dünn mit [Butter|Margarine] bestreichen und in kleine Würfel schneiden.',
      'Kirschtomaten längs vierteln.',
      'Alles in die Fächer der Box legen.'
    ],
    safe: ['Kirschtomaten immer längs vierteln.','Ei nur ganz hart gekocht mitgeben.'],
    v: {'k':'box','c':['eihalb','brot:#f3dc6b','kirschtomaten']}
  },
  {
    id: 'v4', cat: 'kita', t: 'Vesperbox: Tofu-Sticks, Cracker & Mandarine', d: 'Knusprig gebratene Tofu-Sticks liefern Eiweiß und Calcium.', min: 15, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'tofu', kid: 1, prep: 1, sea: ['herbst','winter'],
    ing: [['tofu', 50], ['cracker', 15], ['mandarine', 60]],
    bas: [['rapsoel', 5], ['paprikapulver', 0.25]],
    st: [
      'Tofu trocken tupfen und in fingerdicke Sticks schneiden.',
      'In wenig Öl mit etwas Paprikapulver rundum 5 Minuten goldbraun braten und abkühlen lassen.',
      'Mandarine schälen und in Spalten teilen.',
      'Sticks, Cracker und Mandarine in die Box legen.'
    ],
    safe: ['Sticks so dick wie ein Kinderfinger schneiden.'],
    v: {'k':'box','c':['nugget:#e6c070','cracker','mandarine']}
  },
  {
    id: 'v5', cat: 'kita', t: 'Vesperbox: Linsen-Bällchen, Gurke & Trauben', d: 'Weiche Bällchen aus roten Linsen – eisenreich und kalt lecker.', min: 25, lvl: 'mittel', srv: 1, y: '1 Vesperbox', p: 'linsen', kid: 1, prep: 1, sea: ['all'],
    ex: 'ein paar kleine Mozzarella-Würfel',
    ing: [['linsenrot', 25], ['hafer', 10], ['gurke', 50], ['trauben', 60]],
    bas: [['tomatenmark', 0.25], ['rapsoel', 5]],
    st: [
      'Linsen abspülen und in {80 ml} Wasser 10 Minuten weich kochen, abgießen.',
      'Mit Haferflocken und Tomatenmark verkneten und 4–5 kleine Bällchen formen.',
      'In wenig Öl rundum 6 Minuten braten, bis sie fest sind. Abkühlen lassen.',
      'Gurke in Halbmonde schneiden, Trauben längs vierteln.',
      'Alles in die Fächer der Box legen.'
    ],
    safe: ['Bällchen leicht flach drücken.','Trauben immer längs vierteln.','Tipp: gleich die 5-fache Menge machen und einfrieren.'],
    v: {'k':'box','c':['ball:#c96a3b','gurke','trauben']}
  },
  {
    id: 'v6', cat: 'kita', t: 'Vesperbox: Gemüse-Ei-Muffin, Paprika & Banane', d: 'Mini-Muffins mit Zucchini – perfektes Fingerfood.', min: 25, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'ei', kid: 1, prep: 1, sea: ['all'],
    sw: { ei: ['kichermehl', 25] },
    ing: [['ei', 1], ['zucchini', 30], ['hafer', 10], ['paprika', 40], ['banane', 60]],
    bas: [['rapsoel', 5]],
    st: [
      'Ofen auf 180 °C (Umluft 160 °C) vorheizen und 2 Mulden einer Muffinform fetten.',
      'Zucchini fein raspeln, ausdrücken und mit [Ei und Haferflocken|Kichererbsenmehl, Haferflocken und 3 EL Wasser] verrühren.',
      'In die Mulden füllen und 18 Minuten backen, bis die Muffins ganz durchgebacken sind.',
      'Paprika in dünne Streifen, Banane in Scheiben schneiden.',
      'Abgekühlte Muffins mit Paprika und Banane in die Box legen.'
    ],
    safe: ['Muffins vollständig durchbacken.','Tipp: gleich 12 Muffins backen und einfrieren.'],
    v: {'k':'box','c':['muffin','paprika','banane']}
  },
  {
    id: 'v7', cat: 'kita', t: 'Vesperbox: Frischkäse-Brot, Gurke & Birne', d: 'Brotquadrate mit Frischkäse.', min: 5, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'getreide', kid: 1, prep: 0, sea: ['all'],
    sw: { frischk: 'frischkaese' },
    ing: [['vkbrot', 40], ['frischk', 15], ['gurke', 50], ['birne', 60]],
    bas: [],
    st: [
      'Brot mit [dem Frischkäse|der Frischkäse-Alternative] bestreichen und in kleine Quadrate schneiden.',
      'Gurke in dünne Sticks schneiden.',
      'Birne entkernen und in dünne Spalten schneiden.',
      'Alles in die Fächer der Box legen.'
    ],
    safe: ['Nur reife, weiche Birne verwenden.'],
    v: {'k':'box','c':['brot:#f7f2e6','gurke','birne']}
  },
  {
    id: 'v8', cat: 'kita', t: 'Vesperbox: Hirse-Möhren-Taler, Mandarine & Cracker', d: 'Goldene Taler aus Hirse – liefern Eisen, die Mandarine Vitamin C.', min: 25, lvl: 'mittel', srv: 1, y: '1 Vesperbox', p: 'getreide', kid: 1, prep: 1, sea: ['herbst','winter'],
    ex: 'ein Klecks Naturjoghurt zum Dippen',
    ing: [['hirse', 25], ['moehre', 30], ['hafer', 10], ['mandarine', 60], ['cracker', 10]],
    bas: [['rapsoel', 5]],
    st: [
      'Hirse heiß abspülen und in {60 ml} Wasser 10 Minuten garen, 5 Minuten quellen lassen.',
      'Möhre fein raspeln und mit Hirse und Haferflocken verkneten.',
      '3–4 kleine Taler formen und in Öl pro Seite 4 Minuten durchbraten.',
      'Mandarine schälen und in Spalten teilen.',
      'Abgekühlte Taler, Mandarine und Cracker in die Box legen.'
    ],
    safe: ['Taler flach formen, damit sie ganz durchgaren.'],
    v: {'k':'box','c':['taler:#f0b04a','mandarine','cracker']}
  },
  {
    id: 'v9', cat: 'kita', t: 'Vesperbox: Bananen-Pfannkuchen, Heidelbeeren & Gurke', d: 'Mini-Pfannkuchen aus Banane und Hafer.', min: 15, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'ei', kid: 1, prep: 1, sea: ['sommer','herbst'],
    sw: { ei: ['mehl', 20] },
    ing: [['banane', 50], ['ei', 1], ['hafer', 15], ['heidelbeeren', 40], ['gurke', 50]],
    bas: [['rapsoel', 5]],
    st: [
      'Banane zerdrücken und mit [Ei und Haferflocken|Mehl, Haferflocken und 2 EL Wasser] verrühren.',
      'In wenig Öl 3 kleine Pfannkuchen pro Seite 2 Minuten durchbacken.',
      'Heidelbeeren halbieren, Gurke in Sticks schneiden.',
      'Abgekühlte Pfannkuchen mit Heidelbeeren und Gurke in die Box legen.'
    ],
    safe: ['Heidelbeeren halbieren.','Pfannkuchen vollständig durchbacken.'],
    v: {'k':'box','c':['taler:#d9a24a','heidelbeeren','gurke']}
  },
  {
    id: 'v10', cat: 'kita', t: 'Vesperbox: Rührei-Wrap, Tomaten & Apfel', d: 'Wrap mit Rührei, in Scheiben geschnitten.', min: 10, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'ei', kid: 1, prep: 0, sea: ['all'],
    sw: { ei: ['kichermehl', 25] },
    ing: [['wraps', 1], ['ei', 1], ['kirschtomaten', 40], ['apfel', 60]],
    bas: [['rapsoel', 5]],
    st: [
      '[Ei verquirlen und in wenig Öl unter Rühren vollständig stocken lassen.|Kichererbsenmehl mit 4 EL Wasser glatt rühren, in wenig Öl 3 Minuten stocken lassen, in Stücke teilen und 3 Minuten fertig braten.]',
      '[Rührei|Kichererbsen-Rührei] auf dem Wrap verteilen, fest aufrollen und in Scheiben schneiden.',
      'Kirschtomaten längs vierteln.',
      'Apfel in hauchdünne Spalten schneiden.',
      'Alles in die Fächer der Box legen.'
    ],
    safe: ['Füllung ganz durchgaren.','Kirschtomaten längs vierteln.'],
    v: {'k':'box','c':['roll:#f6d55c','kirschtomaten','apfel']}
  },
  {
    id: 'v11', cat: 'kita', t: 'Vesperbox: Edamame, Cracker & Kiwi', d: 'Grüne Sojabohnen als Eiweiß-Snack, dazu Cracker und Kiwi.', min: 10, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'soja', kid: 1, prep: 1, sea: ['all'],
    ex: 'ein paar kleine Mozzarella-Würfel',
    ing: [['edamame', 40], ['cracker', 15], ['kiwi', 50]],
    bas: [],
    st: [
      'Edamame nach Packungsangabe 4 Minuten garen, abschrecken und halbieren oder leicht zerdrücken.',
      'Kiwi schälen und in kleine Stücke schneiden.',
      'Edamame, Cracker und Kiwi in die Box legen.'
    ],
    safe: ['Edamame halbieren oder zerdrücken – ganze Bohnen können verschluckt werden.'],
    v: {'k':'box','c':['edamame','cracker','kiwi']}
  },
  {
    id: 'v12', cat: 'kita', t: 'Vesperbox: Hummus-Brot, Möhren & Birne', d: 'Brotquadrate mit Hummus, weich gedünstete Möhren und Birne.', min: 15, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'kichererbsen', kid: 1, prep: 1, sea: ['all'],
    ex: 'ein hart gekochtes Ei in Achteln',
    ing: [['vkbrot', 40], ['hummus', 20], ['moehre', 60], ['birne', 60]],
    bas: [],
    st: [
      'Möhren schälen, in Sticks schneiden und 5 Minuten in wenig Wasser weich dünsten. Abkühlen lassen.',
      'Brot dünn mit Hummus bestreichen und in Quadrate schneiden.',
      'Birne in dünne Spalten schneiden.',
      'Alles in die Fächer der Box legen.'
    ],
    safe: ['Möhren weich dünsten – rohe Möhrensticks sind für Zweijährige zu hart.'],
    v: {'k':'box','c':['brot:#e3c58f','moehre','birne']}
  },
  {
    id: 'v13', cat: 'kita', t: 'Vesperbox: Tofu-Nuggets, Gurke & Trauben', d: 'Knusprig panierte Tofu-Würfel – kalt genauso lecker.', min: 20, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'tofu', kid: 1, prep: 1, sea: ['all'],
    ing: [['tofu', 50], ['paniermehl', 10], ['gurke', 50], ['trauben', 60]],
    bas: [['rapsoel', 10]],
    st: [
      'Tofu in kleine Würfel schneiden, mit 1 TL Wasser befeuchten und in Paniermehl wälzen.',
      'In Öl rundum 6 Minuten knusprig braten und auf Küchenpapier abkühlen lassen.',
      'Gurke in Halbmonde schneiden, Trauben längs vierteln.',
      'Alles in die Fächer der Box legen.'
    ],
    safe: ['Trauben immer längs vierteln.'],
    v: {'k':'box','c':['nugget:#c69c6d','gurke','trauben']}
  },
  {
    id: 'v14', cat: 'kita', t: 'Vesperbox: Erbsen-Nudeln, Paprika & Banane', d: 'Kleine Portion Nudeln mit Erbsen zum Pieksen.', min: 15, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'erbsen', kid: 1, prep: 1, sea: ['all'],
    ex: 'ein paar kleine Mozzarella-Würfel',
    ing: [['nudeln', 30], ['erbsen', 30], ['paprika', 40], ['banane', 60]],
    bas: [['olivenoel', 5]],
    st: [
      'Nudeln nach Packungsangabe kochen, in den letzten 3 Minuten die Erbsen mitgaren.',
      'Abgießen, mit dem Öl mischen und abkühlen lassen. Erbsen leicht zerdrücken.',
      'Paprika in Streifen, Banane in Scheiben schneiden.',
      'Nudeln, Paprika und Banane in die Box legen. Gabel nicht vergessen.'
    ],
    safe: ['Erbsen leicht zerdrücken.'],
    v: {'k':'box','c':['noodle','paprika','banane']}
  },
  {
    id: 'v15', cat: 'kita', t: 'Vesperbox: Zucchini-Waffel, Apfel & Gurke', d: 'Herzhafte Waffel mit Gemüse – lässt sich gut in Stücke teilen.', min: 15, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'ei', kid: 1, prep: 1, sea: ['all'],
    sw: { ei: ['kichermehl', 15] },
    ing: [['mehl', 25], ['ei', 1], ['zucchini', 30], ['apfel', 60], ['gurke', 50]],
    bas: [['rapsoel', 5], ['backpulver', 0.25]],
    st: [
      'Zucchini fein raspeln und gut ausdrücken.',
      'Mit Mehl, [Ei, Backpulver und 2 EL|Kichererbsenmehl, Backpulver und 5 EL] Wasser verrühren.',
      'Im Waffeleisen 1–2 Waffeln 4 Minuten durchbacken (oder als kleine Taler in der Pfanne).',
      'Apfel hauchdünn schneiden, Gurke in Sticks schneiden.',
      'Abgekühlte Waffel in Stücke teilen und alles in die Box legen.'
    ],
    safe: ['Waffel vollständig durchbacken.','Apfel hauchdünn schneiden.'],
    v: {'k':'box','c':['waffle','apfel','gurke']}
  },
  {
    id: 'v16', cat: 'kita', t: 'Vesperbox: Quesadilla-Ecken, Gurke & Mandarine', d: 'Wrap mit zerdrückten Bohnen und mildem Käse, knusprig gebraten.', min: 15, lvl: 'leicht', srv: 1, y: '1 Vesperbox', p: 'bohnen', kid: 1, prep: 1, sea: ['herbst','winter'],
    sw: { kaese: ['mais', 20] },
    ing: [['wraps', 1], ['kidney', 30], ['kaese', 15], ['gurke', 50], ['mandarine', 60]],
    bas: [],
    st: [
      'Bohnen fein zerdrücken, mit dem [Käse|Mais] mischen und auf eine Hälfte des Wraps streichen.',
      'Wrap zuklappen und in einer Pfanne ohne Fett pro Seite 2 Minuten knusprig braten.',
      'Abkühlen lassen und in kleine Ecken schneiden.',
      'Gurke in Sticks schneiden, Mandarine in Spalten teilen.',
      'Alles in die Fächer der Box legen.'
    ],
    safe: ['Bohnen fein zerdrücken. Jungen, milden Käse nehmen – er ist weniger salzig.'],
    v: {'k':'box','c':['wedge','gurke','mandarine']}
  },

  // ---------- Süßes mit wenig Zucker (3 Portionen) ----------
  {
    id: 's1', cat: 'suess', t: 'Bananen-Hafer-Muffins mit Beeren', d: 'Süß nur durch reife Bananen – ideal auch für die Brotdose.', min: 30, lvl: 'leicht', srv: 3, y: 'ca. 9 Muffins', p: null, kid: 1, prep: 1, sea: ['all'],
    sw: { milch: 'haferdrink' },
    ing: [['banane', 270], ['hafer', 110], ['mehl', 75], ['milch', 110], ['beeren', 75]],
    bas: [['rapsoel', 40], ['backpulver', 1.5], ['zimt', 1]],
    st: [
      'Ofen auf 180 °C (Umluft 160 °C) vorheizen. Muffinform mit Papierförmchen auslegen.',
      'Bananen in einer Schüssel mit einer Gabel fein zerdrücken.',
      '[Milch|Haferdrink] und Öl unterrühren.',
      'Haferflocken, Mehl, Backpulver und Zimt mischen und nur kurz unter die Bananenmasse rühren.',
      'Gefrorene Beeren vorsichtig unterheben und den Teig auf 9 Förmchen verteilen.',
      '20 Minuten backen, bis ein Holzstäbchen sauber herauskommt.'
    ],
    v: {'k':'muffins','items':['beeren']}
  },
  {
    id: 's2', cat: 'suess', t: 'Apfel-Zimt-Porridge mit Beeren', d: 'Wärmendes Frühstück mit Calcium aus der Milch.', min: 10, lvl: 'leicht', srv: 3, p: 'milch', kid: 1, prep: 0, sea: ['herbst','winter'],
    sw: { milch: 'sojadrink' },
    ing: [['hafer', 120], ['milch', 450], ['apfel', 230], ['beeren', 110], ['mandelmus', 25]],
    bas: [['zimt', 1]],
    st: [
      'Haferflocken mit [der Milch|dem Sojadrink] in einem Topf aufkochen.',
      'Apfel waschen, entkernen und fein reiben.',
      'Apfel und Zimt unterrühren und bei kleiner Hitze 4 Minuten quellen lassen, dabei umrühren.',
      'Beeren in einem kleinen Topf oder in der Mikrowelle auftauen.',
      'Porridge in Schalen füllen und mit Beeren und einem Klecks Mandelmus servieren.'
    ],
    v: {'k':'porridge','base':'#e9dcc2','items':['apfel','beeren'],'drz':'#e2cba5'}
  },
  {
    id: 's3', cat: 'suess', t: 'Bananen-Pancakes mit warmen Beeren', d: 'Kleine, fluffige Pancakes ohne Zucker.', min: 20, lvl: 'leicht', srv: 3, y: 'ca. 12 kleine Pancakes', p: 'ei', kid: 1, prep: 0, sea: ['all'],
    sw: { ei: ['leinsamen', 15], milch: ['haferdrink', 120] },
    ing: [['banane', 180], ['ei', 2], ['hafer', 75], ['milch', 60], ['beeren', 110]],
    bas: [['rapsoel', 10], ['zimt', 0.5], ['backpulver', 0.5]],
    st: [
      'Bananen mit einer Gabel fein zerdrücken.',
      '[Eier, Milch|Leinsamen, Haferdrink], Haferflocken, Backpulver und Zimt unterrühren. [5|10] Minuten quellen lassen.',
      'Wenig Öl in einer beschichteten Pfanne erhitzen.',
      'Je 1 EL Teig als kleinen Pancake in die Pfanne geben und pro Seite 2–3 Minuten bei mittlerer Hitze durchbacken.',
      'Beeren kurz erwärmen und zu den Pancakes servieren.'
    ],
    v: {'k':'pancakes','items':['beeren','banane']}
  },
  {
    id: 's4', cat: 'suess', t: 'Dattel-Hafer-Kugeln', d: 'Schoko-Kugeln, nur durch Datteln gesüßt – ohne Backen.', min: 15, lvl: 'leicht', srv: 3, y: 'ca. 12 Kugeln', p: null, kid: 1, prep: 1, sea: ['all'],
    ing: [['datteln', 110], ['hafer', 75], ['mandeln', 45], ['kakao', 8]],
    bas: [['zimt', 0.5]],
    st: [
      'Datteln 5 Minuten in heißem Wasser einweichen, dann abgießen.',
      'Datteln mit Haferflocken, gemahlenen Mandeln, Kakao, Zimt und 2 EL Wasser im Mixer zu einer klebrigen Masse pürieren.',
      'Mit feuchten Händen 12 kleine Kugeln formen.',
      'Für Kleinkinder die Kugeln zu flachen Talern drücken.',
      'Mindestens 15 Minuten kalt stellen. Halten sich 5 Tage im Kühlschrank.'
    ],
    v: {'k':'balls','col':'#6b4226'}
  },
  {
    id: 's5', cat: 'suess', t: 'Beeren-Joghurt-Bowl mit Hafer-Crunch', d: 'Cremig, fruchtig und knusprig – mit Calcium aus dem Joghurt.', min: 10, lvl: 'leicht', srv: 3, p: 'milch', kid: 1, prep: 0, sea: ['all'],
    sw: { joghurt: 'sojajoghurt' },
    ing: [['joghurt', 380], ['beeren', 230], ['hafer', 60], ['banane', 90]],
    bas: [['rapsoel', 10], ['zimt', 0.5]],
    st: [
      'Beeren auftauen lassen oder kurz in der Mikrowelle erwärmen und leicht zerdrücken.',
      'Haferflocken mit Öl und Zimt in einer Pfanne 3–4 Minuten goldbraun rösten. Abkühlen lassen.',
      'Banane in Scheiben schneiden.',
      '[Joghurt|Sojajoghurt] auf Schalen verteilen.',
      'Beeren, Banane und Hafer-Crunch darauf verteilen.'
    ],
    v: {'k':'porridge','base':'#f7f2e6','items':['beeren','banane','hafer']}
  },
  {
    id: 's6', cat: 'suess', t: 'Apfel-Crumble ohne Zucker', d: 'Warme Äpfel unter knusprigen Hafer-Mandel-Streuseln.', min: 30, lvl: 'leicht', srv: 3, p: null, kid: 1, prep: 0, sea: ['herbst','winter'],
    sw: { butter: 'margarine' },
    ing: [['apfel', 450], ['hafer', 90], ['mehl', 40], ['butter', 45], ['mandeln', 30]],
    bas: [['zimt', 1]],
    st: [
      'Ofen auf 200 °C (Umluft 180 °C) vorheizen.',
      'Äpfel entkernen, in kleine Würfel schneiden und in eine Auflaufform geben. Mit der Hälfte des Zimts mischen.',
      'Haferflocken, Mehl, gemahlene Mandeln und restlichen Zimt mischen.',
      '[Butter|Margarine] in Flöckchen zugeben und mit den Fingern zu Streuseln verkneten.',
      'Streusel auf den Äpfeln verteilen und 20 Minuten goldbraun backen.',
      'Lauwarm servieren – dazu passt [Naturjoghurt|Soja-Joghurtalternative].'
    ],
    v: {'k':'crumble'}
  },
  {
    id: 's7', cat: 'suess', t: 'Hirsebrei mit Apfel und Beeren', d: 'Eisenreiche Hirse plus Vitamin C aus Beeren.', min: 25, lvl: 'leicht', srv: 3, p: null, kid: 1, prep: 1, sea: ['herbst','winter'],
    sw: { milch: 'haferdrink' },
    ing: [['hirse', 120], ['milch', 530], ['apfel', 150], ['beeren', 150], ['mandelmus', 25]],
    bas: [['zimt', 0.5]],
    st: [
      'Hirse in einem Sieb heiß abspülen.',
      'Mit [der Milch|dem Haferdrink] aufkochen und zugedeckt bei kleiner Hitze 15 Minuten quellen lassen, dabei gelegentlich umrühren.',
      'Apfel fein reiben und mit Zimt unterrühren.',
      'Weitere 5 Minuten ziehen lassen.',
      'Mit aufgetauten Beeren und Mandelmus servieren.'
    ],
    v: {'k':'porridge','base':'#f3e2a8','items':['apfel','beeren'],'drz':'#e2cba5'}
  },
  {
    id: 's8', cat: 'suess', t: 'Schoko-Dattel-Pudding', d: 'Selbstgemachter Pudding – süß nur durch Datteln.', min: 15, lvl: 'leicht', srv: 3, p: 'milch', kid: 1, prep: 1, sea: ['all'],
    sw: { milch: 'sojadrink' },
    ing: [['milch', 380], ['datteln', 55], ['staerke', 25], ['kakao', 11]],
    bas: [],
    st: [
      'Datteln klein schneiden und mit {300 ml} [Milch|Sojadrink] fein pürieren.',
      'Stärke und Kakao mit [der restlichen Milch|dem restlichen Sojadrink] glatt rühren.',
      'Die Dattelmilch in einem Topf aufkochen.',
      'Stärkemischung unter Rühren einrühren und 1 Minute köcheln lassen, bis der Pudding andickt.',
      'In Schälchen füllen und abkühlen lassen.'
    ],
    v: {'k':'pudding','col':'#5d3a1a'}
  },
  {
    id: 's9', cat: 'suess', t: 'Apfel-Eierkuchen mit Zimt', d: 'Dünne Eierkuchen mit eingebackenen Apfelscheiben – ohne Zucker.', min: 20, lvl: 'leicht', srv: 3, y: 'ca. 6 Eierkuchen', p: 'ei', kid: 1, prep: 0, sea: ['all'],
    sw: { ei: ['kichermehl', 30], milch: ['haferdrink', 330] },
    ing: [['mehl', 150], ['ei', 2], ['milch', 300], ['apfel', 200]],
    bas: [['rapsoel', 15], ['zimt', 1]],
    st: [
      'Mehl, [Eier und Milch|Kichererbsenmehl und Haferdrink] zu einem glatten Teig verrühren und 5 Minuten quellen lassen.',
      'Apfel entkernen und in sehr dünne Scheiben schneiden.',
      'Wenig Öl in einer beschichteten Pfanne erhitzen, eine Kelle Teig verteilen und einige Apfelscheiben hineinlegen.',
      'Bei mittlerer Hitze 2–3 Minuten backen, wenden und weitere 2 Minuten durchbacken.',
      'Mit Zimt bestreuen und servieren.'
    ],
    v: {'k':'pancakes','items':['apfel']}
  },
  {
    id: 's10', cat: 'suess', t: 'Bananen-Hafer-Kekse', d: 'Nur drei Zutaten, süß allein durch reife Bananen.', min: 25, lvl: 'leicht', srv: 3, y: 'ca. 15 Kekse', p: null, kid: 1, prep: 1, sea: ['all'],
    ing: [['banane', 200], ['hafer', 150], ['kokos', 30]],
    bas: [['zimt', 1]],
    st: [
      'Ofen auf 180 °C (Umluft 160 °C) vorheizen und ein Blech mit Backpapier belegen.',
      'Bananen mit einer Gabel fein zerdrücken.',
      'Haferflocken, Kokosraspel und Zimt unterrühren und 5 Minuten quellen lassen.',
      'Mit einem Esslöffel ca. 15 Häufchen aufs Blech setzen und flach drücken.',
      '15 Minuten goldbraun backen und auf dem Blech abkühlen lassen.'
    ],
    v: {'k':'cookies'}
  },
  {
    id: 's11', cat: 'suess', t: 'Beeren-Bananen-Smoothie mit Hafer', d: 'Fruchtiger Smoothie mit Calcium aus der Milch.', min: 5, lvl: 'leicht', srv: 3, p: null, kid: 1, prep: 0, sea: ['all'],
    sw: { milch: 'haferdrink' },
    ing: [['beeren', 200], ['banane', 120], ['milch', 450], ['hafer', 30]],
    bas: [],
    st: [
      'Beeren kurz antauen lassen.',
      'Banane schälen und in Stücke brechen.',
      'Alle Zutaten im Mixer fein pürieren.',
      'In Gläser füllen und sofort trinken.'
    ],
    v: {'k':'pudding','col':'#b04a7a','top':'beeren'}
  },
  {
    id: 's12', cat: 'suess', t: 'Dinkelgrießbrei mit Apfelmus', d: 'Cremiger Grießbrei – süß nur durch das Apfelmus.', min: 10, lvl: 'leicht', srv: 3, p: 'milch', kid: 1, prep: 0, sea: ['all'],
    sw: { milch: 'sojadrink' },
    ing: [['griess', 75], ['milch', 600], ['apfelmus', 200]],
    bas: [['zimt', 0.5]],
    st: [
      '[Milch|Sojadrink] in einem Topf aufkochen.',
      'Grieß unter Rühren einrieseln lassen und bei kleiner Hitze 3–4 Minuten quellen lassen.',
      'Vom Herd nehmen und 5 Minuten nachquellen lassen.',
      'In Schalen füllen, Apfelmus darauf verteilen und mit Zimt bestreuen.'
    ],
    v: {'k':'porridge','base':'#f3ead2','items':[],'drz':'#e2c07a'}
  },
  {
    id: 's13', cat: 'suess', t: 'Bratäpfel mit Hafer-Dattel-Füllung', d: 'Duftende Winteräpfel mit süßer Füllung aus Datteln.', min: 30, lvl: 'leicht', srv: 3, p: null, kid: 1, prep: 0, sea: ['herbst','winter'],
    sw: { butter: 'margarine' },
    ing: [['apfel', 450], ['hafer', 40], ['datteln', 40], ['mandeln', 20], ['butter', 15]],
    bas: [['zimt', 1]],
    st: [
      'Ofen auf 200 °C (Umluft 180 °C) vorheizen.',
      'Äpfel waschen und das Kerngehäuse großzügig ausstechen. In eine Auflaufform setzen.',
      'Datteln sehr klein schneiden und mit Haferflocken, gemahlenen Mandeln, Zimt und [Butter|Margarine] verkneten.',
      'Die Füllung in die Äpfel drücken.',
      '20–25 Minuten backen, bis die Äpfel weich sind. Lauwarm servieren.'
    ],
    v: {'k':'apples'}
  },
  {
    id: 's14', cat: 'suess', t: 'Kakao-Bananen-Waffeln', d: 'Schokoladig, fluffig und ohne Zucker.', min: 25, lvl: 'leicht', srv: 3, y: 'ca. 6 Waffeln', p: 'ei', kid: 1, prep: 1, sea: ['all'],
    sw: { ei: ['apfelmus', 60], milch: 'sojadrink' },
    ing: [['mehl', 150], ['banane', 150], ['milch', 250], ['kakao', 15], ['ei', 1]],
    bas: [['rapsoel', 25], ['backpulver', 1]],
    st: [
      'Waffeleisen vorheizen.',
      'Bananen fein zerdrücken und mit [Ei, Milch|Apfelmus, Sojadrink] und Öl verrühren.',
      'Mehl, Kakao und Backpulver mischen und unterrühren.',
      'Waffeleisen leicht fetten und nacheinander ca. 6 Waffeln je 4 Minuten backen.',
      'Auf einem Gitter abkühlen lassen.'
    ],
    v: {'k':'waffles','col':'#7a4a2a'}
  }
];

/* Grundbedarf pro Woche (Frühstück, Obst, Getränke) – [Zutat, Menge, Wofür] */
const STAPLES = [
  ['hafer', 500, 'Frühstück / Müsli'],
  ['milch', 2000, 'Frühstück, Müsli, Kakao'],
  ['joghurt', 1000, 'Frühstück, Zwischenmahlzeit'],
  ['vkbrot', 750, 'Frühstück, Abendbrot'],
  ['butter', 250, 'Brotaufstrich'],
  ['banane', 1000, 'Obst für zwischendurch'],
  ['apfel', 1000, 'Obst für zwischendurch'],
  ['mandarine', 1000, 'Obst für zwischendurch'],
  ['moehre', 500, 'Rohkost / Knabbergemüse'],
  ['wasser', 6, 'Getränk für die Familie']
];

/* Tofu-Alternativen für Familienmitglieder, die keinen Tofu essen.
   Menge = pro Person (Portion). Die anderen essen das Gericht wie gewohnt mit Tofu. */
/* Grundbedarf, wenn überall die vegane Variante gewählt ist */
const STAPLES_VEGAN = { milch: 'sojadrink', joghurt: 'sojajoghurt', butter: 'margarine' };
const TOFU_IDS = ['tofu', 'raeuchertofu'];
const TOFU_DEFAULT = [
  ['kicher', 80, 'Kichererbsen abspülen, trocken tupfen und in einer kleinen Pfanne mit 1 TL Öl 5–6 Minuten knusprig braten. Statt Tofu auf den eigenen Teller geben.'],
  ['ei', 2, 'Eier 9 Minuten hart kochen (oder als Spiegelei braten) und statt Tofu dazu essen.']
];
const TOFU_ALT = {
  w5: [
    ['kicher', 80, 'Kichererbsen abspülen, trocken tupfen und parallel zum Tofu in einer kleinen Pfanne mit 1 TL Öl knusprig braten. Zum Schluss mit etwas Gemüse und Sesamsoße auf den eigenen Teller.'],
    ['ei', 2, 'Eier in einer kleinen Pfanne zu Rührei braten und statt Tofu zu Gemüse, Reis und Sesamsoße essen.'],
    ['halloumi', 60, 'Grillkäse in Würfel schneiden, in einer kleinen Pfanne 4 Minuten goldbraun braten und statt Tofu auf den eigenen Teller geben.']
  ],
  w9: [
    ['ei', 1, 'Ein Spiegelei braten und auf die eigene Portion Grünkohl-Kartoffel-Pfanne legen. Den Räuchertofu erst zum Schluss für die anderen untermischen.'],
    ['weiss', 80, 'Weiße Bohnen abspülen und in einem kleinen Topf mit etwas Soße erwärmen. Die eigene Portion vor dem Räuchertofu abnehmen und die Bohnen unterheben.']
  ],
  w16: [
    ['ei', 1, 'Ein Spiegelei braten und statt der Räuchertofu-Scheiben auf das eigene Brötchen legen.'],
    ['champignons', 100, 'Champignons in Scheiben schneiden und in 1 TL Öl 5 Minuten kräftig anbraten – statt Tofu auf den Burger.'],
    ['halloumi', 60, 'Grillkäse in Scheiben schneiden, pro Seite 2–3 Minuten goldbraun braten und statt Tofu auf das eigene Brötchen legen.']
  ],
  w18: [
    ['ei', 2, 'Die eigene Portion Nudeln und Gemüse vor dem Tofu in eine kleine Pfanne geben, Eier darüberschlagen und unter Rühren stocken lassen.'],
    ['edamame', 70, 'Edamame 3 Minuten in kochendem Wasser garen und statt Tofu unter die eigene Portion mischen.']
  ],
  w20: [
    ['ei', 1, 'Ein Ei 8 Minuten kochen, halbieren und statt Tofu in die eigene Suppenschüssel legen.'],
    ['edamame', 70, 'Edamame die letzten 3 Minuten mitkochen und die eigene Portion schöpfen, bevor der Tofu in den Topf kommt.']
  ],
  k5: [
    ['kicher', 80, 'Kichererbsen abspülen, abtropfen lassen und statt Tofu unter die eigene Portion Nudelsalat mischen.'],
    ['ei', 2, 'Eier 9 Minuten hart kochen, abschrecken, vierteln und statt Tofu auf den eigenen Salat legen.']
  ],
  k8: [
    ['kicher', 80, 'Kichererbsen trocken tupfen und in 1 TL Öl 5 Minuten knusprig rösten – statt Räuchertofu in die eigene Bowl.'],
    ['ei', 2, 'Eier 9 Minuten hart kochen, halbieren und statt Räuchertofu in die eigene Bowl legen.'],
    ['halloumi', 60, 'Grillkäse würfeln, 4 Minuten goldbraun braten und statt Räuchertofu in die eigene Bowl geben.']
  ],
  k15: [
    ['kicher', 70, 'Für den eigenen Aufstrich Kichererbsen mit einer Gabel fein zerdrücken und mit 1 EL [Joghurt|Sojajoghurt] und Frühlingszwiebeln verrühren.'],
    ['ei', 2, 'Eier hart kochen, fein hacken und mit 1 EL [Joghurt|Sojajoghurt] und Frühlingszwiebeln zu Eiersalat verrühren.']
  ]
};

/* Tofu-Alternativen für die Kita-Vesperbox: ersetzen den Tofu in der ganzen Box.
   Menge = pro Box. Eier immer ganz durchgaren, Kichererbsen nie ganz (Verschluckungsgefahr). */
const TOFU_KITA_DEFAULT = [
  ['ei', 1, '1 Ei 10 Minuten hart kochen, abkühlen lassen und in Achtel schneiden – statt Tofu in die Box.'],
  ['kicher', 40, 'Kichererbsen mit einer Gabel fein zerdrücken, mit 1 TL Haferflocken verkneten, 4 kleine Taler formen und in wenig Öl pro Seite 3 Minuten braten. Abkühlen lassen.']
];
const TOFU_ALT_KITA = {
  v4: [
    ['ei', 1, '1 Ei verquirlen, in einer kleinen Pfanne mit wenig Öl als dünnes Omelett ganz durchgaren, abkühlen lassen und in fingerdicke Streifen schneiden – statt Tofu-Sticks.'],
    ['kicher', 40, 'Kichererbsen mit einer Gabel fein zerdrücken, mit 1 TL Haferflocken verkneten, zu kleinen Sticks formen und in wenig Öl rundum 5 Minuten braten. Abkühlen lassen.'],
    ['mozzarella', 30, 'Mozzarella in fingerdicke Sticks schneiden und statt Tofu in die Box legen.']
  ],
  v13: [
    ['kicher', 40, 'Kichererbsen mit einer Gabel fein zerdrücken, zu kleinen Nuggets formen, im Paniermehl wälzen und in Öl rundum 6 Minuten knusprig braten. Abkühlen lassen.'],
    ['ei', 1, '1 Ei 10 Minuten hart kochen, abkühlen lassen und in Achtel schneiden – statt Tofu-Nuggets. Paniermehl wird dann nicht gebraucht.'],
    ['mozzarella', 30, 'Mozzarella in kleine Würfel schneiden und statt Tofu-Nuggets in die Box legen. Paniermehl wird dann nicht gebraucht.']
  ]
};


/* Familienrezepte: werden beim ersten Start einmalig als EIGENE Rezepte angelegt
   (danach bearbeitbar und löschbar wie alle eigenen Rezepte). */
const SEED_OWN = [
  {
    id: 'f1', own: 1, vk: 'dumplings', cat: 'suess', t: 'Birnen und Klöße', d: 'Familienrezept: süße Klöße, in Birnensud gegart.', min: 45, lvl: 'mittel', srv: 4, p: 'ei', kid: 1, prep: 0, sea: ['herbst','winter'],
    sw: { milch: 'sojadrink', butter: 'margarine', ei: ['staerke', 50] },
    ing: [['birne', 1000], ['milch', 500], ['butter', 100], ['weizenmehl', 250], ['ei', 2], ['zucker', 55], ['salz', 1]],
    bas: [], fx: {}, al: [],
    st: [
      'Birnen schälen, vierteln und entkernen.',
      '1,5 l Wasser mit gut zwei Dritteln des Zuckers aufkochen, die Birnen darin 10 Minuten weich köcheln und bei kleiner Hitze warm halten.',
      'Für die Klöße [Milch mit Butter|Sojadrink mit Margarine], einer Prise Salz und dem restlichen Zucker aufkochen.',
      'Mehl auf einmal hineinschütten und kräftig rühren, bis sich der Teig als Kloß vom Topfboden löst. 5 Minuten abkühlen lassen.',
      '[Die Eier nacheinander unterrühren|Die Speisestärke mit 4 EL Wasser glatt rühren und unterkneten], bis der Teig glatt glänzt.',
      'Mit zwei nassen Esslöffeln Klöße abstechen, in den leicht siedenden Birnensud geben und 10–15 Minuten garziehen lassen, bis sie oben schwimmen. Mit Birnen und etwas Sud servieren.'
    ]
  },
  {
    id: 'f2', own: 1, vk: 'deviled', cat: 'kalt', t: 'Gefüllte Eier (Mutti)', d: 'Muttis Partyrezept mit cremiger Eigelb-Füllung. Original: 30 Eier für etwa 10 Personen.', min: 30, lvl: 'leicht', srv: 10, p: 'ei', kid: 1, prep: 1, sea: ['all'],
    sw: { kondensmilch: 'sojacuisine', ei: [['kartoffel', 1500], ['kicher', 480]] },
    ing: [['ei', 30], ['zwiebel', 40], ['kondensmilch', 30], ['rapsoel', 110], ['senf', 1.5], ['zucker', 4], ['essig', 0.3], ['salz', 3], ['pfeffer', 2]],
    bas: [], fx: {}, al: [],
    st: [
      '[Eier 12–15 Minuten hart kochen und abkühlen lassen.|Statt Eiern etwa 30 kleine Kartoffeln mit Schale 15–20 Minuten weich kochen und abkühlen lassen.]',
      '[Eier pellen und einen Moment in kaltes Wasser legen. Dann längs halbieren und das Eigelb herauslösen.|Kartoffeln längs halbieren und mit einem Teelöffel etwas aushöhlen.]',
      '[Eigelb fein zerdrücken.|Abgespülte Kichererbsen mit dem Ausgehöhlten fein pürieren.] Öl, Salz, Zucker, Senf, 2–3 EL Wasser (bei 30 Eiern), Essig und die fein geriebene Zwiebel unterrühren.',
      'Mit einem Schuss [Kondensmilch|Soja-Cuisine] cremig rühren und abschmecken.',
      'Die Creme in die [Eiweißhälften|Kartoffelhälften] füllen oder spritzen und 3–4× Pfeffer darüberstreuen.'
    ]
  },
  {
    id: 'f3', own: 1, vk: 'angeleyes', cat: 'suess', t: 'Engelsaugen', d: 'Familienrezept: zarte Plätzchen mit Gelee-Füllung. Ergibt etwa 30 Stück.', min: 75, lvl: 'mittel', srv: 10, p: 'sonstige', kid: 1, prep: 1, sea: ['winter'],
    sw: { butter: 'margarine', ei: ['sojadrink', 30] },
    ing: [['butter', 150], ['puderzucker', 80], ['ei', 2], ['salz', 1], ['biozitrone', 1], ['weizenmehl', 240], ['konfituere', 100]],
    bas: [], fx: {}, al: [],
    st: [
      '[Butter|Margarine], 70 g Puderzucker, [die 2 Eigelb (das Eiweiß wird nicht gebraucht)|den Sojadrink], Salz, abgeriebene Zitronenschale und Mehl mit den Knethaken zu einem glatten Teig verkneten. Mindestens ½ Stunde (besser 1–2 Stunden) kalt stellen.',
      'Ein Backblech mit Backpapier auslegen. Den Backofen auf 180 °C Umluft (200 °C Ober-/Unterhitze) vorheizen.',
      'Aus dem Teig kleine Kugeln formen und aufs Blech setzen. Mit einem in Mehl getauchten Kochlöffelstiel Mulden hineindrücken – nicht durchbohren.',
      'Gelee oder Konfitüre glatt rühren und mit einem kleinen Löffel oder Spritzbeutel in die Mulden füllen.',
      'Etwa 25 Minuten backen. Ab 10–15 Minuten beobachten: Die Engelsaugen dürfen nicht zu braun werden.',
      'Auskühlen lassen und mit dem restlichen Puderzucker bestäuben.'
    ]
  },
  /* Aus dem Netz übernommen: Quelle in src, Schritte in eigenen Worten.
     img: Foto liegt nur in der privaten App, nicht im öffentlichen Repository (siehe .gitignore). */
  {
    id: 'f4', own: 1, vk: 'pancakes', img: 'fotos/f4.jpg', src: { n: 'lieblingszwei.de (LisaB)', u: 'https://www.lieblingszwei.de/schnelle-bananen-pfannkuchen/' },
    cat: 'suess', t: 'Schnelle Bananen-Pfannkuchen', d: 'Nur 3 Zutaten und kein Zucker – die reife Banane süßt allein.', min: 10, lvl: 'leicht', srv: 1, p: 'ei', kid: 1, prep: 1, sea: ['all'],
    sw: { ei: [['haferdrink', 50], ['weizenmehl', 25]] },
    ing: [['banane', 120], ['ei', 1], ['weizenmehl', 20]],
    bas: [], fx: {}, al: [],
    st: [
      'Die reife Banane mit einer Gabel fein zerdrücken und [das Ei|den Haferdrink] unterrühren.',
      'Das Mehl dazugeben und zu einem glatten Teig verrühren.',
      'Pro Pfannkuchen 2 EL Teig in eine beschichtete Pfanne geben und bei mittlerer Hitze von beiden Seiten backen, bis sie leicht braun und innen durch sind.'
    ]
  },
  {
    id: 'f5', own: 1, vk: 'pancakes', img: 'fotos/f5.jpg', src: { n: 'familienkost.de (Jenny Böhme)', u: 'https://www.familienkost.de/rezept_pfannkuchen-grundrezept.html' },
    cat: 'suess', t: 'Pfannkuchen (Grundrezept)', d: 'Einfacher Teig für 8 Pfannkuchen, süß oder herzhaft.', min: 15, lvl: 'leicht', srv: 4, p: 'ei', kid: 1, prep: 1, sea: ['all'],
    sw: { milch: 'sojadrink', ei: ['staerke', 30] },
    ing: [['ei', 4], ['zucker', 40], ['milch', 500], ['salz', 1], ['weizenmehl', 250], ['backpulver', 0.5], ['rapsoel', 20]],
    bas: [], fx: {}, al: [],
    st: [
      '[Eier und Zucker schaumig schlagen, dann die Milch einrühren.|Zucker und Speisestärke mit dem Sojadrink glatt rühren.] Für Kleinkinder den Zucker weglassen.',
      'Salz, Mehl und Backpulver zugeben und zu einem glatten Teig verrühren. Wenn Zeit ist, 30 Minuten quellen lassen.',
      'Etwas Öl in der Pfanne erhitzen, eine Kelle Teig hineingeben und durch Schwenken verteilen.',
      'Stocken lassen, wenden und die zweite Seite bei mittlerer Hitze goldbraun backen. Mit dem restlichen Teig wiederholen.'
    ]
  },
  {
    id: 'f6', own: 1, vk: 'pancakes', img: 'fotos/f6.jpg', src: { n: 'babyled-weaning.de (Hanna Bose)', u: 'https://babyled-weaning.de/rezepte/kaiserschmarrn/' },
    cat: 'suess', t: 'Kaiserschmarrn', d: 'Luftig und ohne zugesetzten Zucker. Dazu Apfelmus.', min: 20, lvl: 'leicht', srv: 2, p: 'ei', kid: 1, prep: 0, sea: ['all'],
    sw: { milch: 'haferdrink', butter: 'margarine', ei: [['weizenmehl', 60], ['backpulver', 2]] },
    ing: [['ei', 4], ['weizenmehl', 120], ['milch', 250], ['butter', 50], ['rosinen', 30], ['apfelmus', 355]],
    bas: [], fx: {}, al: [],
    st: [
      '[Eier trennen.|Mehl und Backpulver mischen.]',
      '[Eigelb, Mehl und Milch|Die Mehlmischung mit dem Haferdrink] glatt rühren, dann die Rosinen untermischen. Für Kleinkinder die Rosinen klein hacken oder weglassen.',
      '[Eiweiß steif schlagen und zum Schluss vorsichtig unterheben.|Den Teig 5 Minuten ruhen lassen, danach nicht mehr kräftig rühren.]',
      'Etwas [Butter|Margarine] bei mäßiger Hitze schmelzen und den Teig etwa 1,5 cm dick einfüllen. Wenn er fest wird, wenden – er darf dabei zerbrechen.',
      'Ist auch die andere Seite fest, mit dem Pfannenwender in Stücke teilen und unter Rühren weiterbraten, bis alles ganz durchgegart ist.',
      'Mit Apfelmus oder Obst servieren.'
    ]
  },
  {
    id: 'f7', own: 1, vk: 'tiramisu', img: 'fotos/f7.jpg', src: { n: 'einfachbacken.de', u: 'https://www.einfachbacken.de/rezepte/tiramisu-einfach-selbstgemacht', l: 'Zum Originalrezept (andere Mengen möglich)' },
    cat: 'suess', t: 'Tiramisu', d: 'Mit Mascarpone und Sahne geschichtet, ohne rohe Eier und Alkohol. Danach 4 Stunden kühlen. Enthält Kaffee.', min: 25, lvl: 'leicht', srv: 6, p: 'sonstige', kid: 0, prep: 1, sea: ['all'],
    sw: { mascarpone: 'frischkaese', sahne: 'schlagcreme', loeffelbiskuit: 'vbiskuit' },
    ing: [['loeffelbiskuit', 200], ['mascarpone', 300], ['sahne', 250], ['puderzucker', 60], ['kaffee', 20], ['kakao', 10], ['himbeeren', 125]],
    bas: [], fx: {}, al: [],
    st: [
      'Aus dem Kaffee etwa 250 ml starken Kaffee kochen und abkühlen lassen.',
      'Die gut gekühlte [Sahne|Schlagcreme] steif schlagen.',
      '[Mascarpone|Die Frischkäse-Alternative] mit dem Puderzucker glatt rühren und die [Sahne|Schlagcreme] vorsichtig unterheben.',
      'Die Hälfte der [Löffelbiskuits|veganen Biskuits] kurz in den Kaffee tauchen, in eine Form legen und mit der Hälfte der Creme bestreichen. Mit dem Rest wiederholen.',
      'Abgedeckt mindestens 4 Stunden, am besten über Nacht, kalt stellen.',
      'Vor dem Servieren mit Kakao bestäuben und mit Himbeeren anrichten. Für Kinder eine Portion mit Kakao statt Kaffee tränken.'
    ]
  },
  {
    id: 'f8', own: 1, vk: 'kokoswuerfel', img: 'fotos/f8.jpg', src: { n: 'lecker.de', u: 'https://www.lecker.de/zitronen-happen-im-kokosmantel-76935.html', foto: 0 },
    cat: 'suess', t: 'Zitronen-Happen im Kokosmantel', d: 'Saftige Biskuitwürfel mit Zitronenguss und Kokos. Ergibt 16 Stück (1 Portion = 1 Stück).', min: 60, lvl: 'mittel', srv: 16, p: 'ei', kid: 0, prep: 1, sea: ['all'],
    sw: { lemoncurdb: 'lemoncurd', ei: [['sojadrink', 180], ['rapsoel', 60], ['gfmehl', 80], ['backpulver', 1.5]] },
    ing: [['ei', 4], ['zucker', 150], ['staerke', 50], ['gfmehl', 90], ['backpulver', 0.5], ['lemoncurdb', 120], ['puderzucker', 100], ['zitrone', 60], ['kokos', 120]],
    bas: [], fx: {}, al: [],
    st: [
      'Den Ofen auf 160 °C Umluft (180 °C Ober-/Unterhitze) vorheizen und eine quadratische Form (24 × 24 cm) mit Backpapier auslegen.',
      '[Eier und Zucker etwa 5 Minuten dickcremig aufschlagen.|Sojadrink, Öl und Zucker gut verrühren.] Speisestärke, Mehl und Backpulver mischen und nur kurz unterrühren.',
      'Den Teig in die Form füllen und [15–20|20–25] Minuten backen, bis sich die Oberfläche trocken anfühlt. Ganz auskühlen lassen.',
      'Für den Guss Lemon Curd, gesiebten Puderzucker, Zitronensaft und {60 ml} Wasser glatt rühren. Kokosraspel auf einen Teller geben.',
      'Den Kuchen in 16 Quadrate schneiden. Jedes Stück mit zwei Gabeln in den Guss tauchen, in Kokosraspeln wenden und auf einem Gitter fest werden lassen.'
    ]
  }
];

/* Frühere Stände der eigenen Rezepte: h Prüfsummen aus Zutaten und Schritten, t Titel, d Beschreibungen.
   Unveränderte gespeicherte Rezepte werden damit einmalig aktualisiert, bearbeitete bleiben unangetastet. */
const SEED_OLD = {
  f1: {"h": [489351807, 2503909111], "t": ["Birnen und Klöße"], "d": ["Familienrezept: süße Klöße, in Birnensud gegart. Milch und Butter sind durch Sojadrink und Margarine ersetzt.", "Familienrezept: süße Klöße, in Birnensud gegart. Mit milchfreier Alternative."]},
  f2: {"h": [1279449846, 2695401924], "t": ["Gefüllte Eier (Mutti)"], "d": ["Muttis Partyrezept mit cremiger Eigelb-Füllung. Statt Kondensmilch kommt Soja-Cuisine hinein. Original: 30 Eier für etwa 10 Personen.", "Muttis Partyrezept mit cremiger Eigelb-Füllung. Mit milchfreier Alternative. Original: 30 Eier für etwa 10 Personen."]},
  f3: {"h": [111574609, 2298238767], "t": ["Engelsaugen"], "d": ["Familienrezept: zarte Plätzchen mit Gelee-Füllung. Butter ist durch pflanzliche Margarine ersetzt. Ergibt etwa 30 Stück.", "Familienrezept: zarte Plätzchen mit Gelee-Füllung. Mit milchfreier Alternative. Ergibt etwa 30 Stück."]},
  f4: {"h": [3702489189], "t": ["Schnelle Bananen-Pfannkuchen"], "d": ["Nur 3 Zutaten und kein Zucker – die reife Banane süßt allein."]},
  f5: {"h": [1749178842, 841256407], "t": ["Pfannkuchen (Grundrezept)"], "d": ["Einfacher Teig für 8 Pfannkuchen, süß oder herzhaft. Milch ist durch Sojadrink ersetzt.", "Einfacher Teig für 8 Pfannkuchen, süß oder herzhaft. Mit milchfreier Alternative."]},
  f6: {"h": [1138069810], "t": ["Kaiserschmarrn"], "d": ["Luftig und ohne zugesetzten Zucker, mit Haferdrink und Margarine. Dazu Apfelmus."]},
  f7: {"h": [4052498465, 426956846], "t": ["Tiramisu (milchfrei)", "Tiramisu"], "d": ["Klassisch geschichtet, ohne rohe Eier und ohne Alkohol. Danach 4 Stunden kühlen. Enthält Kaffee.", "Mit Mascarpone und Sahne geschichtet, ohne rohe Eier und Alkohol. Danach 4 Stunden kühlen. Enthält Kaffee."]},
  f8: {"h": [2605120267, 1711918739], "t": ["Zitronen-Happen im Kokosmantel"], "d": ["Saftige Biskuitwürfel mit Zitronenguss und Kokos. Ergibt 16 Stück (1 Portion = 1 Stück)."]}
};
