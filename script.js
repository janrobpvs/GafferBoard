// GafferBoard website V2.1 (English + Norwegian, updated for GafferBoard v2.0)
(function () {
  'use strict';

  // ============================================================
  // 1. LINKS. Paste your real links between the quotes.
  //    DOWNLOAD_URL example: 'https://github.com/janrobpvs/GafferBoard/releases/latest'
  //    VIRUSTOTAL_URL example: 'https://www.virustotal.com/gui/file/...'
  // ============================================================
  var DOWNLOAD_URL = 'https://github.com/janrobpvs/GafferBoard/releases/latest';
  var VIRUSTOTAL_URL = 'https://www.virustotal.com/gui/file/77fa7cccaf6483761e406aca921bb8876330db8a47d78a359af7be19ceb860d3';
  var ISSUES_URL = 'https://github.com/janrobpvs/GafferBoard/issues';

  // ============================================================
  // 2. GOOGLE ANALYTICS. Loads only after the visitor accepts cookies.
  // ============================================================
  var GA_MEASUREMENT_ID = 'G-00KLSR494S';

  // ============================================================
  // 3. NORWEGIAN TEXT. English text lives in index.html.
  //    The keys match the data-i18n attributes in index.html.
  // ============================================================
  var NO = {
    brandSub: 'Strategisk stall- og overgangsplanlegger for Football Manager 27',
    navFeatures: 'Funksjoner', navHow: 'Slik fungerer det', navDownload: 'Last ned', navFaq: 'Spørsmål', navSupport: 'Support',
    menu: 'Meny',
    h1: 'Styr stallen din.<br>Mester hele sesongen.',
    tagline: 'Stallplanlegging, taktikk, trening og overganger — alt i ett gratis verktøy.',
    lead: 'En gratis FM27-app som leser savet ditt direkte. Kartlegg stalldybden fra A-lag til akademi, få råd fra støtteapparatet, planlegg overganger sammen med DOF og scoutingteamet ditt, og planlegg taktiske grep før neste kamp med råd fra assistenttreneren din.',
    heroAlt: 'GafferBoard FM27-stallplanlegger: ungdomslag, A-lag og shortlist knyttet sammen av overganger',

    featuresH2: 'Laget for alle Football Manager 27-saver',
    c1h: 'Forstå stallen din', c1p: 'Se dybde, reserver og posisjonsdekning på én bane.',
    c2h: 'Planlegg smartere overganger', c2p: 'Behold, lån ut, selg og kjøp, med ditt faktiske budsjett for hvert vindu.',
    c3h: 'Taktikk, trening og kampforberedelse', c3p: 'Få innsikt fra assistenttreneren, motstanderscouting og en datadrevet treningsplan hver uke.',

    whyH2: 'Hvorfor GafferBoard?',
    whyLead: 'De fleste FM27-verktøy gjør én ting godt – scouter spillere, planlegger stallen, eller lar deg prate om taktikken. GafferBoard er det eneste som leser saven din direkte og samler stall, taktikk, trening og overganger i én gratis app.',
    why1h: 'Ett verktøy, ikke tre', why1p: 'Scouting, stallplanlegging, taktikk og trening betyr vanligvis å sjonglere flere separate verktøy. GafferBoard erstatter alle med ett program som leser saven din direkte.',
    why2h: 'Råd fra støtteapparatet i arbeidsflyten', why2p: 'Ingen manuelle skjermskann eller chattevinduer. Live Sportsdirektør og ukesrapporten kjører automatisk fra saven din, og AI-rapporter kommer snart.',
    why3h: 'Planlegg tre sesonger frem', why3p: 'Kartlegg A-lag, U21 og U18 på tvers av tre taktikker og de neste tre sesongene – ikke bare hvor stallen står i dag.',
    why4h: 'Helt gratis, alltid', why4p: 'Ingen abonnement, ingen Premium-nivå, og ingenting å donere for å låse opp funksjoner. Ingen reklame, ingen konto, ingen sporing.',

    vBadge: 'Siste versjon: v2.0 · Windows 10/11 · 9 språk',
    wnH3: 'Nytt i v2.0',
    wn1: '<strong>Taktikk og kampforberedelse:</strong> AstMan-profil, skaderisiko, posisjoner mot ligaen, lagstatistikk og formkurve over tid, ukentlig rapport og motstanderscouting til neste kamp.',
    wn2: '<strong>Treningsforslag:</strong> GafferBoard foreslår en ukentlig treningsplan basert på datadrevet forskning, så du slipper å bygge den fra bunnen hver uke.',
    wn3: '<strong>Optimalisert mentoring og ansvarsfordeling:</strong> Lei av at assistenttreneren stadig spør om mentorgrupper? La GafferBoard foreslå et optimalisert mentoroppsett, og et optimalt ansvarsoppsett for klubben du bare klikker deg gjennom, lagrer og glemmer.',
    wn4: '<strong>Treneroppsett og Coach Calculator:</strong> GafferBoard ser på trenerne du har og foreslår den beste plasseringen for best mulig trening. Usikker på hvilken trener du bør ansette? Coach Calculator vurderer kandidatene for deg, og den har en lærende funksjon – jo mer informasjon du gir den, jo bedre blir forslagene.',
    wn5: '<strong>Bli kjent med din AstMan og DOF:</strong> Start med en kort samtale der du forteller assistenttreneren og sportsdirektøren hva som er viktigst for deg, slik at rådene deres passer din måte å styre klubben på.',
    wn6: '<strong>9 språk:</strong> Engelsk, norsk, tysk, fransk, spansk, polsk, italiensk, portugisisk og tyrkisk.',
    sumH: 'Sjekksummer og VirusTotal',
    sumP: 'Treffene på .exe-filen (APEX, Bkav og Microsoft) er automatiske gjetninger som selvutpakkende programmer ofte får; vi mener de er falske. Portable ZIP har ingen treff, så velg den hvis antivirusprogrammet ditt reagerer.',

    howH2: 'Slik fungerer GafferBoard',
    howIntro: 'Fra savet ditt til en plan du kan følge – taktikk, trening og overganger på ett sted.',
    tabImport: 'Importer', tabSquad: 'Stall og analyse', tabTactics: 'Taktikk og kampforberedelse', tabTraining: 'Trening', tabAi: 'AI og sportsdirektør', tabRecruit: 'Rekruttering og overganger', tabClub: 'Klubb og profil',
    r1h: 'Importer klubben din',
    r1p1: 'Start med ditt eget save. Last inn FM27-savet og shortlistene dine direkte, eller åpne en plan du har lagret tidligere – med adskilt manuell lagring og krasjsikker autosave.',
    r1p2: 'GafferBoard leser bare savet ditt og endrer det aldri. Bytt fritt mellom 9 språk (engelsk, norsk, tysk, fransk, spansk, polsk, italiensk, portugisisk og tyrkisk) og trykk F11 når som helst for fullskjermmodus.',
    r1alt: 'Vinduet «Hent data», der du velger FM27-save, shortlister eller en lagret plan',
    zoom1: 'Forstørr: Importer klubben din',

    u0h: 'Forstå stallen din',
    uAh: 'Se hver posisjon med ett blikk',
    uA1: 'Se A-laget, U21 og U18 på tvers av alle tre taktikkene dine og de neste tre sesongene, med opptil tre spillere per posisjon. Vis alder, stjerner, verdi eller kontrakt ved siden av hvert navn, og klikk på den fargede prikken for å markere en spiller som behold, lån ut, vurder (salg) eller selg.',
    uA2: 'Den hjelper deg å svare på spørsmål som:',
    r2l1: 'Har jeg nok dekning på venstresiden?',
    r2l3: 'Hvilken ungdomsspiller er nærmest A-laget?',
    r2l4: 'Hvordan ser 1.- og 2.-oppstillingen min ut?',
    r2l5: 'Hvordan utvikler laget seg over de neste tre sesongene?',
    uAalt: 'FM27-stalldybde og lagoppstilling med formasjonen din og spillerdata på banen',
    zoomU1: 'Forstørr: Lagoppstilling med spillerdata',

    uCh: 'Dybdeanalyse av spillerne, bygget fra savet ditt',
    uC1: 'Sammenlign alle spillerne over 36 statistikk- og vurderingskolonner – verdi eller persentil mot ligaen, mål, målgivende, xG, pasningsprosent, taklinger, lufting og mer – sortert, filtrert og fargekodet slik at de som skiller seg ut, vises tydelig.',
    zoomU3: 'Forstørr: Spilleranalyse-tabell',
    uCalt: 'GafferBoard spilleranalyse-tabell: 36 statistikk- og vurderingskolonner per spiller, verdi eller persentil mot ligaen, med rollepasning og styrker/svakheter',
    uDh: 'Et fullstendig spillerkort for hver stallmedlem',
    uD1: 'Åpne spillerens eget rapportkort: naturlig posisjonskart, rollepasning med og uten ball, full attributtoversikt med nøkkel- og foretrukne attributter fremhevet, skjulte attributter, personlighetstrekk, kontraktsklausuler og hvor han passer i den gjeldende taktikken din.',
    zoomU4: 'Forstørr: Spillerprofil',
    uDalt: 'GafferBoard AstMan-spillerrapport: posisjoner, rollepasning, full attributtoversikt, skjulte attributter, personlighetstrekk og kontraktsklausuler',
    tKeep: 'Behold', tLoan: 'Lån ut', tConsider: 'Vurder', tSell: 'Selg', tBuyRep: 'Kjøp / Erstatt',

    tacH: 'Taktikk og kampforberedelse',
    tacIntro: 'Et helhetlig bilde av lagets form og spillestil, pluss alt du trenger for å forberede neste motstander.',
    tacL1: 'AstMan-profil og skaderisiko',
    tacL2: 'Posisjoner mot ligaen og lagstatistikk',
    tacL3: 'Formkurve over tid',
    tacL4: 'Ukentlig rapport som oppsummerer hvordan stallen har det',
    zoomTac: 'Forstørr: Taktikkoversikt',
    tacOverviewAlt: 'GafferBoard Taktikkoversikt: AstMan-profil, skaderisiko, lagstatistikk og formkurve over tid',
    tacPreH: 'Pre-match: kjenn motstanderen',
    tacPreP: 'Opponent info gir deg neste motstander med ett blikk – styrker, nylig innbyrdes statistikk mot dem og hva du bør se opp for før avspark. Dette er gratis og åpent for alle.',
    zoomPre: 'Forstørr: Pre-match motstanderinfo',
    prematchOpponentAlt: 'GafferBoard Pre-Match motstanderinfo: scoutingrapport, motstanderens styrker, innbyrdes statistikk og nøkkeltrusler',
    tacGameH: 'Pre-Match Game Plan',
    soonPill: 'Kommer',
    tacGameP: 'En kampplan som gjør motstanderscoutingen om til konkrete taktiske og lagvalgsforslag til neste kamp. Den kommer snart – resten av denne fanen er tilgjengelig nå.',
    zoomGame: 'Forstørr: Forhåndsvisning av kampplan',
    gameplanAlt: 'GafferBoard Pre-Match Game Plan: taktiske justeringer og walk-out-kort (kommer)',

    trH: 'Trening',
    trWeekH: 'Ukentlig trening, foreslått for deg',
    trWeekP: 'GafferBoard foreslår en ukentlig treningsplan basert på datadrevet forskning, slik at du slipper å bygge den fra bunnen hver uke. Se gjennom den, juster om du vil, og gå videre.',
    zoomTr1: 'Forstørr: Ukentlig treningsplan',
    trWeekAlt: 'GafferBoard ukentlig treningsplan: en rullerende måned med foreslåtte treningsøkter, belastning og intensitet',
    trMentorH: 'Optimalisert mentoring, ett klikk og ferdig',
    trMentorP: 'Lei av at assistenttreneren stadig spør deg om mentorgrupper i FM27? Bruk GafferBoards optimaliserte mentoroppsett i stedet – klikk deg gjennom det én gang, lagre, og glem det.',
    zoomTr2: 'Forstørr: Mentoroppsett',
    trMentorAlt: 'GafferBoard mentorgrupper: foreslåtte mentorer og mentorerte spillere per gruppe, med oversikt over unge spillere som er dekket',
    trCoachPlaceH: 'Riktig trener til riktig økt',
    trCoachPlaceP: 'Vil du optimalisere innplasseringen av trenerne dine? GafferBoard ser på trenerstaben du faktisk har, og foreslår oppsettet som gir spillerne dine best mulig trening.',
    zoomTr3: 'Forstørr: Treneroppsett',
    trCoachPlaceAlt: 'GafferBoard treneroppsett: anbefalt stab per treningskategori, med dine nåværende tildelinger',

    aiConvoH: 'Bli kjent med din AstMan og DOF først',
    aiConvoP: 'Før rådene begynner å komme, kan du ha en kort samtale med assistenttreneren og sportsdirektøren om hva som er viktigst for deg – aldersprofil, spillestil, finansiell forsiktighet, hvor dristig du vil være i overgangsmarkedet. Forslagene deres formes deretter av dette fra dag én.',
    zoomConvo: 'Forstørr: Samtalevindu med AstMan og DOF',
    aiConvoAlt: 'GafferBoard velkomstmøte: assistenttreneren din introduserer seg og inviterer deg til en samtale på kontoret',

    sd0h: 'AI og sportsdirektør',
    sdAh: 'Løpende stallråd og prioriteringer for stallbygging',
    sdA1: 'Få en objektiv vurdering av stallen før du binder deg til et overgangsvindu. Sportsdirektøren vurderer hver lagdel og fanger automatisk opp risikoer, fra utløpende kontrakter og spillere på vei ut uten erstatter til stallens sterkeste områder og aldersprofil.',
    sdA2: 'Vil du ha en full skriftlig rapport? AI-dybdeanalyser kommer snart.',
    sdAalt: 'Sportsdirektørens løpende analyse for FM27 med vurdering per lagdel, kontraktsvarsler, manglende erstattere og forslag fra shortlist',
    zoomSD1: 'Forstørr: Sportsdirektør – stallråd',
    sdBh: 'Smarte råd for kjøp og erstattere',
    sdB1: 'Når en spiller er merket for salg eller nærmer seg kontraktsutløp, rangerer sportsdirektøren de beste erstatterne fra shortlisten din med en tydelig treffscore, klare til å velges med ett klikk.',
    sdB2: 'Bruk automatisk vurdering eller vekt dine egne prioriteringer, inkludert assistenttrenerens vurdering av nåværende ferdigheter og potensial, aldersspenn, pris og lønn, utløpende kontrakt, homegrown-status, form, skaderisiko og foretrukket fot.',
    sdBalt: 'Sportsdirektørens rangerte forslag til erstattere basert på egne rekrutteringsprioriteringer',
    zoomSD2: 'Forstørr: Sportsdirektør – kjøp og erstattere',

    r6h: 'Overgangsoversikt',
    r6p0: 'Rekrutteringshuben samler sportsdirektørens oversikt, kontrakter og lønn, stallutvikling og overgangsvinduer på ett sted.',
    r6p1: 'Få oversikt over gjennomførte og planlagte overganger, overgangsvindu for overgangsvindu.',
    r6p2: 'Budsjettet hentes direkte fra savet ditt, så hver plan sjekkes mot klubbens faktiske økonomi.',
    r6alt: 'FM27-overgangsoversikt over gjennomførte og planlagte overganger med budsjett fra savet ditt',
    zoom6: 'Forstørr: Overgangsoversikt',
    recSquadPlanH: 'Stallbygging, kjøp og salg',
    recSquadPlanP: 'Planlegg hele stallen samtidig: hvem du skal beholde, låne ut, selge eller kjøpe for hver posisjon, med planlagte erstattere hentet rett fra shortlisten din og DOFs merke på de han har flagget.',
    recSquadPlanP2: 'Filtrer shortlisten på ekte FM27-posisjonskjennskap (Natural, Accomplished og nedover), sorter med ubegrenset flernivå-prioritering og se markedsverdi rett ved siden av stjernene. Velg etterfølgere fra shortlisten eller akademiet og legg en langsiktig plan sesong for sesong.',
    zoomRecSquadPlan: 'Forstørr: Stallbygging, kjøp og salg',
    recSquadPlanAlt: 'GafferBoard stallplanlegging: kjøp og salg per posisjon, med planlagte erstattere og salgsverdier',
    recSuccessionH: 'Posisjonsdekning og arvtakere',
    recSuccessionP: 'Se dybden på hver posisjon med ett blikk, hvem som er klar til å ta steget opp fra akademiet, og hvilke kontrakts- og arvtakerrisikoer som kommer de neste sesongene.',
    zoomRecSuccession: 'Forstørr: Posisjonsdekning og arvtakere',
    recSuccessionAlt: 'GafferBoard posisjonsdekning og arvtakere: dybde per posisjon, ungdomsspilleres klarhet og kontraktsrisiko per sesong',

    r3h: 'Analyser klubben din',
    r3p1: 'Se hvor stallen er sterk, og hvor problemer kan være på vei.',
    r3p2: 'Gå gjennom stallkvalitet, potensial, aldersprofil, kontraktsituasjon, homegrown-status (HGN/HGC-registreringsregler) og posisjonsstyrke før du tar viktige beslutninger.',
    r3alt: 'FM27-stallanalyse med aldersfordeling, styrke per lagdel og kontraktsutløp',
    zoom3: 'Forstørr: Analyser klubben din',

    r7h: 'Manager- og klubbprofil',
    r7p1: 'Følg din egen utvikling som manager over tid. GafferBoard lagrer et utgangspunkt for trener- og mentalferdighetene dine fra FM27-savet, slik at du kan se hvordan du utvikler deg sesong for sesong.',
    r7p2: 'Få oversikt over klubbøkonomi og sentralt støtteapparat på ett sted, bytt mellom aktive managere i saver med flere managere, og angi egen managerfilosofi og egenskaper for å tilpasse sportsdirektøren til spillestilen din.',
    r7alt: 'Manager- og klubbprofil med trenerferdigheter, utviklingssporing, klubbøkonomi, støtteapparat og managerfilosofi',
    zoom7: 'Forstørr: Manager- og klubbprofil',

    clubRespH: 'Ansvarsfordeling, satt opp for deg',
    clubRespP: 'Lei av å konfigurere klubb- og stabsansvar selv? GafferBoard foreslår et optimalt ansvarsoppsett – klikk deg gjennom det, lagre, og glem det.',
    zoomResp: 'Forstørr: Ansvarsoppsett',
    clubRespAlt: 'GafferBoard anbefalt stab per ansvarsområde: lagvalg, rekruttering, trenerkurs og kontraktsfornyelser',
    clubCoachH: 'Coach Calculator',
    clubCoachP: 'Usikker på hvilken trener du bør ansette? Coach Calculator vurderer kandidatene for deg. Den har også en lærende funksjon – jo mer informasjon du gir den, jo bedre blir forslagene over tid.',
    zoomCoach: 'Forstørr: Coach Calculator',
    clubCoachAlt: 'GafferBoard Coach Calculator: kategoripoeng per trener og anbefalt tildeling av trenerstab',
    shotphLabel: 'Skjermbilde kommer',

    dlH2: 'Klar til å bygge fremtidens stall?',
    dlP: 'Last ned GafferBoard i dag.',
    proof2: 'Ingen registrering. Ingen reklame. Ingen abonnement.',
    dlLatest: 'Last ned siste versjon (v2.0)',

    faqH2: 'Spørsmål',
    faqCat1: 'Kom i gang og kompatibilitet',
    qCompat: 'Hvilke FM-versjoner og plattformer støttes?',
    aCompat: 'GafferBoard er laget for Football Manager 27 (FM27) på Windows-PC. Appen leser .fm-saver og .fmf-shortlister direkte. Tidligere FM-versjoner støttes ikke.',
    qLangUpd: 'Hvilke språk støttes, og hvordan fungerer oppdateringer?',
    aLangUpd: 'GafferBoard støtter 9 språk: engelsk, norsk, tysk, fransk, spansk, polsk, italiensk, portugisisk og tyrkisk. Fra v1.1 har appen innebygd auto-oppdatering som sjekker GitHub Releases anonymt og lar deg oppdatere med ett klikk og automatisk SHA-256-verifisering.',
    q2: 'Endrer det savet mitt?',
    a2: 'Nei. GafferBoard leser bare savet ditt uten å endre filen. Egne notater, dybdekart og overgangsplaner lagres separat som lokale .json-filer på din egen datamaskin.',
    qImport: 'Hvordan importerer jeg stall og shortlister?',
    aImport: 'Åpne «Load Data» i innstillingene og velg mappen for FM27-saver og shortlister. Du trenger ingen manuell HTML-eksport eller regneark.',
    qMulti: 'Støtter appen saver med flere managere?',
    aMulti: 'Ja. Hvis savet ditt har flere aktive managere, kan du bytte mellom dem direkte i visningen for manager- og klubbprofil.',
    qSafe: 'Hvorfor viser Windows SmartScreen en advarsel?',
    aSafe: 'Fordi GafferBoard er en gratis, uoffisiell hobbyapp uten et betalt Microsoft-sertifikat, kan Windows Defender SmartScreen vise advarselen «Ukjent utgiver» første gang du starter appen. Klikk «Mer informasjon» og deretter «Kjør likevel». Hver utgivelse publiseres på GitHub med en SHA-256-sjekksum slik at du kan verifisere filen.',
    vtLink: 'Se VirusTotal-skann',

    faqCat2: 'Funksjoner og stallplanlegging',
    q3: 'Kan jeg bruke det bare til å planlegge stalldybde?',
    a3: 'Ja. Lagoppstillingssiden fungerer alene på tvers av opptil tre taktikker. Overgangs-, sportsdirektør- og analysesidene er der når du vil bruke dem.',
    qYouth: 'Inkluderer den U21, U18 og utlånte spillere?',
    aYouth: 'Ja. GafferBoard dekker A-lag, U21, U18 og utlånte spillere over tre sesonger, slik at du enkelt kan følge talenter og løfte opp akademispillere.',
    qBudget: 'Hvordan fungerer overgangsbudsjett og HGN/HGC-regler?',
    aBudget: 'Klubbøkonomi og overgangsbudsjett leses direkte fra FM27-savet ditt, mens kontraktsvarsler og homegrown-regler (HGN/HGC) oppdateres etter hvert som du planlegger hvert vindu.',
    qTacTrain: 'Hjelper GafferBoard med taktikk, trening og kampforberedelse, ikke bare overganger?',
    aTacTrain: 'Ja. Taktikk og kampforberedelse dekker AstMan-profil, skaderisiko, posisjoner mot ligaen, lagstatistikk og formkurve over tid, ukentlig rapport og motstanderscouting. Trening foreslår en ukentlig plan, optimalisert mentoring og treneroppsett basert på datadrevet forskning, pluss en Coach Calculator med lærende funksjon. Pre-Match Game Plan og AI-rapporter kommer snart.',
    qComing: 'Hva er fortsatt «kommer snart»?',
    aComing: 'Pre-Match Game Plan – konkrete taktiske og lagvalgsforslag mot neste motstander – AI-rapporter og «All-Knowing»-modusen kommer snart. Alt annet under Taktikk, Trening, ukentlig rapport og Pre-Match motstanderinfo er tilgjengelig nå.',

    faqCat3: 'AI og sportsdirektør',
    q4: 'Må jeg bruke AI-funksjonene?',
    a4: 'Nei. Den innebygde sportsdirektøren og rangeringen av erstattere fungerer lokalt uten AI. En skriftlig Deep AI-rapport kommer snart.',
    qAiDiff: 'Hva er forskjellen på Live Sporting Director og Deep AI?',
    aAiDiff: 'Live Sporting Director kjører automatisk i appen og varsler om utløpende kontrakter, manglende erstattere, styrke per lagdel og rangerte shortlist-forslag. Deep AI bruker en språkmodell (Gemini, OpenAI, Claude eller lokal Ollama) til å skrive en full stallrapport. Den kommer snart og er ikke tilgjengelig i denne versjonen.',

    faqCat4: 'Pris, personvern og om appen',
    q1: 'Er GafferBoard gratis?',
    a1: 'Ja. Det er helt gratis, uten registrering, reklame eller abonnement.',
    q5: 'Hvilke data samler appen inn?',
    a5: 'Ingenting forlater PC-en din med mindre du selv velger å dele det. GafferBoard kjører 100 % lokalt uten sporing, reklame eller konto. Appen gjør en anonym versjonssjekk mot GitHub Releases (uten person- eller savedata), sender ingenting til noen AI-tjeneste i denne versjonen, og sender anonym bruksstatistikk bare hvis du uttrykkelig sier ja (av som standard, kan slås av når som helst, inneholder aldri savefiler, klubb- eller spillernavn eller persondata).',
    q6: 'Er det offisielt?',
    a6: 'Nei. GafferBoard er et uoffisielt fanverktøy og har ingen tilknytning til Sports Interactive eller SEGA.',

    supH2: 'Support og tilbakemeldinger',
    supBugP: 'Funnet en feil, et problem med et save eller har du et forslag? Meld det direkte på GitHub Issues.',
    supBugBtn: 'Meld feil / gi tilbakemelding',
    supP1: 'GafferBoard er laget av en Football Manager-entusiast på fritiden, og er helt gratis å bruke.',
    supP2: 'Hvis det hjelper deg med savene dine, kan du vurdere å støtte videre utvikling. Det forventes aldri, men settes alltid pris på.',
    supKofi: 'Støtt på Ko-fi',
    supPaypal: 'Doner med PayPal',

    prH2: 'Personvern og informasjonskapsler',
    prP1: 'Dette nettstedet bruker Google Analytics til å telle besøk og se hvilke sider som leses. Det kjører bare hvis du godtar. Hvis du avslår, settes ingen analyse-cookies og ingen data sendes til Google.',
    prP2: 'Hvis du godtar, setter Google Analytics informasjonskapsler og samler anonym statistikk, som viste sider, enhetstype, nettleser, land og hvordan du fant nettstedet. IP-adresser anonymiseres. Jeg bruker ikke dataene til reklame, og jeg selger dem ikke.',
    prP3: 'Valget ditt lagres i nettleseren din. Du kan endre det når som helst med «Innstillinger for informasjonskapsler» under. Google er databehandler for analysen. Ko-fi og PayPal er egne tjenester med egne personvernerklæringer.',

    copy: '© 2026 GafferBoard · Laget av JRMP',
    disclaimer: 'Uoffisielt fanverktøy. Ikke tilknyttet, støttet av eller knyttet til Sports Interactive eller SEGA.',
    fmsaveCreditPrefix: 'Skrivebeskyttet lesing av FM27-saver drives av',
    fmsaveCreditSuffix: '(MIT-lisens) av Randal S. Olson.',
    footCookies: 'Innstillinger for informasjonskapsler',

    cbText: 'Denne nettsiden bruker informasjonskapsler til anonym besøksstatistikk (Google Analytics). Godtar du det?',
    cbMore: 'Les mer',
    cbAccept: 'Godta',
    cbDecline: 'Avslå',
    close: 'Lukk',
    toastNoLink: 'Nedlastingslenken er ikke lagt inn ennå.'
  };
  var EN_TOAST = 'The download link has not been added yet.';
  var NO_TITLE = 'GafferBoard – Gratis FM27 stall- og overgangsplanlegger (Football Manager 27)';
  var NO_DESC = 'Gratis FM27-stallplanlegger for Football Manager 27. Leser savet ditt direkte for stalldybde, overgangsbudsjett og råd fra sportsdirektøren.';

  // ---------- Storage helpers (safe if storage is blocked) ----------
  function getItem(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } }
  function setItem(key, value) { try { window.localStorage.setItem(key, value); } catch (e) { /* ignore */ } }

  // ---------- Language ----------
  var metaDesc = document.querySelector('meta[name="description"]');
  var EN_TITLE = document.title;
  var EN_DESC = metaDesc ? metaDesc.getAttribute('content') : '';
  var currentLang = 'en';

  // Remember the English text from the page so we can switch back to it.
  document.querySelectorAll('[data-i18n]').forEach(function (el) { el.dataset.en = el.innerHTML; });
  document.querySelectorAll('[data-i18n-alt]').forEach(function (el) { el.dataset.enAlt = el.getAttribute('alt'); });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.dataset.enAria = el.getAttribute('aria-label'); });

  function detectLang() {
    var saved = getItem('gb-lang');
    if (saved === 'en' || saved === 'no') return saved;
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase();
      if (code === 'no' || code.indexOf('no-') === 0 || code.indexOf('nb') === 0 || code.indexOf('nn') === 0) return 'no';
      if (code.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }

  function setLang(lang, remember) {
    currentLang = lang;
    var isNo = lang === 'no';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.innerHTML = isNo && NO[key] ? NO[key] : el.dataset.en;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      el.setAttribute('alt', isNo && NO[key] ? NO[key] : el.dataset.enAlt);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', isNo && NO[key] ? NO[key] : el.dataset.enAria);
    });
    document.documentElement.lang = isNo ? 'nb' : 'en';
    document.title = isNo ? NO_TITLE : EN_TITLE;
    if (metaDesc) metaDesc.setAttribute('content', isNo ? NO_DESC : EN_DESC);
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    if (remember) setItem('gb-lang', lang);
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });
  setLang(detectLang(), false);

  // ---------- Download buttons ----------
  var hasRealUrl = /^https?:\/\//i.test(DOWNLOAD_URL);

  function toast(message) {
    var old = document.querySelector('.toast');
    if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 4000);
  }

  document.querySelectorAll('[data-download]').forEach(function (link) {
    if (hasRealUrl) {
      link.href = DOWNLOAD_URL;
      link.rel = 'noopener noreferrer';
    } else {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        toast(currentLang === 'no' ? NO.toastNoLink : EN_TOAST);
      });
    }
  });

  if (/^https?:\/\//i.test(VIRUSTOTAL_URL)) {
    document.querySelectorAll('[data-virustotal]').forEach(function (link) {
      link.href = VIRUSTOTAL_URL;
    });
    document.querySelectorAll('[data-virustotal-wrap]').forEach(function (wrap) {
      wrap.hidden = false;
    });
  }

  if (/^https?:\/\//i.test(ISSUES_URL)) {
    document.querySelectorAll('[data-issues]').forEach(function (link) {
      link.href = ISSUES_URL;
    });
  }

  // ---------- Mobile menu ----------
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('mainNav');

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (event) { if (event.target.tagName === 'A') setMenu(false); });
  window.addEventListener('keydown', function (event) { if (event.key === 'Escape') setMenu(false); });


  // ---------- Menu highlight follows the scroll position ----------
  // Top of the page = Features. Bottom of the page = Support.
  var spyIds = ['features', 'how', 'download', 'faq'];
  var navLinks = nav.querySelectorAll('a[href^="#"]');
  var forcedId = null;

  function setActive(id) {
    navLinks.forEach(function (a) {
      var on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }

  function updateSpy() {
    if (forcedId) { setActive(forcedId); return; }
    var current = 'features';
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
      current = 'support';
    } else {
      var line = window.innerHeight * 0.35;
      spyIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      });
    }
    setActive(current);
  }

  // A click on a menu link keeps that link highlighted until the visitor scrolls by hand.
  navLinks.forEach(function (a) {
    a.addEventListener('click', function () { forcedId = a.getAttribute('href').slice(1); setActive(forcedId); });
  });
  ['wheel', 'touchmove', 'keydown'].forEach(function (type) {
    window.addEventListener(type, function () { forcedId = null; }, { passive: true });
  });
  window.addEventListener('scroll', updateSpy, { passive: true });
  window.addEventListener('resize', updateSpy);
  updateSpy();

  // ---------- Feature tabs (#how) ----------
  var tabButtons = document.querySelectorAll('.tabbar [role="tab"]');
  var tabPanels = document.querySelectorAll('.tabpanel');

  function setTab(name) {
    tabButtons.forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tab') === name ? 'true' : 'false'); });
    tabPanels.forEach(function (p) { p.classList.toggle('active', p.getAttribute('data-tabpanel') === name); });
  }
  tabButtons.forEach(function (b) {
    b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); });
  });
  if (tabButtons.length && tabPanels.length) setTab(tabButtons[0].getAttribute('data-tab'));

  // ---------- Screenshot lightbox ----------
  var box = document.getElementById('lightbox');
  var boxImg = document.getElementById('lightboxImg');
  var boxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.zoom').forEach(function (button) {
    button.addEventListener('click', function () {
      var img = button.querySelector('img');
      boxImg.src = img.currentSrc || img.src;
      boxImg.alt = img.alt;
      if (typeof box.showModal === 'function') box.showModal();
    });
  });
  boxClose.addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (event) {
    if (event.target === box || event.target === boxImg) box.close();
  });

  // ---------- Cookie consent and Google Analytics ----------
  var banner = document.getElementById('consent');
  var gaLoaded = false;

  function loadAnalytics() {
    if (gaLoaded || !/^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID)) return;
    gaLoaded = true;
    window['ga-disable-' + GA_MEASUREMENT_ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(s);
  }

  function removeAnalyticsCookies() {
    window['ga-disable-' + GA_MEASUREMENT_ID] = true;
    var host = location.hostname;
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') === 0) {
        document.cookie = name + '=; Max-Age=0; path=/';
        document.cookie = name + '=; Max-Age=0; path=/; domain=' + host;
        document.cookie = name + '=; Max-Age=0; path=/; domain=.' + host;
      }
    });
  }

  function showBanner(show) { banner.hidden = !show; }

  document.getElementById('consentAccept').addEventListener('click', function () {
    setItem('gb-consent', 'granted');
    showBanner(false);
    loadAnalytics();
  });
  document.getElementById('consentDecline').addEventListener('click', function () {
    setItem('gb-consent', 'denied');
    showBanner(false);
    removeAnalyticsCookies();
  });
  document.getElementById('cookieSettings').addEventListener('click', function () { showBanner(true); });

  var choice = getItem('gb-consent');
  if (choice === 'granted') {
    loadAnalytics();
  } else if (choice === 'denied') {
    window['ga-disable-' + GA_MEASUREMENT_ID] = true;
  } else {
    showBanner(true);
  }
})();
