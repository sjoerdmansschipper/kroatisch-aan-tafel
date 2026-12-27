// Lesinhoud. {man|vrouw} hangt af van wie leert, <vriendin|vriend> van de partner.
// Item: [Kroatisch, Nederlands, tip, [ook goed]]
const UNITS = [
{ t: 'Begroeten', d: 'Binnenkomen zonder stil te vallen', lessons: [
  { t: 'Hallo en dag', i: [
    ['Bok!', 'Hoi!', 'Informeel. Kan ook ‘doei’ betekenen. Aan de kust hoor je ook vaak ‘Ćao!’.', ['Ćao']],
    ['Dobar dan!', 'Goedendag!', 'Netjes en altijd veilig als je je schoonouders voor het eerst ziet.'],
    ['Dobro jutro!', 'Goedemorgen!'],
    ['Dobra večer!', 'Goedenavond!', '', ['Dobar večer']],
    ['Laku noć!', 'Welterusten!'],
    ['Doviđenja!', 'Tot ziens!', 'De beleefde manier om afscheid te nemen.'] ] },
  { t: 'Beleefd zijn', i: [
    ['Hvala.', 'Dank je.'],
    ['Hvala lijepa!', 'Hartelijk bedankt!', '', ['Puno hvala']],
    ['Molim.', 'Alsjeblieft.', 'Bij een vraag. Als antwoord op ‘hvala’ betekent het ‘graag gedaan’, en als vraag ‘wat zegt u?’.'],
    ['Oprostite.', 'Pardon.', 'Tegen iemand die je met ‘je’ aanspreekt zeg je ‘Oprosti’.', ['Oprosti']],
    ['Nema na čemu.', 'Graag gedaan.'],
    ['Da.', 'Ja.'],
    ['Ne.', 'Nee.'] ] },
  { t: 'Hoe gaat het?', i: [
    ['Kako si?', 'Hoe gaat het met je?', 'Tegen familie en vrienden die je met ‘je’ aanspreekt.'],
    ['Kako ste?', 'Hoe gaat het met u?', 'Gebruik dit bij je schoonouders tot zij zeggen dat ‘ti’ (je) mag.'],
    ['Dobro sam, hvala.', 'Het gaat goed, dank je.', '', ['Ja sam dobro, hvala']],
    ['A ti?', 'En jij?'],
    ['A Vi?', 'En u?'],
    ['Drago mi je.', 'Aangenaam kennis te maken.', 'Letterlijk: het is me een genoegen.'] ] } ],
  dlg: { t: 'Aan de voordeur', who: '<Punica|Svekrva>', wnl: 'je schoonmoeder', s: [
    ['z', 'Dobar dan! Dobro {došao|došla}!', 'Goedendag! Welkom!'],
    ['j', 'Dobar dan!', ['Laku noć!', 'Doviđenja!']],
    ['z', 'Kako si?', 'Hoe gaat het met je?'],
    ['j', 'Dobro sam, hvala.', ['Oprostite.', 'Laku noć!']],
    ['z', 'I ja sam dobro. Drago mi je!', 'Met mij gaat het ook goed. Aangenaam!'],
    ['j', 'Drago mi je.', ['Ne.', 'Dobro jutro!']],
    ['z', 'Uđi, molim te!', 'Kom binnen, alsjeblieft!'],
    ['j', 'Hvala lijepa!', ['Nema na čemu.', 'A ti?']] ] } },

{ t: 'Over jezelf', d: 'Vertellen wie je bent en waar je vandaan komt', lessons: [
  { t: 'Wie ben je?', i: [
    ['Kako se zoveš?', 'Hoe heet je?', '', ['Kako se ti zoveš']],
    ['Zovem se…', 'Ik heet…', 'Zet je naam erachter. In deze oefeningen hoef je die niet te zeggen of te typen.', ['Ja se zovem']],
    ['Ja sam {Nizozemac|Nizozemka}.', 'Ik ben {Nederlander|Nederlandse}.', '', ['{Nizozemac|Nizozemka} sam']],
    ['Ja sam iz Nizozemske.', 'Ik kom uit Nederland.', 'Nizozemska wordt Nizozemske na ‘iz’ (uit).', ['Iz Nizozemske sam', 'Dolazim iz Nizozemske']],
    ['Odakle si?', 'Waar kom je vandaan?', '', ['Odakle si ti']],
    ['Živim u Bredi.', 'Ik woon in Breda.', 'Breda wordt Bredi na ‘u’ (in).', ['Ja živim u Bredi']] ] },
  { t: 'Leeftijd en taal', i: [
    ['Koliko imaš godina?', 'Hoe oud ben je?', 'Letterlijk: hoeveel jaren heb je?', ['Koliko godina imaš']],
    ['Imam dvadeset dvije godine.', 'Ik ben 22 jaar.', 'Letterlijk: ik heb 22 jaren. Na je verjaardag wordt het ‘dvadeset tri godine’.', ['Ja imam dvadeset dvije godine', 'Imam dvadeset i dvije godine']],
    ['Učim hrvatski.', 'Ik leer Kroatisch.', '‘Ik’ (ja) laat je meestal weg: de -m aan het eind zegt het al.', ['Ja učim hrvatski']],
    ['Govorim malo hrvatski.', 'Ik spreek een beetje Kroatisch.', '', ['Malo govorim hrvatski', 'Ja govorim malo hrvatski']],
    ['Govorite li engleski?', 'Spreekt u Engels?', 'Het woordje ‘li’ maakt er een vraag van.'],
    ['Gdje živiš?', 'Waar woon je?', '', ['Gdje ti živiš']] ] },
  { t: 'Als je het niet snapt', i: [
    ['Ne razumijem.', 'Ik begrijp het niet.', '', ['Ja ne razumijem']],
    ['Sporije, molim.', 'Langzamer, alstublieft.', '', ['Molim, sporije']],
    ['Možete li ponoviti?', 'Kunt u dat herhalen?', 'Tegen iemand die je met ‘je’ aanspreekt: ‘Možeš li ponoviti?’', ['Možete li to ponoviti']],
    ['Što to znači?', 'Wat betekent dat?'],
    ['Kako se kaže…?', 'Hoe zeg je…?', 'Zet er het Nederlandse of Engelse woord achter en wijs aan wat je bedoelt.'],
    ['Ne znam.', 'Ik weet het niet.', '', ['Ja ne znam']] ] },
  { t: 'Ik ben, jij bent', i: [
    ['ja sam', 'ik ben'],
    ['ti si', 'jij bent'],
    ['on je', 'hij is'],
    ['ona je', 'zij is'],
    ['mi smo', 'wij zijn'],
    ['vi ste', 'jullie zijn', 'Met een hoofdletter (Vi ste) betekent het ‘u bent’.'],
    ['oni su', 'zij zijn', 'Voor een groep met alleen vrouwen: ‘one su’.', ['one su']] ] } ],
  dlg: { t: 'Vragen van je schoonvader', who: '<Punac|Svekar>', wnl: 'je schoonvader', s: [
    ['z', 'Odakle si?', 'Waar kom je vandaan?'],
    ['j', 'Ja sam iz Nizozemske.', ['Učim hrvatski.', 'Kako se zoveš?']],
    ['z', 'A gdje živiš?', 'En waar woon je?'],
    ['j', 'Živim u Bredi.', ['Ne razumijem.', 'Zovem se…']],
    ['z', 'Koliko imaš godina?', 'Hoe oud ben je?'],
    ['j', 'Imam dvadeset dvije godine.', ['Govorim malo hrvatski.', 'Odakle si?']],
    ['z', 'Govoriš li hrvatski?', 'Spreek je Kroatisch?'],
    ['j', 'Govorim malo hrvatski.', ['Živim u Bredi.', 'Što to znači?']],
    ['z', 'Bravo! Odlično govoriš!', 'Goed zo! Je spreekt het uitstekend!'],
    ['j', 'Hvala lijepa!', ['Sporije, molim.', 'Gdje živiš?']] ] } },

{ t: 'Familie', d: 'Iedereen bij de juiste naam noemen', lessons: [
  { t: 'Wie is wie?', i: [
    ['majka', 'moeder', '‘Mama’ is ook in het Kroatisch gewoon mama.'],
    ['otac', 'vader', '‘Papa’ is ‘tata’.'],
    ['brat', 'broer'],
    ['sestra', 'zus'],
    ['baka', 'oma', 'Aan de kust hoor je ook ‘nona’.', ['nona']],
    ['djed', 'opa', 'Aan de kust hoor je ook ‘nono’.', ['nono']],
    ['obitelj', 'familie, gezin'] ] },
  { t: 'Jouw schoonfamilie', i: [
    ['<punica|svekrva>', 'schoonmoeder', 'De moeder van je <vriendin|vriend>. De moeder van een <man|vrouw> heet voor <zijn vrouw|haar man> <svekrva|punica>.'],
    ['<punac|svekar>', 'schoonvader', 'De vader van je <vriendin|vriend>.<  Je hoort ook ‘tast’.|>', ['<tast|svekar>']],
    ['<moja djevojka|moj dečko>', 'mijn <vriendin|vriend>'],
    ['Ovo je moja obitelj.', 'Dit is mijn familie.', 'Obitelj is vrouwelijk, daarom ‘moja’.'],
    ['Imam brata.', 'Ik heb een broer.', 'Brat wordt brata na ‘ik heb’. Heb je geen broer? Dan: ‘Nemam brata’.', ['Ja imam brata']],
    ['Imam sestru.', 'Ik heb een zus.', 'Sestra wordt sestru na ‘ik heb’. Heb je geen zus? Dan: ‘Nemam sestru’.', ['Ja imam sestru']] ] },
  { t: 'Voor het eerst op bezoek', i: [
    ['Hvala na pozivu.', 'Bedankt voor de uitnodiging.'],
    ['Imate lijepu kuću.', 'U hebt een mooi huis.', '', ['Imate lijep dom', 'Vi imate lijepu kuću']],
    ['Ovo je za Vas.', 'Dit is voor u.', 'Handig bij een cadeautje. Tegen één persoon met ‘je’: ‘Ovo je za tebe’.'],
    ['Imaš li braću ili sestre?', 'Heb je broers of zussen?'],
    ['Gdje je kupaonica?', 'Waar is de badkamer?'],
    ['Volim te.', 'Ik hou van je.', 'Voor je <vriendin|vriend>, niet voor je schoonvader.', ['Ja te volim']] ] } ],
  dlg: { t: 'Met een cadeautje', who: '<Punica|Svekrva>', wnl: 'je schoonmoeder', s: [
    ['z', 'Dobro {došao|došla} u našu kuću!', 'Welkom in ons huis!'],
    ['j', 'Hvala na pozivu.', ['Imam brata.', 'Volim te.']],
    ['z', 'Ovo je dnevni boravak.', 'Dit is de woonkamer.'],
    ['j', 'Imate lijepu kuću.', ['Imaš li braću ili sestre?', 'Ne znam.']],
    ['z', 'Hvala! Što je to?', 'Dank je! Wat is dat?'],
    ['j', 'Ovo je za Vas.', ['Ovo je moja obitelj.', 'Gdje je kupaonica?']],
    ['z', 'Hvala lijepa! Imaš li braću ili sestre?', 'Hartelijk bedankt! Heb je broers of zussen?'],
    ['j', 'Imam brata.', ['Odakle si?', 'Hvala na pozivu.']] ] } },

{ t: 'Aan tafel', d: 'Eten, proosten en vriendelijk nee zeggen', lessons: [
  { t: 'Eten en drinken', i: [
    ['voda', 'water'],
    ['kruh', 'brood'],
    ['kava', 'koffie'],
    ['pivo', 'bier'],
    ['vino', 'wijn'],
    ['meso', 'vlees'],
    ['riba', 'vis'],
    ['juha', 'soep'] ] },
  { t: 'Tijdens het eten', i: [
    ['Dobar tek!', 'Eet smakelijk!'],
    ['Živjeli!', 'Proost!', 'Kijk elkaar aan bij het proosten.'],
    ['Jako je ukusno!', 'Het is heel lekker!', 'Zeg dit vroeg en vaak.', ['Vrlo je ukusno', 'Ovo je jako ukusno', 'To je jako ukusno']],
    ['Još malo, molim.', 'Nog een beetje, alstublieft.', '', ['Molim, još malo']],
    ['{Sit|Sita} sam, hvala.', 'Ik zit vol, dank u.', 'Een {man|vrouw} zegt ‘{sit|sita}’, een {vrouw|man} ‘{sita|sit}’.', ['Ja sam {sit|sita}, hvala', 'Hvala, {sit|sita} sam']],
    ['Mogu li dobiti čašu vode?', 'Mag ik een glas water?'] ] },
  { t: 'Zeggen wat je wilt', i: [
    ['{Gladan|Gladna} sam.', 'Ik heb honger.', 'Een {man|vrouw} zegt ‘{gladan|gladna}’, een {vrouw|man} ‘{gladna|gladan}’.', ['Ja sam {gladan|gladna}']],
    ['{Žedan|Žedna} sam.', 'Ik heb dorst.', '', ['Ja sam {žedan|žedna}']],
    ['Što želiš piti?', 'Wat wil je drinken?'],
    ['Jednu kavu, molim.', 'Eén koffie, alstublieft.', 'Kava wordt kavu, omdat je om de koffie vraagt.', ['Molim jednu kavu', 'Kavu, molim']],
    ['Ne jedem meso.', 'Ik eet geen vlees.', 'Vervang ‘meso’ door iets anders dat je niet eet.', ['Ja ne jedem meso']],
    ['Mogu li pomoći?', 'Kan ik helpen?', 'Een goede zin na het eten.'] ] } ],
  dlg: { t: 'Eten bij oma', who: 'Baka', wnl: 'de oma van je <vriendin|vriend>', s: [
    ['z', 'Jesi li {gladan|gladna}?', 'Heb je honger?'],
    ['j', '{Gladan|Gladna} sam.', ['Živjeli!', 'Gdje je kupaonica?']],
    ['z', 'Izvoli, jedi!', 'Alsjeblieft, eet maar!'],
    ['j', 'Dobar tek!', ['Laku noć!', 'Mogu li pomoći?']],
    ['z', 'Je li dobro?', 'Is het goed?'],
    ['j', 'Jako je ukusno!', ['{Žedan|Žedna} sam.', 'Što želiš piti?']],
    ['z', 'Želiš li još?', 'Wil je nog meer?'],
    ['j', 'Još malo, molim.', ['Dobar tek!', 'Ne razumijem.']],
    ['z', 'A još malo mesa?', 'En nog een beetje vlees?'],
    ['j', '{Sit|Sita} sam, hvala.', ['{Gladan|Gladna} sam.', 'Jednu kavu, molim.']] ] } },

{ t: 'Getallen en tijd', d: 'Tellen tot tien en iets afspreken', lessons: [
  { t: 'Eén tot vijf', i: [
    ['jedan', 'één'], ['dva', 'twee'], ['tri', 'drie'], ['četiri', 'vier'], ['pet', 'vijf'] ] },
  { t: 'Zes tot tien', i: [
    ['šest', 'zes'], ['sedam', 'zeven'], ['osam', 'acht'], ['devet', 'negen'], ['deset', 'tien'] ] },
  { t: 'Vandaag en morgen', i: [
    ['danas', 'vandaag'],
    ['sutra', 'morgen'],
    ['jučer', 'gisteren'],
    ['sada', 'nu', '', ['sad']],
    ['Koliko je sati?', 'Hoe laat is het?'],
    ['Vidimo se sutra!', 'Tot morgen!', 'Letterlijk: we zien elkaar morgen.'] ] } ],
  dlg: { t: 'Koffie bestellen', who: 'Konobar', wnl: 'de ober', s: [
    ['z', 'Dobar dan, izvolite!', 'Goedendag, zegt u het maar!'],
    ['j', 'Jednu kavu, molim.', ['Koliko je sati?', 'Vidimo se sutra!']],
    ['z', 'Još nešto?', 'Verder nog iets?'],
    ['j', 'Mogu li dobiti čašu vode?', ['Koliko imaš godina?', 'Dobro jutro!']],
    ['z', 'Naravno. Izvolite!', 'Natuurlijk. Alstublieft!'],
    ['j', 'Hvala lijepa!', ['Živjeli!', 'Ne znam.']],
    ['z', 'Dolazite li opet sutra?', 'Komt u morgen weer?'],
    ['j', 'Vidimo se sutra!', ['Ne jedem meso.', 'Drago mi je.']] ] } },

{ t: 'Gezellig kletsen', d: 'Het weer, voetbal en de zee', lessons: [
  { t: 'Het weer', i: [
    ['Kakvo je vrijeme?', 'Wat voor weer is het?'],
    ['Danas je lijepo vrijeme.', 'Vandaag is het mooi weer.', '', ['Lijepo je vrijeme danas', 'Vrijeme je danas lijepo']],
    ['Vruće je.', 'Het is heet.'],
    ['Hladno je.', 'Het is koud.'],
    ['Pada kiša.', 'Het regent.', 'Letterlijk: er valt regen.', ['Kiša pada']],
    ['Kako je bilo na poslu?', 'Hoe was het op het werk?'] ] },
  { t: 'Wat vind je leuk?', i: [
    ['Što voliš raditi?', 'Wat doe je graag?'],
    ['Volim nogomet.', 'Ik hou van voetbal.', 'Vervang ‘nogomet’ door wat jij leuk vindt.', ['Ja volim nogomet']],
    ['Volim glazbu.', 'Ik hou van muziek.', '', ['Ja volim glazbu']],
    ['Sviđa mi se Hrvatska.', 'Ik vind Kroatië leuk.', '', ['Hrvatska mi se sviđa']],
    ['Hrvatska je prekrasna.', 'Kroatië is prachtig.'],
    ['Idemo na more!', 'We gaan naar zee!'] ] },
  { t: 'Reageren', i: [
    ['Naravno!', 'Natuurlijk!'],
    ['Možda.', 'Misschien.'],
    ['Stvarno?', 'Echt waar?'],
    ['Slažem se.', 'Ik ben het ermee eens.', '', ['Ja se slažem']],
    ['Nema problema.', 'Geen probleem.', '', ['Nije problem']],
    ['{Umoran|Umorna} sam.', 'Ik ben moe.', 'Een {man|vrouw} zegt ‘{umoran|umorna}’, een {vrouw|man} ‘{umorna|umoran}’.', ['Ja sam {umoran|umorna}']] ] } ],
  dlg: { t: 'Op het terras', who: 'Brat', wnl: 'de broer van je <vriendin|vriend>', s: [
    ['z', 'Kakvo je vrijeme danas?', 'Wat voor weer is het vandaag?'],
    ['j', 'Danas je lijepo vrijeme.', ['{Umoran|Umorna} sam.', 'Volim glazbu.']],
    ['z', 'Sviđa li ti se Hrvatska?', 'Vind je Kroatië leuk?'],
    ['j', 'Hrvatska je prekrasna.', ['Pada kiša.', 'Kako je bilo na poslu?']],
    ['z', 'Što voliš raditi?', 'Wat doe je graag?'],
    ['j', 'Volim nogomet.', ['Hladno je.', 'Nema problema.']],
    ['z', 'I ja! Hoćeš li gledati utakmicu s nama?', 'Ik ook! Wil je de wedstrijd met ons kijken?'],
    ['j', 'Naravno!', ['Vruće je.', 'Stvarno?']] ] } },

{ t: 'Feest en afscheid', d: 'Feliciteren, bedanken en weggaan', lessons: [
  { t: 'Feestdagen', i: [
    ['Sretan rođendan!', 'Fijne verjaardag!'],
    ['Čestitam!', 'Gefeliciteerd!', 'Bij een diploma, nieuwe baan of verloving.', ['Čestitke']],
    ['Sretan Božić!', 'Vrolijk kerstfeest!'],
    ['Sretna Nova godina!', 'Gelukkig nieuwjaar!'],
    ['Sretan put!', 'Goede reis!'] ] },
  { t: 'Bedanken', i: [
    ['Bilo je prekrasno.', 'Het was geweldig.'],
    ['Hvala na svemu.', 'Bedankt voor alles.', '', ['Hvala za sve']],
    ['Hvala na gostoprimstvu.', 'Bedankt voor de gastvrijheid.', 'Een lange, maar hij maakt indruk.'],
    ['Moramo ići.', 'We moeten gaan.', '', ['Mi moramo ići']],
    ['Vidimo se uskoro!', 'Tot gauw!'] ] },
  { t: 'Warm afscheid', i: [
    ['Čuvajte se!', 'Pas goed op uzelf!', 'Tegen iemand die je met ‘je’ aanspreekt: ‘Čuvaj se!’'],
    ['Pozdravite obitelj.', 'Doe de groeten aan de familie.', '', ['Pozdravite svoju obitelj']],
    ['Nedostajat ćete mi.', 'Ik zal u missen.', 'Tegen iemand die je met ‘je’ aanspreekt: ‘Nedostajat ćeš mi’.'],
    ['Dođite u Nizozemsku!', 'Kom naar Nederland!', 'Tegen ‘u’ of tegen een groep.', ['Dođite nam u Nizozemsku']] ] } ],
  dlg: { t: 'Weer naar huis', who: '<Punica|Svekrva>', wnl: 'je schoonmoeder', s: [
    ['z', 'Zar već idete?', 'Gaan jullie nu al?'],
    ['j', 'Moramo ići.', ['Sretan Božić!', 'Čestitam!']],
    ['z', 'Šteta! Kako ti je bilo kod nas?', 'Jammer! Hoe vond je het bij ons?'],
    ['j', 'Bilo je prekrasno.', ['Sretan rođendan!', 'Ne znam.']],
    ['z', 'Dođi nam opet!', 'Kom nog eens langs!'],
    ['j', 'Vidimo se uskoro!', ['Pada kiša.', 'Dobro jutro!']],
    ['z', 'Sretan put!', 'Goede reis!'],
    ['j', 'Hvala na svemu.', ['Imam brata.', 'Dobar tek!']],
    ['z', 'Čuvaj se!', 'Pas goed op jezelf!'],
    ['j', 'Čuvajte se!', ['Živjeli!', 'Oprostite.']] ] } }
];

// Klanken die voor een Nederlander nieuw zijn: [letter, uitleg, voorbeeld, betekenis]
const SOUNDS = [
  ['č', 'tsj, stevig, als in ‘Tsjechië’', 'večer', 'avond'],
  ['ć', 'tsj, zachter en meer voor in de mond', 'kuća', 'huis'],
  ['š', 'sj, als in ‘sjaal’', 'šest', 'zes'],
  ['ž', 'zj, als de tweede g in ‘garage’', 'život', 'leven'],
  ['đ', 'zachte dzj, als in ‘jeans’', 'rođendan', 'verjaardag'],
  ['dž', 'hardere dzj, als in ‘jungle’', 'džem', 'jam'],
  ['c', 'altijd ts, als in ‘tsaar’', 'cesta', 'weg'],
  ['h', 'zachte ch, als in ‘lachen’', 'hvala', 'dank je'],
  ['g', 'als in het Engelse ‘go’, nooit schrapend', 'godina', 'jaar'],
  ['u', 'altijd oe', 'kuhinja', 'keuken'],
  ['lj', 'l en j tegelijk, als in ‘miljoen’', 'ljeto', 'zomer'],
  ['nj', 'nj, als in ‘oranje’', 'konj', 'paard'],
  ['r', 'rollend; soms doet de r dienst als klinker', 'prst', 'vinger']
];
// Getallen (vrouwelijk, zoals bij ‘godina’) en plaatsen na ‘u’ (in).
const EEN = ['', 'jedan', 'dva', 'tri', 'četiri', 'pet', 'šest', 'sedam', 'osam', 'devet', 'deset', 'jedanaest', 'dvanaest', 'trinaest', 'četrnaest', 'petnaest', 'šesnaest', 'sedamnaest', 'osamnaest', 'devetnaest'];
const TIEN = ['', '', 'dvadeset', 'trideset', 'četrdeset', 'pedeset', 'šezdeset', 'sedamdeset', 'osamdeset', 'devedeset'];
const numF = n => { if (n > 2 && n < 20) return EEN[n]; if (n < 3) return ['', 'jednu', 'dvije'][n]; const e = n % 10; return TIEN[n / 10 | 0] + (e ? ' ' + (e < 3 ? ['', 'jednu', 'dvije'][e] : EEN[e]) : ''); };
const jaar = n => { const e = n % 10, t = n % 100; return e === 1 && t !== 11 ? 'godinu' : e > 1 && e < 5 && (t < 12 || t > 14) ? 'godine' : 'godina'; };
const TOWNS = { Breda: ['Bredi', 'Breda', 'Breda'], Amsterdam: ['Amsterdamu', 'Amsterdam', 'Amsterdam'], Rotterdam: ['Rotterdamu', 'Rotterdam', 'Rotterdam'], Utrecht: ['Utrechtu', 'Utrecht', 'Utrecht'], Eindhoven: ['Eindhovenu', 'Eindhoven', 'Eindhoven'], Tilburg: ['Tilburgu', 'Tilburg', 'Tilburg'], Groningen: ['Groningenu', 'Groningen', 'Groningen'], anders: ['Nizozemskoj', 'Nederland', 'Nizozemska'] };
if (typeof module !== 'undefined') module.exports = { UNITS, SOUNDS, TOWNS, numF, jaar };
