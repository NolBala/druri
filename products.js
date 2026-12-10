/* Product catalog. Edit this file to add, remove or change products.
   - photos: pictures in /images. The first one is shown on the card; all of them in the product view.
   - design: true  → marks the pictures as 3D design renders, not photos of a finished room
   - price: a number in EUR (e.g. 1490) shows "from €1,490"; leave it out to show "Price on request"
   - name, desc: one text per language (en, sq, de, sv, no) */
window.CATEGORIES = [
  { id: "kitchen",  photo: "images/oak-marble-kitchen-1.jpg" },
  { id: "living",   photo: "images/fireplace-tv-wall-1.jpg" },
  { id: "dining",   photo: "images/wine-bar-cabinet-1.jpg" },
  { id: "bedroom",  photo: "images/green-velvet-slat-bed-1.jpg" },
  { id: "kids",     photo: "images/house-bed-kids-room-1.jpg" },
  { id: "wardrobe", photo: "images/arched-glass-wardrobe-1.jpg" },
  { id: "commercial", photo: "images/reception-desk-1.jpg" }
];

window.PRODUCTS = [
  /* ---------- Kitchens ---------- */
  {
    id: "oak-marble-kitchen", code: "DL-101", category: "kitchen",
    photos: ["images/oak-marble-kitchen-1.jpg", "images/oak-marble-kitchen-5.jpg", "images/oak-marble-kitchen-6.jpg", "images/oak-marble-kitchen-7.jpg", "images/oak-marble-kitchen-8.jpg", "images/oak-marble-kitchen-3.jpg", "images/oak-marble-kitchen-4.jpg"],
    name: { en: "Wood kitchen with marble island", sq: "Kuzhinë druri me ishull mermeri", de: "Holzküche mit Marmorinsel", sv: "Träkök med marmorö", no: "Trekjøkken med marmorøy" },
    desc: {
      en: "Warm wood fronts, a marble island with seating and a tall unit with a rounded corner.",
      sq: "Fasada të ngrohta druri, ishull mermeri me vende për t'u ulur dhe njësi e lartë me qoshe të rrumbullakët.",
      de: "Warme Holzfronten, eine Marmorinsel mit Sitzplätzen und ein Hochschrank mit abgerundeter Ecke.",
      sv: "Varma träluckor, en marmorö med sittplatser och ett högskåp med rundat hörn.",
      no: "Varme trefronter, en marmorøy med sitteplasser og et høyskap med avrundet hjørne."
    }
  },
  {
    id: "walnut-white-kitchen", code: "DL-102", category: "kitchen",
    photos: ["images/walnut-white-kitchen-1.jpg"],
    name: { en: "Wood and white kitchen", sq: "Kuzhinë druri dhe e bardhë", de: "Küche in Holz und Weiß", sv: "Kök i trä och vitt", no: "Kjøkken i tre og hvitt" },
    desc: {
      en: "An L-shaped kitchen with white fronts, a tall wooden unit and integrated lighting.",
      sq: "Kuzhinë në formë L me fasada të bardha, njësi të lartë druri dhe ndriçim të integruar.",
      de: "Eine L-Küche mit weißen Fronten, einem hohen Holzschrank und integrierter Beleuchtung.",
      sv: "Ett L-format kök med vita luckor, ett högt träskåp och integrerad belysning.",
      no: "Et L-formet kjøkken med hvite fronter, et høyt treskap og integrert belysning."
    }
  },
  {
    id: "classic-white-kitchen", code: "DL-103", category: "kitchen",
    photos: ["images/classic-white-kitchen-1.jpg"],
    name: { en: "Classic white kitchen", sq: "Kuzhinë klasike e bardhë", de: "Klassische weiße Küche", sv: "Klassiskt vitt kök", no: "Klassisk hvitt kjøkken" },
    desc: {
      en: "Framed white doors, a built-in oven and a long worktop with plenty of storage.",
      sq: "Dyer të bardha me kornizë, furrë e integruar dhe sipërfaqe pune e gjatë me shumë hapësirë ruajtjeje.",
      de: "Weiße Rahmentüren, ein Einbaubackofen und eine lange Arbeitsfläche mit viel Stauraum.",
      sv: "Vita ramluckor, inbyggd ugn och en lång bänkskiva med gott om förvaring.",
      no: "Hvite rammedører, innebygd stekeovn og en lang benkeplate med god oppbevaring."
    }
  },
  {
    id: "glass-cabinet-kitchen", code: "DL-104", category: "kitchen",
    photos: ["images/glass-cabinet-kitchen-2.jpg", "images/glass-cabinet-kitchen-3.jpg", "images/glass-cabinet-kitchen-1.jpg"],
    name: { en: "Kitchen with glass display cabinet", sq: "Kuzhinë me vitrinë xhami", de: "Küche mit Glasvitrine", sv: "Kök med glasvitrin", no: "Kjøkken med glassvitrine" },
    desc: {
      en: "Soft beige fronts with a lit glass cabinet at the end of the run.",
      sq: "Fasada në ngjyrë bezhë të butë me një vitrinë xhami të ndriçuar në fund.",
      de: "Sanft beige Fronten mit einer beleuchteten Glasvitrine am Ende der Zeile.",
      sv: "Mjukt beige luckor med en belyst glasvitrin i änden.",
      no: "Myke beige fronter med en opplyst glassvitrine i enden."
    }
  },
  {
    id: "cream-wood-kitchen", code: "DL-105", category: "kitchen", design: true,
    photos: ["images/cream-wood-kitchen-1.jpg", "images/cream-wood-kitchen-2.jpg"],
    name: { en: "Cream and wood kitchen", sq: "Kuzhinë krem dhe dru", de: "Küche in Creme und Holz", sv: "Kök i crème och trä", no: "Kjøkken i krem og tre" },
    desc: {
      en: "Design for an open kitchen with tall wood units, handleless cream fronts and a slim cooker hood.",
      sq: "Dizajn për kuzhinë të hapur me njësi të larta druri, fasada krem pa doreza dhe aspirator të hollë.",
      de: "Entwurf einer offenen Küche mit hohen Holzschränken, grifflosen Fronten in Creme und schlanker Dunstabzugshaube.",
      sv: "Förslag på ett öppet kök med höga träskåp, greppfria crèmefärgade luckor och en smal köksfläkt.",
      no: "Utkast til et åpent kjøkken med høye treskap, grepsfrie kremfargede fronter og en slank kjøkkenvifte."
    }
  },
  {
    id: "sage-tile-kitchen", code: "DL-106", category: "kitchen", isNew: true,
    photos: ["images/sage-tile-kitchen-1.jpg"],
    name: { en: "Kitchen with green tiled wall", sq: "Kuzhinë me mur me pllaka jeshile", de: "Küche mit grüner Fliesenwand", sv: "Kök med grönt kaklad vägg", no: "Kjøkken med grønn flisvegg" },
    desc: {
      en: "Beige tall units, wooden wall cabinets and a green-grey tiled wall, with a dining table on a slatted wooden base.",
      sq: "Njësi të larta bezhë, dollapë muri prej druri dhe mur me pllaka gri-jeshile, me tavolinë ngrënieje mbi bazë me lamela druri.",
      de: "Hohe Schränke in Beige, Hängeschränke aus Holz und eine grüngraue Fliesenwand, dazu ein Esstisch auf einem Lamellenfuß aus Holz.",
      sv: "Höga beige skåp, väggskåp i trä och en gröngrå kaklad vägg, med ett matbord på en ribbad träfot.",
      no: "Høye beige skap, overskap i tre og en grønngrå flisvegg, med et spisebord på en spilefot i tre."
    }
  },
  {
    id: "grey-island-kitchen", code: "DL-107", category: "kitchen", isNew: true,
    photos: ["images/grey-island-kitchen-1.jpg"],
    name: { en: "Grey kitchen with island", sq: "Kuzhinë gri me ishull", de: "Graue Küche mit Kochinsel", sv: "Grått kök med köksö", no: "Grått kjøkken med kjøkkenøy" },
    desc: {
      en: "Handleless grey units, a dark stone-look worktop and splashback, an island with a ribbed front and a tall glass cabinet.",
      sq: "Njësi gri pa doreza, sipërfaqe pune dhe mur me pamje guri të errët, ishull me fasadë me brinjë dhe vitrinë e lartë xhami.",
      de: "Grifflose graue Schränke, Arbeitsplatte und Rückwand in dunkler Steinoptik, eine Insel mit gerillter Front und eine hohe Glasvitrine.",
      sv: "Greppfria grå skåp, bänkskiva och stänkskydd i mörk stenlook, en köksö med räfflad front och en hög glasvitrin.",
      no: "Grepsfrie grå skap, benkeplate og vegg i mørkt steinpreg, en kjøkkenøy med rillet front og et høyt glasskap."
    }
  },
  {
    id: "walnut-island-kitchen", code: "DL-108", category: "kitchen", isNew: true,
    photos: ["images/walnut-island-kitchen-1.jpg"],
    name: { en: "Beige and walnut kitchen with breakfast bar", sq: "Kuzhinë bezhë dhe arre me banak", de: "Küche in Beige und Nussbaum mit Theke", sv: "Kök i beige och valnöt med bardisk", no: "Kjøkken i beige og valnøtt med bardisk" },
    desc: {
      en: "Beige handleless units, walnut wall cabinets with open shelves above, a dark worktop and an island with a walnut side and bar stools.",
      sq: "Njësi bezhë pa doreza, dollapë muri prej arre me rafte të hapura sipër, sipërfaqe pune e errët dhe ishull me anë prej arre dhe karrige bari.",
      de: "Grifflose Schränke in Beige, Hängeschränke aus Nussbaum mit offenen Fächern darüber, eine dunkle Arbeitsplatte und eine Insel mit Nussbaumwange und Barhockern.",
      sv: "Greppfria beige skåp, väggskåp i valnöt med öppna hyllor ovanför, en mörk bänkskiva och en köksö med valnötssida och barstolar.",
      no: "Grepsfrie beige skap, overskap i valnøtt med åpne hyller over, en mørk benkeplate og en kjøkkenøy med valnøttside og barkrakker."
    }
  },
  {
    id: "dark-wood-kitchen-design", code: "DL-109", category: "kitchen", design: true,
    photos: ["images/dark-wood-kitchen-design-1.jpg"],
    name: { en: "Dark wood kitchen with marble island", sq: "Kuzhinë druri të errët me ishull mermeri", de: "Küche in dunklem Holz mit Marmorinsel", sv: "Kök i mörkt trä med marmorö", no: "Kjøkken i mørkt tre med marmorøy" },
    desc: {
      en: "Design for a kitchen with tall dark wood units, lit open shelves and a black marble island with bar seating.",
      sq: "Dizajn për kuzhinë me njësi të larta prej druri të errët, rafte të hapura të ndriçuara dhe ishull mermeri të zi me vende për t'u ulur.",
      de: "Entwurf einer Küche mit hohen Schränken in dunklem Holz, beleuchteten offenen Regalen und einer schwarzen Marmorinsel mit Barhockern.",
      sv: "Förslag på ett kök med höga skåp i mörkt trä, belysta öppna hyllor och en svart marmorö med barstolar.",
      no: "Utkast til et kjøkken med høye skap i mørkt tre, opplyste åpne hyller og en svart marmorøy med barkrakker."
    }
  },

  /* ---------- Living room & TV ---------- */
  {
    id: "long-fireplace-tv-unit", code: "DL-201", category: "living",
    photos: ["images/long-fireplace-tv-unit-1.jpg"],
    name: { en: "Long TV unit with fireplace", sq: "Njësi e gjatë TV me oxhak", de: "Lange TV-Einheit mit Kamin", sv: "Lång TV-bänk med eldstad", no: "Lang TV-benk med peis" },
    desc: {
      en: "A wood-clad wall with a long dark unit, a built-in fireplace and open niches.",
      sq: "Mur i veshur me dru, me njësi të gjatë të errët, oxhak të integruar dhe kamare të hapura.",
      de: "Eine holzverkleidete Wand mit langer dunkler Einheit, eingebautem Kamin und offenen Nischen.",
      sv: "En träklädd vägg med en lång mörk bänk, inbyggd eldstad och öppna nischer.",
      no: "En trekledd vegg med en lang mørk benk, innebygd peis og åpne nisjer."
    }
  },
  {
    id: "fireplace-tv-wall", code: "DL-202", category: "living",
    photos: ["images/fireplace-tv-wall-1.jpg"],
    name: { en: "TV wall with fireplace", sq: "Mur TV me oxhak", de: "TV-Wand mit Kamin", sv: "TV-vägg med eldstad", no: "TV-vegg med peis" },
    desc: {
      en: "A built-in fireplace under the TV, stone-look panels and a lit glass cabinet.",
      sq: "Oxhak i integruar nën TV, panele me pamje guri dhe vitrinë xhami e ndriçuar.",
      de: "Ein eingebauter Kamin unter dem Fernseher, Paneele in Steinoptik und eine beleuchtete Glasvitrine.",
      sv: "En inbyggd eldstad under TV:n, paneler i stenlook och en belyst glasvitrin.",
      no: "En innebygd peis under TV-en, paneler med steinpreg og en opplyst glassvitrine."
    }
  },
  {
    id: "walnut-tv-wall", code: "DL-203", category: "living",
    photos: ["images/walnut-tv-wall-1.jpg"],
    name: { en: "TV wall with open shelves", sq: "Mur TV me rafte të hapura", de: "TV-Wand mit offenen Regalen", sv: "TV-vägg med öppna hyllor", no: "TV-vegg med åpne hyller" },
    desc: {
      en: "A wood-panelled TV wall with open shelving that also divides the room.",
      sq: "Mur TV i veshur me panele druri, me rafte të hapura që njëkohësisht ndan dhomën.",
      de: "Eine holzvertäfelte TV-Wand mit offenen Regalen, die zugleich den Raum gliedert.",
      sv: "En träpanelad TV-vägg med öppna hyllor som också delar av rummet.",
      no: "En trepanelt TV-vegg med åpne hyller som også deler rommet."
    }
  },
  {
    id: "room-divider-tv-unit", code: "DL-204", category: "living",
    photos: ["images/room-divider-tv-unit-1.jpg"],
    name: { en: "TV unit as room divider", sq: "Njësi TV si ndarëse e dhomës", de: "TV-Einheit als Raumteiler", sv: "TV-enhet som rumsavdelare", no: "TV-enhet som romdeler" },
    desc: {
      en: "A freestanding TV wall with shelves at the side that separates the living and dining areas.",
      sq: "Mur TV që qëndron vetë, me rafte anash, i cili ndan zonën e ndenjes nga ajo e ngrënies.",
      de: "Eine freistehende TV-Wand mit seitlichen Regalen, die Wohn- und Essbereich trennt.",
      sv: "En fristående TV-vägg med hyllor på sidan som skiljer vardagsrum och matplats åt.",
      no: "En frittstående TV-vegg med hyller på siden som skiller stue og spiseplass."
    }
  },
  {
    id: "dark-tv-wall", code: "DL-205", category: "living",
    photos: ["images/dark-tv-wall-1.jpg"],
    name: { en: "Dark TV wall", sq: "Mur TV i errët", de: "Dunkle TV-Wand", sv: "Mörk TV-vägg", no: "Mørk TV-vegg" },
    desc: {
      en: "A dark panelled wall with a floating unit and a hidden light strip.",
      sq: "Mur i errët me panele, njësi e varur dhe shirit drite i fshehur.",
      de: "Eine dunkel verkleidete Wand mit schwebendem Board und verdecktem Lichtband.",
      sv: "En mörk panelvägg med vägghängd bänk och dold ljuslist.",
      no: "En mørk panelvegg med vegghengt benk og skjult lyslist."
    }
  },
  {
    id: "floating-tv-unit", code: "DL-206", category: "living",
    photos: ["images/floating-tv-unit-1.jpg"],
    name: { en: "Floating TV unit", sq: "Njësi TV e varur", de: "Schwebendes TV-Board", sv: "Vägghängd TV-bänk", no: "Vegghengt TV-benk" },
    desc: {
      en: "A low wall-mounted unit with a wood panel and indirect lighting along the ceiling.",
      sq: "Njësi e ulët e montuar në mur, me panel druri dhe ndriçim indirekt përgjatë tavanit.",
      de: "Ein niedriges Wandboard mit Holzpaneel und indirekter Beleuchtung an der Decke.",
      sv: "En låg vägghängd bänk med träpanel och indirekt belysning längs taket.",
      no: "En lav vegghengt benk med trepanel og indirekte belysning langs taket."
    }
  },
  {
    id: "walnut-wall-cabinet", code: "DL-207", category: "living",
    photos: ["images/walnut-wall-cabinet-1.jpg"],
    name: { en: "Wooden wall cabinet", sq: "Dollap muri prej druri", de: "Wandschrank aus Holz", sv: "Väggskåp i trä", no: "Veggskap i tre" },
    desc: {
      en: "A built-in cabinet with wooden doors in a white frame and glass-front drawers below.",
      sq: "Dollap i integruar me dyer druri në kornizë të bardhë dhe sirtarë me xham poshtë.",
      de: "Ein Einbauschrank mit Holztüren in weißem Rahmen und Schubladen mit Glasfront darunter.",
      sv: "Ett inbyggt skåp med trädörrar i vit ram och lådor med glasfront under.",
      no: "Et innebygd skap med tredører i hvit ramme og skuffer med glassfront under."
    }
  },
  {
    id: "living-room-design", code: "DL-208", category: "living", design: true,
    photos: ["images/living-room-design-1.jpg", "images/living-room-design-2.jpg", "images/living-room-design-3.jpg", "images/living-room-design-4.jpg", "images/living-room-design-5.jpg"],
    name: { en: "Bright living room", sq: "Dhomë ndenjeje e ndritshme", de: "Helles Wohnzimmer", sv: "Ljust vardagsrum", no: "Lys stue" },
    desc: {
      en: "Design for a bright living room with a curved sofa, round tables and a low TV unit.",
      sq: "Dizajn për një dhomë ndenjeje të ndritshme me divan të lakuar, tavolina të rrumbullakëta dhe njësi të ulët TV.",
      de: "Entwurf eines hellen Wohnzimmers mit geschwungenem Sofa, runden Tischen und niedrigem TV-Board.",
      sv: "Förslag på ett ljust vardagsrum med svängd soffa, runda bord och en låg TV-bänk.",
      no: "Utkast til en lys stue med buet sofa, runde bord og en lav TV-benk."
    }
  },
  {
    id: "shelving-tv-wall", code: "DL-209", category: "living", isNew: true,
    photos: ["images/shelving-tv-wall-3.jpg", "images/shelving-tv-wall-1.jpg", "images/shelving-tv-wall-2.jpg"],
    name: { en: "Shelving wall with TV space", sq: "Mur me rafte dhe vend për TV", de: "Regalwand mit TV-Nische", sv: "Hyllvägg med plats för TV", no: "Hyllevegg med plass til TV" },
    desc: {
      en: "A floor-to-ceiling wall of dark wood shelves with a space for the TV, a drop-down cabinet and a fluted side panel.",
      sq: "Mur me rafte druri të errët nga dyshemeja deri në tavan, me vend për TV, dollap me derë që hapet poshtë dhe panel anësor me brinjë.",
      de: "Eine raumhohe Regalwand aus dunklem Holz mit TV-Nische, Klappenschrank und geriffelter Seitenwand.",
      sv: "En hyllvägg i mörkt trä från golv till tak, med plats för TV, ett skåp med fällucka och en räfflad sidopanel.",
      no: "En hyllevegg i mørkt tre fra gulv til tak, med plass til TV, et skap med klaff og et rillet sidepanel."
    }
  },
  {
    id: "oak-sideboard", code: "DL-210", category: "living", isNew: true,
    photos: ["images/oak-sideboard-1.jpg", "images/oak-sideboard-2.jpg"],
    name: { en: "Rounded oak sideboard", sq: "Komodë lisi me skaje të rrumbullakëta", de: "Abgerundete Eichenkommode", sv: "Rundad byrå i ek", no: "Avrundet skjenk i eik" },
    desc: {
      en: "Six drawers with white knobs, rounded ends and round feet, in a light oak finish.",
      sq: "Gjashtë sirtarë me doreza të bardha, skaje të rrumbullakëta dhe këmbë të rrumbullakëta, në ngjyrë lisi të çelët.",
      de: "Sechs Schubladen mit weißen Knöpfen, abgerundete Seiten und runde Füße, in heller Eiche.",
      sv: "Sex lådor med vita knoppar, rundade sidor och runda fötter, i ljus ek.",
      no: "Seks skuffer med hvite knotter, avrundede sider og runde føtter, i lys eik."
    }
  },

  /* ---------- Dining ---------- */
  {
    id: "round-dining-area", code: "DL-301", category: "dining", design: true,
    photos: ["images/round-dining-area-1.jpg", "images/round-dining-area-2.jpg", "images/round-dining-area-3.jpg", "images/round-dining-area-4.jpg"],
    name: { en: "Round dining area", sq: "Zonë ngrënieje me tavolinë të rrumbullakët", de: "Essbereich mit rundem Tisch", sv: "Matplats med runt bord", no: "Spiseplass med rundt bord" },
    desc: {
      en: "Design for a round table with upholstered chairs beside the kitchen, behind framed glass doors.",
      sq: "Dizajn për tavolinë të rrumbullakët me karrige të veshura pranë kuzhinës, pas dyerve xhami me kornizë.",
      de: "Entwurf eines runden Tisches mit Polsterstühlen neben der Küche, hinter Glastüren mit Rahmen.",
      sv: "Förslag på ett runt bord med klädda stolar intill köket, bakom glasdörrar med ram.",
      no: "Utkast til et rundt bord med polstrede stoler ved kjøkkenet, bak glassdører med ramme."
    }
  },
  {
    id: "wine-bar-cabinet", code: "DL-302", category: "dining", isNew: true,
    photos: ["images/wine-bar-cabinet-1.jpg"],
    name: { en: "Bar cabinet with wine rack", sq: "Bufe bari me raft verërash", de: "Barschrank mit Weinregal", sv: "Barskåp med vinställ", no: "Barskap med vinstativ" },
    desc: {
      en: "A wood-clad unit with a glass cabinet, a wine fridge and a tall wine rack, under a slatted wooden ceiling above the dining table.",
      sq: "Njësi e veshur me dru me vitrinë xhami, frigorifer vere dhe raft të lartë për verëra, nën një tavan me lamela druri mbi tavolinën e ngrënies.",
      de: "Ein holzverkleideter Schrank mit Glasvitrine, Weinkühlschrank und hohem Weinregal, unter einer Holzlamellendecke über dem Esstisch.",
      sv: "Ett träklätt skåp med glasvitrin, vinkyl och högt vinställ, under ett ribbat trätak ovanför matbordet.",
      no: "Et trekledd skap med glassvitrine, vinkjøleskap og høyt vinstativ, under et spiletak i tre over spisebordet."
    }
  },

  /* ---------- Bedrooms ---------- */
  {
    id: "green-velvet-slat-bed", code: "DL-401", category: "bedroom",
    photos: ["images/green-velvet-slat-bed-1.jpg"],
    name: { en: "Green velvet bed with slatted wall", sq: "Shtrat kadife jeshile me mur me lamela", de: "Grünes Samtbett mit Lamellenwand", sv: "Grön sammetssäng med ribbvägg", no: "Grønn fløyelsseng med spilevegg" },
    desc: {
      en: "A green velvet bed and matching bench against a wooden slatted wall.",
      sq: "Shtrat kadife jeshile dhe stol në të njëjtën ngjyrë, përballë një muri me lamela druri.",
      de: "Ein grünes Samtbett mit passender Bank vor einer Holzlamellenwand.",
      sv: "En grön sammetssäng och matchande bänk mot en ribbvägg i trä.",
      no: "En grønn fløyelsseng og matchende benk mot en spilevegg i tre."
    }
  },
  {
    id: "green-velvet-lit-bed", code: "DL-402", category: "bedroom",
    photos: ["images/green-velvet-lit-bed-1.jpg"],
    name: { en: "Green velvet bed with lighting", sq: "Shtrat kadife jeshile me ndriçim", de: "Grünes Samtbett mit Beleuchtung", sv: "Grön sammetssäng med belysning", no: "Grønn fløyelsseng med lys" },
    desc: {
      en: "A quilted green velvet bed, padded wall panels and LED light under the base.",
      sq: "Shtrat kadife jeshile i kapitonuar, panele muri të mbushura dhe dritë LED poshtë bazës.",
      de: "Ein gestepptes grünes Samtbett, gepolsterte Wandpaneele und LED-Licht unter dem Sockel.",
      sv: "En quiltad grön sammetssäng, stoppade väggpaneler och LED-ljus under sängen.",
      no: "En quiltet grønn fløyelsseng, polstrede veggpaneler og LED-lys under sengen."
    }
  },
  {
    id: "bedroom-white-wardrobe", code: "DL-403", category: "bedroom",
    photos: ["images/bedroom-white-wardrobe-1.jpg"],
    name: { en: "Bedroom with white wardrobe", sq: "Dhomë gjumi me gardërobë të bardhë", de: "Schlafzimmer mit weißem Schrank", sv: "Sovrum med vit garderob", no: "Soverom med hvit garderobe" },
    desc: {
      en: "A white wardrobe wall with gold-tone trim, a lit panelled headboard and a bench.",
      sq: "Mur gardërobe i bardhë me shirita në ngjyrë ari, kokë shtrati me panele të ndriçuara dhe stol.",
      de: "Eine weiße Schrankwand mit goldfarbenen Leisten, ein beleuchtetes Kopfteil aus Paneelen und eine Bank.",
      sv: "En vit garderobsvägg med guldfärgade lister, en belyst panelad huvudgavel och en bänk.",
      no: "En hvit garderobevegg med gullfargede lister, en opplyst panelt hodegavl og en benk."
    }
  },
  {
    id: "upholstered-storage-bed", code: "DL-404", category: "bedroom",
    photos: ["images/upholstered-storage-bed-1.jpg"],
    name: { en: "Upholstered bed with storage", sq: "Shtrat i veshur me hapësirë ruajtjeje", de: "Polsterbett mit Stauraum", sv: "Klädd säng med förvaring", no: "Polstret seng med oppbevaring" },
    desc: {
      en: "A tall upholstered headboard, a bench at the foot and a lift-up base for storage.",
      sq: "Kokë shtrati e lartë e veshur, stol në fund dhe bazë që ngrihet për ruajtje.",
      de: "Ein hohes Polsterkopfteil, eine Bank am Fußende und ein hochklappbarer Bettkasten.",
      sv: "En hög klädd huvudgavel, en bänk vid fotänden och en uppfällbar sängbotten med förvaring.",
      no: "En høy polstret hodegavl, en benk ved fotenden og en løftbar bunn med oppbevaring."
    }
  },
  {
    id: "led-headboard-bed", code: "DL-405", category: "bedroom",
    photos: ["images/led-headboard-bed-1.jpg"],
    name: { en: "Bed with soft lighting", sq: "Shtrat me ndriçim të butë", de: "Bett mit sanfter Beleuchtung", sv: "Säng med mjuk belysning", no: "Seng med mykt lys" },
    desc: {
      en: "An upholstered bed with indirect light around the headboard and ceiling.",
      sq: "Shtrat i veshur me ndriçim indirekt rreth kokës së shtratit dhe tavanit.",
      de: "Ein Polsterbett mit indirektem Licht rund um Kopfteil und Decke.",
      sv: "En klädd säng med indirekt ljus runt huvudgaveln och taket.",
      no: "En polstret seng med indirekte lys rundt hodegavlen og taket."
    }
  },
  {
    id: "bed-with-wardrobe", code: "DL-406", category: "bedroom",
    photos: ["images/bed-with-wardrobe-1.jpg"],
    name: { en: "Bedroom with built-in wardrobe", sq: "Dhomë gjumi me gardërobë të integruar", de: "Schlafzimmer mit Einbauschrank", sv: "Sovrum med inbyggd garderob", no: "Soverom med innebygd garderobe" },
    desc: {
      en: "A full-height wardrobe with a glass-front section next to an upholstered bed.",
      sq: "Gardërobë deri në tavan me një pjesë me xham, pranë një shtrati të veshur.",
      de: "Ein raumhoher Schrank mit Glasfront-Element neben einem Polsterbett.",
      sv: "En garderob från golv till tak med en glasdel, bredvid en klädd säng.",
      no: "En garderobe fra gulv til tak med en glassdel, ved siden av en polstret seng."
    }
  },
  {
    id: "bedroom-mirror-wardrobe", code: "DL-407", category: "bedroom",
    photos: ["images/bedroom-mirror-wardrobe-1.jpg"],
    name: { en: "Bedroom with mirrored wardrobe", sq: "Dhomë gjumi me gardërobë me pasqyrë", de: "Schlafzimmer mit Spiegelschrank", sv: "Sovrum med spegelgarderob", no: "Soverom med speilgarderobe" },
    desc: {
      en: "Mirrored wardrobe doors, a dressing table and a round pendant light.",
      sq: "Dyer gardërobe me pasqyrë, tavolinë tualeti dhe llambë e varur në formë rrethi.",
      de: "Spiegeltüren am Schrank, ein Schminktisch und eine runde Pendelleuchte.",
      sv: "Garderobsdörrar med spegel, ett sminkbord och en rund taklampa.",
      no: "Garderobedører med speil, et sminkebord og en rund taklampe."
    }
  },
  {
    id: "bedroom-design", code: "DL-408", category: "bedroom", design: true,
    photos: ["images/bedroom-design-1.jpg", "images/bedroom-design-2.jpg", "images/bedroom-design-3.jpg", "images/bedroom-design-4.jpg", "images/bedroom-design-5.jpg"],
    name: { en: "Calm beige bedroom", sq: "Dhomë gjumi e qetë në bezhë", de: "Ruhiges Schlafzimmer in Beige", sv: "Lugnt sovrum i beige", no: "Rolig soverom i beige" },
    desc: {
      en: "Design for a calm bedroom with a low upholstered bed, wall panelling and a dressing table.",
      sq: "Dizajn për një dhomë gjumi të qetë me shtrat të ulët të veshur, panele muri dhe tavolinë tualeti.",
      de: "Entwurf eines ruhigen Schlafzimmers mit niedrigem Polsterbett, Wandverkleidung und Schminktisch.",
      sv: "Förslag på ett lugnt sovrum med låg klädd säng, väggpanel och sminkbord.",
      no: "Utkast til et rolig soverom med lav polstret seng, veggpanel og sminkebord."
    }
  },
  {
    id: "wood-panel-bedroom", code: "DL-409", category: "bedroom", isNew: true,
    photos: ["images/wood-panel-bedroom-2.jpg", "images/wood-panel-bedroom-1.jpg"],
    name: { en: "Bedroom with wood-panelled wall", sq: "Dhomë gjumi me mur me panele druri", de: "Schlafzimmer mit Holzwand", sv: "Sovrum med träpanelad vägg", no: "Soverom med trepanelt vegg" },
    desc: {
      en: "A full wood-panelled wall and beams, a blue velvet bed and white floating nightstands with drawers.",
      sq: "Mur i tërë me panele druri dhe trarë, shtrat kadife blu dhe komodina të bardha me sirtarë.",
      de: "Eine vollflächige Holzwand mit Balken, ein blaues Samtbett und weiße Nachttische mit Schubladen.",
      sv: "En hel träpanelad vägg och bjälkar, en blå sammetssäng och vita sängbord med lådor.",
      no: "En hel trepanelt vegg og bjelker, en blå fløyelsseng og hvite nattbord med skuffer."
    }
  },

  /* ---------- Children's rooms ---------- */
  {
    id: "house-bed-kids-room", code: "DL-501", category: "kids",
    photos: ["images/house-bed-kids-room-1.jpg", "images/house-bed-kids-room-2.jpg"],
    name: { en: "Children's room with house bed", sq: "Dhomë fëmijësh me shtrat-shtëpi", de: "Kinderzimmer mit Hausbett", sv: "Barnrum med husäng", no: "Barnerom med hus-seng" },
    desc: {
      en: "A house-shaped bed, colourful storage, arched shelves and a second upholstered bed.",
      sq: "Shtrat në formë shtëpie, hapësira ruajtjeje me ngjyra, rafte me harqe dhe një shtrat i dytë i veshur.",
      de: "Ein Bett in Hausform, farbiger Stauraum, Regale mit Bögen und ein zweites Polsterbett.",
      sv: "En säng formad som ett hus, färgglad förvaring, välvda hyllor och en andra klädd säng.",
      no: "En seng formet som et hus, fargerik oppbevaring, buede hyller og en ekstra polstret seng."
    }
  },

  /* ---------- Wardrobes & hallway ---------- */
  {
    id: "walk-in-wardrobe", code: "DL-601", category: "wardrobe", design: true,
    photos: ["images/walk-in-wardrobe-1.jpg", "images/walk-in-wardrobe-2.jpg", "images/walk-in-wardrobe-3.jpg"],
    name: { en: "Walk-in wardrobe", sq: "Dhomë garderobe", de: "Begehbarer Kleiderschrank", sv: "Walk-in-closet", no: "Walk-in garderobe" },
    desc: {
      en: "Design for a dressing room with open wood shelving, hanging rails and a bench.",
      sq: "Dizajn për dhomë garderobe me rafte të hapura druri, shufra për varëse dhe stol.",
      de: "Entwurf eines Ankleidezimmers mit offenen Holzregalen, Kleiderstangen und einer Bank.",
      sv: "Förslag på ett klädrum med öppna trähyllor, klädstänger och en bänk.",
      no: "Utkast til et garderoberom med åpne trehyller, klesstenger og en benk."
    }
  },
  {
    id: "hallway-cabinets", code: "DL-602", category: "wardrobe", design: true,
    photos: ["images/hallway-cabinets-1.jpg", "images/hallway-cabinets-2.jpg", "images/hallway-cabinets-3.jpg"],
    name: { en: "Hallway cabinets", sq: "Dollapë korridori", de: "Flurschränke", sv: "Hallskåp", no: "Gangskap" },
    desc: {
      en: "Design for a hallway with full-height handleless cabinets, a marble shelf and light strips.",
      sq: "Dizajn për korridor me dollapë deri në tavan pa doreza, raft mermeri dhe shirita drite.",
      de: "Entwurf eines Flurs mit raumhohen grifflosen Schränken, einer Marmorablage und Lichtleisten.",
      sv: "Förslag på en hall med greppfria skåp från golv till tak, en marmorhylla och ljuslister.",
      no: "Utkast til en gang med grepsfrie skap fra gulv til tak, en marmorhylle og lyslister."
    }
  },
  {
    id: "arched-glass-wardrobe", code: "DL-603", category: "wardrobe", isNew: true,
    photos: ["images/arched-glass-wardrobe-1.jpg"],
    name: { en: "Wardrobe with arched glass doors", sq: "Gardërobë me dyer xhami me hark", de: "Schrank mit gewölbten Glastüren", sv: "Garderob med välvda glasdörrar", no: "Garderobe med buede glassdører" },
    desc: {
      en: "An oak wardrobe with arched glass doors and interior lighting, built around the bedroom door.",
      sq: "Gardërobë lisi me dyer xhami në formë harku dhe ndriçim të brendshëm, e ndërtuar rreth derës së dhomës.",
      de: "Ein Eichenschrank mit gewölbten Glastüren und Innenbeleuchtung, um die Zimmertür herum gebaut.",
      sv: "En ekgarderob med välvda glasdörrar och innerbelysning, byggd runt sovrumsdörren.",
      no: "En eikegarderobe med buede glassdører og innvendig lys, bygget rundt soveromsdøren."
    }
  },
  {
    id: "attic-wardrobe", code: "DL-604", category: "wardrobe", isNew: true,
    photos: ["images/attic-wardrobe-1.jpg"],
    name: { en: "Attic wardrobe with dressing table", sq: "Gardërobë në papafingo me tavolinë tualeti", de: "Dachschrägen-Schrank mit Schminktisch", sv: "Garderob under snedtak med sminkbord", no: "Garderobe under skråtak med sminkebord" },
    desc: {
      en: "An oak wardrobe fitted under the sloping ceiling, with lit open shelves and a floating dressing table with a round mirror.",
      sq: "Gardërobë lisi e përshtatur nën tavanin e pjerrët, me rafte të hapura të ndriçuara dhe tavolinë tualeti të varur me pasqyrë të rrumbullakët.",
      de: "Ein Eichenschrank unter der Dachschräge mit beleuchteten offenen Fächern und einem schwebenden Schminktisch mit rundem Spiegel.",
      sv: "En ekgarderob anpassad efter snedtaket, med belysta öppna hyllor och ett vägghängt sminkbord med rund spegel.",
      no: "En eikegarderobe tilpasset skråtaket, med opplyste åpne hyller og et vegghengt sminkebord med rundt speil."
    }
  },
  {
    id: "glass-door-attic-wardrobe", code: "DL-605", category: "wardrobe", isNew: true,
    photos: ["images/glass-door-attic-wardrobe-1.jpg"],
    name: { en: "Glass-door wardrobe with TV niche", sq: "Gardërobë me dyer xhami dhe vend për TV", de: "Glastürenschrank mit TV-Nische", sv: "Garderob med glasdörrar och TV-nisch", no: "Garderobe med glassdører og TV-nisje" },
    desc: {
      en: "A wood wardrobe with tinted glass doors, cut to fit the sloping ceiling, with an open niche for the TV.",
      sq: "Gardërobë druri me dyer xhami të errësuar, e prerë sipas tavanit të pjerrët, me një kamare të hapur për TV.",
      de: "Ein Holzschrank mit getönten Glastüren, passend zur Dachschräge geschnitten, mit offener Nische für den Fernseher.",
      sv: "En garderob i trä med tonade glasdörrar, anpassad efter snedtaket, med en öppen nisch för TV:n.",
      no: "En garderobe i tre med tonede glassdører, tilpasset skråtaket, med en åpen nisje til TV-en."
    }
  },
  {
    id: "lit-hallway-cabinet", code: "DL-606", category: "wardrobe", isNew: true,
    photos: ["images/lit-hallway-cabinet-1.jpg"],
    name: { en: "Hallway cabinet with lit shelves", sq: "Dollap korridori me rafte të ndriçuara", de: "Flurschrank mit beleuchteten Regalen", sv: "Hallskåp med belysta hyllor", no: "Gangskap med opplyste hyller" },
    desc: {
      en: "Handleless hallway cabinets with a lit display section, a ribbed back panel and a tall framed mirror.",
      sq: "Dollapë korridori pa doreza me pjesë ekspozimi të ndriçuar, panel të pasmë me brinjë dhe pasqyrë të lartë me kornizë.",
      de: "Grifflose Flurschränke mit beleuchtetem Vitrinenteil, geriffelter Rückwand und hohem gerahmtem Spiegel.",
      sv: "Greppfria hallskåp med en belyst utställningsdel, räfflad bakpanel och en hög spegel med ram.",
      no: "Grepsfrie gangskap med en opplyst utstillingsdel, rillet bakpanel og et høyt speil med ramme."
    }
  },
  {
    id: "white-hallway-wardrobes", code: "DL-607", category: "wardrobe", isNew: true,
    photos: ["images/white-hallway-wardrobes-1.jpg"],
    name: { en: "White hallway wardrobes", sq: "Gardëroba të bardha në korridor", de: "Weiße Flurschränke", sv: "Vita hallgarderober", no: "Hvite gangskap" },
    desc: {
      en: "Full-height white wardrobes with framed doors and black bar handles along the hallway.",
      sq: "Gardëroba të bardha deri në tavan me dyer me kornizë dhe doreza të zeza përgjatë korridorit.",
      de: "Raumhohe weiße Schränke mit Rahmentüren und schwarzen Stangengriffen entlang des Flurs.",
      sv: "Vita garderober från golv till tak med ramdörrar och svarta stånghandtag längs hallen.",
      no: "Hvite garderober fra gulv til tak med rammedører og svarte stanghåndtak langs gangen."
    }
  },

  /* ---------- Shops & offices ---------- */
  {
    id: "reception-desk", code: "DL-701", category: "commercial", isNew: true,
    photos: ["images/reception-desk-1.jpg"],
    name: { en: "Reception desk and display unit", sq: "Banak recepsioni dhe njësi ekspozimi", de: "Empfangstheke und Präsentationsregal", sv: "Reception och utställningshylla", no: "Resepsjonsdisk og utstillingsreol" },
    desc: {
      en: "A rounded wood and plaster reception desk under lit ceiling lines, with a freestanding display unit behind.",
      sq: "Banak recepsioni i rrumbullakosur prej druri dhe suvaje nën vija drite në tavan, me njësi ekspozimi që qëndron vetë prapa.",
      de: "Eine abgerundete Empfangstheke aus Holz und Putz unter Lichtlinien an der Decke, dahinter ein freistehendes Präsentationsregal.",
      sv: "En rundad reception i trä och puts under belysta taklinjer, med en fristående utställningshylla bakom.",
      no: "En avrundet resepsjonsdisk i tre og puss under lyslinjer i taket, med en frittstående utstillingsreol bak."
    }
  },
  {
    id: "velvet-lounge-seating", code: "DL-702", category: "commercial", isNew: true,
    photos: ["images/velvet-lounge-seating-1.jpg"],
    name: { en: "Velvet lounge seating", sq: "Ndenjëse kadifeje për pritje", de: "Lounge-Sitzlandschaft aus Samt", sv: "Loungesoffa i sammet", no: "Loungesofa i fløyel" },
    desc: {
      en: "Modular velvet seating in blue and beige with a channel-stitched backrest, made for a large showroom.",
      sq: "Ndenjëse modulare kadifeje në blu dhe bezhë me mbështetëse të qepur me kanale, e punuar për një showroom të madh.",
      de: "Modulare Samtsitzlandschaft in Blau und Beige mit gesteppter Rückenlehne, gefertigt für einen großen Showroom.",
      sv: "Modulär sittgrupp i blå och beige sammet med kanalsydd rygg, gjord för en stor showroom.",
      no: "Modulær sittegruppe i blå og beige fløyel med kanalsydd rygg, laget for et stort showroom."
    }
  }
];
