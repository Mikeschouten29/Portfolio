import type { LearningOutcome, LuId, LuProgress, PortfolioData, Prompt, Research, ResearchVisual, Sprint, SprintStatus, UserStory } from '../types'

function lu(scores: [number, number, number, number, number], notes: Partial<Record<LuId, string>> = {}) {
  const ids: LuId[] = ['LU1', 'LU2', 'LU3', 'LU4', 'LU5']
  return Object.fromEntries(
    ids.map((id, i) => [id, { score: scores[i], note: notes[id] ?? '' }]),
  ) as Record<LuId, LuProgress>
}

function plannedSprint(number: number, title: string, period: string, goal: string, status: SprintStatus = 'Gepland'): Sprint {
  return {
    id: `sprint-${number}`,
    number,
    title,
    period,
    status,
    goal,
    userStories: [
      {
        id: `s${number}-us1`,
        type: 'US',
        story: 'Als student wil ik … zodat …',
        criteria: ['Nog in te vullen'],
        qualityCriteria: [],
        learned: '',
        evidence: [],
        done: false,
      },
    ],
    feedback: '',
    selfEvaluation: '',
    learningOutcomes: lu([0, 0, 0, 0, 0]),
    reflection: '',
    nextSteps: '',
    showGrow: '',
    takeaways: { learned: '', feedback: '', next: '' },
    evidence: [],
  }
}

/** Planning sprint 1, overgenomen uit de planning-tabel (user story, onderzoeksstory en leerstory). */
export const sprint1Planning: UserStory[] = [
  {
    id: 's1-plan-us1',
    type: 'US',
    story:
      'Als student van de minor Future-proof met AI! wil ik met behulp van Google AI Studio, GitHub en Vercel een professionele portfolio-website bouwen, zodat ik mijn projecten en vaardigheden op een professionele manier kan presenteren.',
    criteria: [
      'De portfolio-website heeft een professionele en overzichtelijke uitstraling.',
      'De website bevat relevante informatie over mijzelf, mijn vaardigheden en de sprints.',
      'De website is volledig werkend en online beschikbaar via Vercel.',
    ],
    qualityCriteria: [
      'De website is responsive en werkt op verschillende apparaten.',
      'De website heeft een rustige, professionele en consistente huisstijl.',
      'De website is via een unieke Vercel-URL live en openbaar toegankelijk op het internet.',
    ],
    learned: '',
    evidence: [],
    done: false,
  },
  {
    id: 's1-plan-rs1',
    type: 'RS',
    story:
      'Als toekomstig sportmarketeer wil ik onderzoeken hoe AI effectief wordt ingezet bij marketing, sponsoring en fan-engagement, zodat ik onderbouwd de meerwaarde van AI-tools kan aantonen en kan bepalen welke AI-skills ik tijdens de minor moet leren.',
    criteria: [
      'In kaart gebracht hoe AI impact maakt op de transformatie van traditionele marketingtaken naar AI-gestuurde processen.',
      'Analyse van 2 praktijkcasussen uit de sportsector op AI-gebruik.',
    ],
    qualityCriteria: [
      'Het is helder welk gevoel of inzicht dit jou geeft over je eigen toekomstige rol als sportmarketeer.',
      'Er is minimaal 1 voorbeeld gebruikt van een bekende sportorganisatie.',
      'Inzichten over impact en privacy zijn onderbouwd met vakliteratuur of professionele richtlijnen.',
    ],
    learned: '',
    evidence: [],
    done: false,
  },
  {
    id: 's1-plan-ls1',
    type: 'LS',
    story:
      'Als student in deze minor wil ik leren werken met verschillende AI-sites en de basis van effectief prompten onder de knie krijgen, zodat ik AI slim kan inzetten tijdens de uitvoering van mijn sprints.',
    criteria: [
      'Minimaal 3 verschillende AI-tools (bijv. ChatGPT voor tekst, Midjourney/Canva voor beeld, Claude voor structuur) uitgeprobeerd voor sprint-taken.',
      'De vaste basisformule van een goede prompt aantoonbaar begrijpen en toepassen.',
    ],
    qualityCriteria: [
      'Bevat 2 zelfgeteste voorbeeld-prompts waarin de basisformule zichtbaar is toegepast.',
      'In eigen woorden en kort opgeschreven wat wel en niet goed werkte tijdens het testen van de prompts.',
    ],
    learned: '',
    evidence: [],
    done: false,
  },
]

/** Planning sprint 2, overgenomen uit de planning-tabel (user stories en leerstories). */
export const sprint2Planning: UserStory[] = [
  {
    id: 's2-plan-us1',
    type: 'US',
    story:
      'Als toekomstig sportmarketeer wil ik de navigatie en de visuele stijl van mijn portfolio-website aanpassen, zodat de site effectief werkt en een professionele, merkwaardige indruk achterlaat.',
    criteria: [
      "De hoofdnavigatie bevat duidelijke knoppen naar alle hoofdpagina's (zoals Sprints, Portfolio/Bewijsstukken, Over Mij).",
      'De bezoeker kan vanuit het menu rechtstreeks doorklikken naar specifieke sprints of bewijsstukken.',
    ],
    qualityCriteria: [
      'De website gebruikt een rustige, sportieve en consistente huisstijl qua kleuren en lettertypes.',
      'Een bezoeker kan met maximaal 2 kliks bij de gewenste sprint of een specifiek bewijsstuk komen.',
      'De navigatie is responsive en werkt goed op zowel een laptop als een mobiele telefoon.',
    ],
    learned: '',
    evidence: [],
    done: false,
  },
  {
    id: 's2-plan-ls1',
    type: 'LS',
    story:
      'Als student van deze minor wil ik onderzoeken/leren hoe ik mijn website kan verbinden met Supabase, zodat ik zelfstandig gegevens kan opslaan, ophalen en beheren vanuit mijn website.',
    criteria: [
      'De website is succesvol verbonden met mijn Supabase-project.',
      'Ik kan vanuit mijn website gegevens naar Supabase versturen en deze gegevens weer ophalen.',
      'De koppeling verstoort geen van de al bestaande functionaliteiten van de website.',
    ],
    qualityCriteria: [
      'Ik heb gecontroleerd of gegevens daadwerkelijk correct worden opgeslagen en opgehaald.',
      'Ik kan met behulp van Claude problemen tijdens het verbinden onderzoeken en oplossen, waarbij ik zelf controleer en begrijp welke oplossing wordt toegepast.',
    ],
    learned: '',
    evidence: [],
    done: false,
  },
  {
    id: 's2-plan-ls2',
    type: 'LS',
    story:
      'Als student van deze minor wil ik zelfstandig leren werken met Claude, zodat ik AI bewust kan inzetten voor het ontwikkelen, aanpassen en verbeteren van mijn portfolio, zonder volledig afhankelijk te zijn van AI voor het maken en beheren van mijn website.',
    criteria: [
      'De portfolio-code is met behulp van Claude zelfstandig aangepast en verbeterd voor specifieke style, tekst en functionaliteiten die niet direct in Google AI Studio mogelijk zijn.',
      'Ik kan Claude gerichte prompts geven, om zo tokens te besparen.',
      'In het logboek zijn concrete voorbeelden vastgelegd van gebruikte prompts, het resultaat en mijn eigen reflectie daarop.',
    ],
    qualityCriteria: [
      'De gebruikte prompts zijn helder, specifiek en efficiënt geformuleerd.',
      'In het logboek beschrijf ik in mijn eigen woorden hoe ik Claude heb ingezet, welke prompts ik heb gebruikt en wat het resultaat daarvan was.',
    ],
    learned: '',
    evidence: [],
    done: false,
  },
]

/** De leeruitkomsten van de minor Future-proof met AI!, zoals in het beoordelingsformulier. */
export const minorLearningOutcomes: LearningOutcome[] = [
  { id: 'LU1', title: 'AI-impact op beroepsrol', description: 'AI-impact op beroepsrol analyseren.', required: 2 },
  { id: 'LU2', title: 'Praktijkgerichte AI-oplossingen', description: 'Praktijkgerichte AI-oplossingen ontwerpen, realiseren en valideren.', required: 4 },
  { id: 'LU3', title: 'Verantwoord AI-gebruik', description: 'Verantwoord AI-gebruik toetsen aan ethiek en regelgeving.', required: 2 },
  { id: 'LU4', title: 'AI-tools & technieken', description: 'AI-tools en technieken toepassen.', required: 4 },
  { id: 'LU5', title: 'Regie over eigen leerproces', description: 'Regie voeren over je eigen leerproces.', required: 6 },
]

/** Vierde story van sprint 2 (Young Ones-webapp). */
export const youngOnesStory: UserStory = {
  id: 's2-plan-us2',
  type: 'US',
  story:
    'Als freelance werkende student via Young Ones wil ik een eigen webapplicatie ontwikkelen, zodat ik mijn inkomsten, facturen en btw-gegevens overzichtelijk kan bijhouden en eenvoudig kan gebruiken voor mijn belastingaangifte.',
  criteria: [
    'De website beschikt over een invoerscherm/dashboard waarin ik gewerkte klussen kan invoeren en inzien.',
    'De ingevoerde gegevens worden correct opgeslagen en berekend.',
    'De tool levert een helder en overzichtelijk samenvattingsscherm op dat direct bruikbaar is voor het invullen van de btw-aangifte of inkomstenbelasting.',
  ],
  qualityCriteria: [
    'De rekensommen en btw-percentages worden foutloos berekend op basis van de ingevoerde data.',
    'De applicatie is overzichtelijk, gebruiksvriendelijk en veilig voor eigen gebruik.',
  ],
  learned: '',
  evidence: [{ id: 's2-us2-l1', label: 'Young Ones-webapp (Vercel)', url: 'https://youngones-belasting.vercel.app' }],
  done: false,
}

/** "Wat ik heb geleerd" per story, kort en concreet (sprint 1 en 2). */
export const storyLearned: Record<string, string> = {
  // Sprint 1
  's1-plan-us1':
    'Ik heb mijn eerste portfolio-website gebouwd met Google AI Studio en via GitHub en Vercel online gezet. Zo weet ik nu hoe code van GitHub automatisch live komt op een eigen Vercel-link.',
  's1-plan-rs1':
    'Uit casussen als Liverpool FC en EDO bleek dat AI in sportmarketing vooral uitvoerende taken overneemt. Menselijk inzicht, merkidentiteit en de privacy van fan-data blijven mijn taak als sportmarketeer.',
  's1-plan-ls1':
    'Ik heb Perplexity (bronnenonderzoek), Claude en Google AI Studio naast elkaar gebruikt en geleerd welke tool waar goed in is. Met de vaste opbouw Rol + Context + Taak + Output krijg ik veel bruikbaardere antwoorden.',
  // Sprint 2
  's2-plan-us1':
    'Ik heb mijn portfolio een vaste huisstijl gegeven met licht/donker-modus en een duidelijk menu, zodat elke sprint binnen 2 kliks te vinden is. Na elke aanpassing test ik de site op laptop én telefoon.',
  's2-plan-ls1':
    'Ik heb mijn portfolio gekoppeld aan Supabase: tabel en beveiliging aangemaakt met SQL, een inlogaccount ingesteld en de sleutel via Vercel toegevoegd. Belangrijkste les: alleen de publieke sleutel hoort in een website, en ik heb zelf getest dat alleen ik kan opslaan.',
  's2-plan-ls2':
    'Ik heb geleerd dat Claude beter helpt als ik korte, gerichte vragen stel met een schermafbeelding erbij. Zo heb ik mijn portfolio stap voor stap aangepast en live gezet, en goede prompts sla ik op in mijn Prompt Library.',
  's2-plan-us2':
    'Ik heb een eigen webapp gebouwd voor mijn Young Ones-klussen. Daarvoor moest ik eerst zelf uitzoeken hoe de btw-aangifte per kwartaal en de inkomstenbelasting werken voor freelancers. Les: houd een app simpel met een vast stappenplan, en controleer de berekeningen altijd zelf.',
}

for (const story of [...sprint1Planning, ...sprint2Planning, youngOnesStory]) {
  story.learned = storyLearned[story.id] ?? story.learned
}

/** Feedback, zelfevaluatie en reflectie van sprint 2, overgenomen uit het sprintformulier. */
export const sprint2Content = {
  title: 'Portfolio vernieuwen, Supabase & Claude',
  goal: 'Mijn portfolio verbeteren en koppelen aan Supabase, zelfstandig leren werken met Claude en een eigen webapp bouwen voor mijn Young Ones-administratie.',
  feedback: [
    '17-09-2026 · Thijs Schriel',
    'Alles is heel goed en precies zoals het hoort. Probeer als je je website gaat aanpassen in Google AI Studio een prompt te maken met chat, zodat je een duidelijke prompt gebruikt. Misschien de acceptatie gebruiken over VS Code en misschien iets zeggen over wat je in VS wilt doen wat je niet in Google AI Studio kan.',
    '→ Mijn actie: ik heb het acceptatiecriterium van de VS Code-story verduidelijkt met concrete acties, met behulp van Claude. Ook gebruik ik voortaan vaste, gestructureerde prompts en sla ik deze op in mijn Prompt Library.',
    '',
    '24-09-2026 · Martijn van Kogelenberg',
    'Claude gebruiken, inspreken voor het maken van een prompt; dat scheelt typen en helpt je bij het maken van een goede prompt. Laat een AI-tool je vragen stellen, zodat je niks kunt vergeten.',
    '→ Mijn actie: ik heb een abonnement afgesloten bij Claude, en ik heb de AI-tool gebruikt die me heeft geholpen bij het formuleren van mijn stories.',
  ].join('\n'),
  selfEvaluation: [
    'LU1 · AI-impact op de beroepspraktijk: - (niet in deze sprint)',
    'LU2 · Praktijkgerichte AI-oplossing: V. Ik heb een werkende website gebouwd om mijn Young Ones-inkomsten en btw te berekenen, en daarnaast de structuur van mijn portfolio vernieuwd. Bewijs: Vercel/GitHub-repository en de werkende website.',
    'LU3 · Ethiek & verantwoord AI-gebruik: - (niet in deze sprint)',
    'LU4 · AI-tools & technieken: V. Ik heb Claude gebruikt om gerichte prompts te schrijven, mijn portfolio te vernieuwen en een eigen nieuwe website te bouwen, en ik heb mijn website succesvol gekoppeld aan Supabase. Bewijs: websites, gebruikte prompts in de Prompt Library en het Supabase-dashboard.',
    'LU5 · Zelfstandig & zelfsturend werken: V. Ik ontwikkel mezelf door AI-gegenereerde oplossingen kritisch te bekijken en feedback van klasgenoten actief om te zetten in verbeteracties. Bewijs: de verwerkte feedback van Thijs en Martijn in mijn sprintplanning.',
  ].join('\n\n'),
  reflection: [
    [
      'Website & huisstijl',
      'Geleerd: hoe ik de navigatie en uitstraling van mijn portfolio kan verbeteren met een vaste huisstijl, een licht/donker-modus en een duidelijk menu, zodat een bezoeker snel bij een sprint of bewijsstuk komt.',
      'Behoud ik: na elke aanpassing mijn website testen op laptop én telefoon, zodat alles overal goed werkt.',
      'Doe ik anders: beter opletten bij elke stap voordat ik doorklik. Ik had mijn project per ongeluk drie keer in Vercel geïmporteerd.',
    ].join('\n'),
    [
      'Werken met Claude',
      'Geleerd: ik krijg betere hulp als ik korte, gerichte vragen stel en een schermafbeelding meestuur van waar ik vastloop.',
      'Behoud ik: goede prompts direct opslaan in mijn Prompt Library, zoals de prompt voor de Supabase-koppeling.',
      'Doe ik anders: mijn logboek en bewijs (schermafbeeldingen) direct tijdens het werken bijhouden in plaats van achteraf.',
    ].join('\n'),
    [
      'Supabase',
      'Geleerd: hoe ik mijn portfolio koppel aan een database, zodat iedereen mijn nieuwste versie ziet en alleen ik na het inloggen iets kan aanpassen. Ook weet ik nu dat je alleen de publieke sleutel in een website mag gebruiken en nooit de geheime.',
      'Behoud ik: zelf controleren of iets echt werkt, bijvoorbeeld in de Table Editor van Supabase of door mijn site in een privévenster te openen.',
      'Doe ik anders: eerst zelf begrijpen wat een stap doet voordat ik doorga naar de volgende stap.',
    ].join('\n'),
  ].join('\n\n'),
  nextSteps: [
    '• Beter opletten bij elke stap voordat ik doorklik (ik had mijn project per ongeluk drie keer in Vercel geïmporteerd).',
    '• Eerst zelf begrijpen wat een stap doet voordat ik doorga naar de volgende stap.',
    '• Mijn logboek en bewijs (schermafbeeldingen) direct tijdens het werken bijhouden in plaats van achteraf.',
  ].join('\n'),
  showGrow:
    'Mijn portfolio is nu een echte webapplicatie: live via Vercel, gekoppeld aan een eigen database in Supabase en volledig zelf te beheren.',
  /** 100 = behaald (V), 0 = niet in deze sprint. */
  learningOutcomes: lu([0, 100, 0, 100, 100], {
    LU2: 'V · Young Ones-webapp en vernieuwd portfolio',
    LU4: 'V · Claude, Supabase, Vercel en GitHub ingezet',
    LU5: 'V · feedback van Thijs en Martijn verwerkt',
  }),
  takeaways: {
    learned: [
      '• Mijn portfolio is gekoppeld aan Supabase: iedereen kan lezen, alleen ik kan aanpassen.',
      '• Via GitHub en Vercel staat elke wijziging binnen een minuut live.',
      '• Korte vraag + schermafbeelding = betere hulp van Claude.',
    ].join('\n'),
    feedback: [
      'Thijs: duidelijkere prompts en criteria → acceptatiecriterium verduidelijkt, vaste prompt-opbouw.',
      'Martijn: laat AI je vragen stellen → AI gebruikt bij het formuleren van mijn stories.',
    ].join('\n'),
    next: [
      '• Elke stap eerst begrijpen voordat ik doorklik.',
      '• Bewijs en logboek direct tijdens het werken bijhouden.',
      '• Young Ones-app ook koppelen aan een online database.',
    ].join('\n'),
  },
}

/** Sprint 1, overgenomen uit het sprintformulier. */
export const sprint1Content = {
  title: 'Portfolio, AI-onderzoek & prompten',
  goal: 'Een eerste portfolio-website bouwen en online zetten, onderzoeken hoe AI de sportmarketing verandert en de basis van effectief prompten leren.',
  feedback: [
    '10-09-2026 · Thijs Schriel',
    'Mooi uitgewerkte stories en goed te behalen ook. Bij de kwaliteitscriteria van de user story, punt 3, klinkt het meer als een actie die je moet nemen dan als een kwaliteitscriterium. Misschien de criteria proberen helderder te formuleren als een zichtbaar resultaat, bijvoorbeeld bij acceptatiecriterium 2 van de research story. Voor de rest een goede planning!',
    '→ Mijn actie: ik heb bij de user story kwaliteitscriterium 3 aangepast van een actie naar een zichtbaar resultaat.',
  ].join('\n'),
  selfEvaluation: [
    'LU1 · AI-impact op de beroepspraktijk: V. Mijn onderzoek toont aan hoe AI het werk van de sportmarketeer transformeert, met de casus van Liverpool FC.',
    'LU2 · Praktijkgerichte AI-oplossing: - (niet in deze sprint)',
    'LU3 · Ethiek & verantwoord AI-gebruik: - (niet in deze sprint)',
    'LU4 · AI-tools & technieken: V. Ik beheers de basisformule van prompt engineering (Rol + Context + Taak + Output) en werk actief met tools zoals ChatGPT, Claude, Perplexity en Google AI Studio.',
    'LU5 · Zelfstandig & zelfsturend werken: V. Ik heb mijn sprint zelfstandig gepland en uitgevoerd, de feedback van Thijs verwerkt in mijn stories en een complete reflectie geschreven.',
  ].join('\n\n'),
  reflection: [
    [
      'AI-tools',
      'Geleerd: hoe ik met diverse tools (Perplexity, Claude en Google AI Studio) efficiënt onderzoek kan doen en een portfolio-website kan opbouwen via GitHub en Vercel.',
      'Behoud ik: het combineren van verschillende AI-tools op basis van hun kracht (bijv. Perplexity voor bronnenonderzoek).',
      'Doe ik anders: prompts direct opslaan in een persoonlijke Prompt Library in plaats van ze telkens opnieuw uit te vinden.',
    ].join('\n'),
    [
      'Impact op sportmarketing',
      'Geleerd: AI neemt vooral uitvoerende taken over.',
      'Behoud ik: het kritisch analyseren van casussen (zoals Liverpool FC en EDO) en de ethische en privacy-aspecten van fan-data altijd als randvoorwaarde meenemen.',
      'Doe ik anders: niet alleen focussen op de technische mogelijkheden van AI, maar de uitkomsten ook toetsen aan menselijk inzicht en merkidentiteit.',
    ].join('\n'),
    [
      'Prompt engineering',
      'Geleerd: een gestructureerde prompt (Rol + Context + Taak + Output) is belangrijk om bruikbare antwoorden en correcte website-code te krijgen.',
      'Behoud ik: de vaste prompt-opbouw actief blijven toepassen bij elke nieuwe opdracht in de minor.',
      'Doe ik anders: losse links of vage vragen in prompts vermijden.',
    ].join('\n'),
  ].join('\n\n'),
  nextSteps: [
    '• Prompts direct opslaan in een persoonlijke Prompt Library.',
    '• AI-uitkomsten ook toetsen aan menselijk inzicht en merkidentiteit.',
    '• Losse links of vage vragen in prompts vermijden.',
  ].join('\n'),
  showGrow:
    'AI neemt in de sportmarketing vooral uitvoerende taken over. Met de juiste tools en een goede prompt-opbouw zet ik AI slim in, maar menselijk inzicht en merkidentiteit blijven het verschil maken.',
  learningOutcomes: lu([100, 0, 0, 100, 100], {
    LU1: 'V · onderzoek met de casus Liverpool FC',
    LU4: 'V · prompt-basisformule en vier AI-tools',
    LU5: 'V · zelfstandig gepland, feedback verwerkt',
  }),
  takeaways: {
    learned: [
      '• AI neemt in de sportmarketing vooral uitvoerende taken over; menselijk inzicht blijft het verschil maken.',
      '• Met Rol + Context + Taak + Output krijg ik bruikbare antwoorden en goede code.',
      '• Elke AI-tool heeft een eigen kracht: Perplexity voor bronnen, Claude voor structuur.',
    ].join('\n'),
    feedback: 'Thijs: formuleer criteria als zichtbaar resultaat → kwaliteitscriterium 3 van mijn user story herschreven.',
    next: [
      '• Prompts direct opslaan in mijn Prompt Library.',
      '• Geen vage vragen of losse links meer in prompts.',
      '• AI-uitkomsten toetsen aan menselijk inzicht en merkidentiteit.',
    ].join('\n'),
  },
}

/** Bewijslink van de AI-hardloopcoach TargetCoach. */
export const targetCoachLink = { id: 's3-ls1-l1', label: 'TargetCoach – AI-hardloopcoach', url: 'https://claude.ai/artifact/Le83Bhi3CEXvhKmArKWL1z' }

/** n8n-workflow van de AI-nieuwsbrief; werkt alleen op de eigen laptop zolang n8n draait. */
export const n8nWorkflowLink = { id: 's3-us1-l1', label: 'n8n-workflow AI-nieuwsbrief (opent alleen op mijn laptop als n8n draait)', url: 'http://localhost:5678/workflow/AbC123xyz' }

/** Planning sprint 3, overgenomen uit het sprintformulier. */
export const sprint3Planning: UserStory[] = [
  {
    id: 's3-plan-ls1',
    type: 'LS',
    story:
      'Als student van deze minor wil ik leren hoe ik met Claude een AI-hardloopcoach bouw, gebaseerd op betrouwbare bronnen, zodat ik AI verantwoord kan inzetten om beginnende hardlopers te begeleiden met een persoonlijk en veilig trainingsplan.',
    criteria: [
      'De app TargetCoach staat online en werkt: een sporter kan met de coach chatten, een doel kiezen en een trainingsplan per week ontvangen.',
      'De coach stelt eerst een korte gezondheidscheck (PAR-Q+) en past het plan daarna aan op basis van de trainingen die de sporter invult in het logboek.',
      'De app baseert zijn adviezen op een eigen kennisbank met minimaal 10 relevante en betrouwbare bronnen.',
    ],
    qualityCriteria: [
      'De coach schrijft in eenvoudig Nederlands, met korte berichten en maximaal één vraag per bericht.',
      "Ik heb de coach getest met vaste testscenario's en heb de fouten die ik vond verbeterd in de instructies van de coach.",
      'De coach is eerlijk over wat hij niet weet: bij vragen over voeding, schoenen of blessures zegt hij dat zijn bronnen daar niet over gaan.',
    ],
    learned:
      'Ik heb met Claude een AI-hardloopcoach gebouwd die eerst een gezondheidscheck (PAR-Q+) doet en adviseert op basis van een eigen kennisbank met betrouwbare bronnen. Les: een AI-coach is pas verantwoord als hij binnen zijn bronnen blijft en eerlijk zegt wat hij niet weet.',
    evidence: [targetCoachLink],
    done: true,
  },
  {
    id: 's3-plan-us1',
    type: 'US',
    story:
      'Als student van deze minor wil ik met n8n een geautomatiseerde workflow bouwen die wekelijks AI-nieuws ophaalt, laat samenvatten door AI en naar mijn mail stuurt, zodat ik zonder extra tijd op de hoogte blijf van nieuwe AI-ontwikkelingen, modellen en tools.',
    criteria: [
      'De workflow haalt artikelen op uit minimaal 3 actuele nieuwsbronnen en filtert deze op de afgelopen 7 dagen.',
      'Gemini maakt van de artikelen een Nederlandstalige nieuwsbrief met een vaste indeling (nieuws, nieuwe modellen en tools, tips, weetje en sporthoekje).',
      'De nieuwsbrief komt elke dinsdag om 10:00 automatisch binnen in mijn Gmail.',
    ],
    qualityCriteria: [
      'De workflow draait volledig gratis, zelf gehost op mijn laptop met gratis versies van de gebruikte diensten.',
      'De nieuwsbrief bevat alleen informatie uit de opgehaalde artikelen, met bij elk bericht een link naar de bron.',
      'De workflow probeert het automatisch opnieuw bij een foutmelding van de AI, en ik kan elke stap van de workflow in eigen woorden uitleggen.',
    ],
    learned:
      'Ik heb in n8n een workflow gebouwd die elke week AI-nieuws ophaalt, filtert op de afgelopen 7 dagen, door Gemini laat samenvatten en naar mijn Gmail stuurt. Les: mijn filter stond eerst op een vaste datum in plaats van een expressie, waardoor er geen artikelen overbleven. Elke stap direct testen voorkomt zulke fouten.',
    evidence: [n8nWorkflowLink],
    done: true,
  },
  {
    id: 's3-plan-ls2',
    type: 'LS',
    story:
      'Als student van deze minor wil ik de basis van automatiseren met AI leren door eerst een workflow uit de les te bouwen in Make, en die kennis daarna toe te passen in n8n voor een eigen workflow, zodat ik niet alleen een voorbeeld kan volgen, maar zelf een automatisering kan bedenken en bouwen.',
    criteria: [
      'In Make heb ik de leadbeoordelingsworkflow uit de les gebouwd, waarmee ik de basis heb geleerd.',
      'In n8n heb ik zelfstandig een eigen workflow bedacht en gebouwd: een wekelijkse AI-nieuwsbrief die nieuws ophaalt, filtert, door AI laat samenvatten en automatisch naar mijn Gmail stuurt.',
    ],
    qualityCriteria: [
      'Beide workflows werken aantoonbaar, van de workflow en het resultaat (de beoordeelde leads en de ontvangen nieuwsbrief).',
      'Ik kan van mijn workflow in n8n in eigen woorden uitleggen wat elke stap doet.',
    ],
    learned:
      'In Make leerde ik met de leadbeoordelingsworkflow uit de les hoe een workflow werkt: trigger, data ophalen en filteren, een AI-stap en een actie. Die basis heb ik daarna zelf toegepast in n8n. Ook leerde ik dat n8n op mijn laptop alleen draait zolang het venster van de Opdrachtprompt openstaat.',
    evidence: [],
    done: true,
  },
]

/** Sprint 3, overgenomen uit het sprintformulier. */
export const sprint3Content = {
  title: 'TargetCoach & automatiseren met AI',
  goal: 'Met Claude een AI-hardloopcoach (TargetCoach) bouwen op basis van betrouwbare bronnen, en leren automatiseren met Make en n8n, met een eigen wekelijkse AI-nieuwsbrief.',
  feedback: '',
  selfEvaluation: [
    'LU1 · AI-impact op de beroepspraktijk: - (niet in deze sprint)',
    'LU2 · Praktijkgerichte AI-oplossing: V. Ik heb TargetCoach gebouwd, een AI-hardloopcoach die beginnende hardlopers een persoonlijk en veilig trainingsplan geeft. Daarnaast heb ik met n8n een workflow gebouwd die mij wekelijks gratis een AI-nieuwsbrief mailt. Bewijs: de TargetCoach-app, de n8n-workflow en de ontvangen nieuwsbrief.',
    'LU3 · Ethiek & verantwoord AI-gebruik: - (niet in deze sprint)',
    'LU4 · AI-tools & technieken: V. Ik heb Claude gebruikt voor TargetCoach, en Make en n8n om workflows met AI te automatiseren. Ik ken de beperkingen, zoals een overbelaste AI-server, en heb daar oplossingen voor ingebouwd. Bewijs: de workflows in Make en n8n en de opgeloste foutmeldingen.',
    'LU5 · Zelfstandig & zelfsturend werken: V. Ik heb de basis van automatiseren geleerd in Make en die kennis zelfstandig toegepast in een eigen workflow in n8n. Problemen heb ik zelf onderzocht en opgelost, met AI als hulp. Bewijs: mijn sprintplanning en beide workflows.',
  ].join('\n\n'),
  reflection: [
    [
      'Workflows bouwen',
      'Geleerd: hoe een workflow in elkaar zit: een trigger, stappen die data ophalen en filteren, een AI-stap en een actie aan het eind. De basis leerde ik in Make, en die kon ik daarna zelf toepassen in n8n voor mijn eigen AI-nieuwsbrief.',
      'Behoud ik: na elk nieuw blokje direct testen met "Execute step", zodat ik meteen zie of die stap werkt.',
      'Doe ik anders: alles stap voor stap doen, want bij kleine instellingen stond mijn filter eerst op een vaste datum in plaats van een expressie, waardoor er geen artikelen overbleven.',
    ].join('\n'),
    [
      'n8n op mijn eigen laptop',
      'Geleerd: hoe ik n8n gratis op mijn eigen laptop draai via de Opdrachtprompt, en dat het programma alleen werkt zolang dat venster openstaat.',
      'Behoud ik: bewust kiezen voor gratis oplossingen en vooraf nadenken over de voor- en nadelen, zoals dat mijn laptop aan moet staan.',
      'Doe ik anders: niet zomaar vensters sluiten voordat ik weet wat ze doen. Ik had het venster van n8n gesloten, waardoor alles stopte.',
    ].join('\n'),
  ].join('\n\n'),
  nextSteps: [
    '• Alles stap voor stap doen en kleine instellingen (zoals een vaste datum of een expressie) controleren.',
    '• Niet zomaar vensters sluiten voordat ik weet wat ze doen.',
  ].join('\n'),
  showGrow:
    'Ik bouw nu niet alleen websites, maar ook AI-toepassingen die zelfstandig werken: een hardloopcoach die veilig adviseert op basis van betrouwbare bronnen, en een workflow die mij elke week automatisch het AI-nieuws mailt.',
  learningOutcomes: lu([0, 100, 0, 100, 100], {
    LU2: 'V · TargetCoach-app en n8n-nieuwsbrief',
    LU4: 'V · Claude, Make en n8n met AI ingezet',
    LU5: 'V · zelfstandig van Make naar eigen n8n-workflow',
  }),
  takeaways: {
    learned: [
      '• Een workflow = trigger → data ophalen en filteren → AI-stap → actie.',
      '• n8n draait gratis op mijn laptop, maar alleen zolang het venster openstaat.',
      '• Een AI-coach moet binnen betrouwbare bronnen blijven en eerlijk zijn over wat hij niet weet.',
    ].join('\n'),
    feedback: '',
    next: [
      '• Na elk nieuw blokje direct testen met "Execute step".',
      '• Instellingen stap voor stap controleren (expressie i.p.v. vaste datum).',
      '• Geen vensters sluiten voordat ik weet wat ze doen.',
    ].join('\n'),
  },
}

/** Bewijs van de research story van sprint 4: Onderzoek 2 in het portfolio. */
export const aiEthicsLink = { id: 's4-rs1-l1', label: 'Onderzoek 2: Verantwoord AI-gebruik in de sport', url: 'https://portfolio-mikeschouten.vercel.app/#/onderzoek/2' }

/** Bewijs van de AI-kloon: de openbare chat en de beheeromgeving. */
export const kloonLinks = [
  { id: 's4-us1-l1', label: 'AI-kloon: chat met mij (voor bezoekers)', url: 'https://kloon-mike-schouten.vercel.app/k/mike-schouten' },
  { id: 's4-us1-l2', label: 'AI-kloon: beheer (alleen voor mij, met inloggen)', url: 'https://kloon-mike-schouten.vercel.app' },
]

/** Bewijs van de AI-playlisttool. */
export const playlistLink = { id: 's4-us2-l1', label: 'AI-playlisttool (Spotify)', url: 'https://claude.ai/artifact/HZLR641vCPk8n4D7MVyoNa' }

/** Planning sprint 4, overgenomen uit het sprintformulier. */
export const sprint4Planning: UserStory[] = [
  {
    id: 's4-plan-rs1',
    type: 'RS',
    story:
      'Als toekomstig sportprofessional wil ik weten welke ethische en juridische risico’s AI met zich meebrengt in verschillende werkvelden van de sport, zodat ik kan beoordelen wanneer AI-gebruik verantwoord is volgens de AI-verordening en de AVG.',
    criteria: [
      'Er is een verslag en een presentatie opgeleverd voor in het portfolio waarin de casus is getoetst aan de AI-verordening en de AVG.',
      'Er zijn vier aanbevelingen voor verantwoord AI-gebruik in de sport.',
    ],
    qualityCriteria: [
      'Het onderzoek is onderbouwd met betrouwbare bronnen.',
      'Ik geef een onderbouwd eigen standpunt.',
      'Er is gebruikgemaakt van meerdere bronnen en/of verschillende LLM’s.',
    ],
    learned:
      'Ik heb geleerd hoe ik een AI-toepassing toets aan de AI-verordening en de AVG, met de gezichtsherkenning van Brøndby IF als voorbeeld. Zo weet ik nu dat hoe riskanter de AI is, hoe strenger de regels zijn.',
    evidence: [aiEthicsLink],
    done: true,
  },
  {
    id: 's4-plan-us1',
    type: 'US',
    story:
      'Als sportkunde student die een afstudeerstage zoekt bij een sportbedrijf, wil ik een AI-kloon van mezelf bouwen die vragen beantwoordt op basis van mijn eigen documenten, zodat ik laat zien dat ik AI praktisch kan toepassen.',
    criteria: [
      'De kloon beantwoordt vragen over mijn opleiding, ervaring en ambities op basis van mijn geüploade documenten.',
      'Bezoekers kunnen zonder account via een openbare link met de kloon chatten.',
      'Alleen ik kan documenten toevoegen, inzien en verwijderen en de persoonlijkheid van de kloon aanpassen.',
    ],
    qualityCriteria: [
      'De kloon staat online, en ik kan in mijn portfolio uitleggen hoe hij werkt en wat de beperkingen zijn.',
      'Ik heb de kloon gebouwd volgens vaste bouwregels (AGENTS.md), zodat de AI mijn documenten slim doorzoekt en mijn gegevens en sleutels veilig blijven.',
      'In het portfolio staat duidelijk uitgelegd hoe het systeem werkt en wat de technische beperkingen zijn.',
    ],
    learned:
      'Ik heb geleerd hoe ik een AI-kloon bouw die mijn eigen documenten doorzoekt, en dat vaste bouwregels in AGENTS.md ervoor zorgen dat de AI steeds dezelfde stappen volgt.',
    evidence: structuredClone(kloonLinks),
    done: true,
  },
  {
    id: 's4-plan-us2',
    type: 'US',
    story:
      'Als student van deze minor wil ik een AI-playlisttool bouwen waarmee ik via een online formulier een Spotify-playlist kan aanvragen, en het vervolgens kan koppelen aan mijn Spotify-account.',
    criteria: [
      'Ik kan via een formulier op mijn laptop of telefoon een playlist aanvragen. De AI zoekt hitlijsten op en zet een voorstel met titel, artiest en reden terug in het formulier.',
      'Ik kan nummers beluisteren en uitzetten, en pas na mijn akkoord wordt de playlist in mijn eigen Spotify-account aangemaakt.',
      'De koppeling met Spotify werkt via een veilige login.',
    ],
    qualityCriteria: [
      'De tool werkt met de actuele regels van de Spotify-API (2026).',
      'Ik heb de tool gebouwd volgens vaste werkafspraken, zodat de AI steeds dezelfde stappen volgt en niets zonder mijn akkoord aanmaakt.',
    ],
    learned:
      'Ik heb geleerd hoe ik een tool koppel aan de Spotify-API met een veilige login, en dat de AI pas iets mag aanmaken na mijn akkoord.',
    evidence: [{ ...playlistLink }],
    done: true,
  },
]

/** Sprint 4, overgenomen uit het sprintformulier. */
export const sprint4Content = {
  title: 'AI-ethiek, AI-kloon & playlisttool',
  goal: 'Onderzoeken wanneer AI in de sport verantwoord is volgens de AI-verordening en de AVG, en twee eigen AI-toepassingen bouwen: een AI-kloon van mezelf en een AI-playlisttool die met Spotify koppelt.',
  feedback: '',
  selfEvaluation: [
    'LU1 · AI-impact op de beroepspraktijk: - (niet in deze sprint)',
    'LU2 · Praktijkgerichte AI-oplossing: V. Ik heb een AI-kloon van mezelf gebouwd die vragen beantwoordt op basis van mijn eigen documenten, en een AI-playlisttool die een Spotify-playlist maakt na mijn akkoord. Bewijs: de werkende tools.',
    'LU3 · Ethiek & verantwoord AI-gebruik: V. Ik heb de casus over Brøndby IF getoetst aan de AI-verordening en de AVG, en aanbevelingen gegeven over privacy, bias en transparantie. Bewijs: het verslag en de presentatie in mijn portfolio.',
    'LU4 · AI-tools & technieken: V. Ik heb Claude, vaste bouwregels (AGENTS.md) en een Spotify-API-koppeling gebruikt. Bewijs: de werkende tools en AGENTS.md.',
    'LU5 · Zelfstandig & zelfsturend werken: V. Ik heb bewust gekozen wat ik aan AI overliet en wat ik zelf deed: AI hielp met bouwen en schrijven, maar ik controleerde zelf de bronnen en mijn eigen standpunt. Bewijs: mijn sprintplanning en mijn onderzoek.',
  ].join('\n\n'),
  reflection: [
    [
      'AI toetsen aan de wet',
      'Geleerd: hoe ik een AI-toepassing toets aan de AI-verordening en de AVG, met de gezichtsherkenning van Brøndby IF als voorbeeld. Zo weet ik nu dat hoe riskanter de AI is, hoe strenger de regels zijn.',
      'Behoud ik: AI-uitkomsten altijd controleren met de originele bronnen.',
      'Doe ik anders: eerder nadenken over hoe ik mijn onderzoek presenteer. Mijn verslag had eerst te veel tekst, waardoor ik het achteraf korter en visueler moest maken.',
    ].join('\n'),
    [
      'Mijn AI-kloon',
      'Geleerd: hoe ik een AI-kloon bouw die mijn eigen documenten doorzoekt, en dat vaste bouwregels in AGENTS.md ervoor zorgen dat de AI steeds dezelfde stappen volgt.',
      'Behoud ik: veilig omgaan met privacygevoelige gegevens.',
      'Doe ik anders: mijn kloon eerder laten testen door anderen, zodat ik weet of de antwoorden kloppen.',
    ].join('\n'),
    [
      'De AI-playlisttool',
      'Geleerd: hoe ik een tool koppel aan de Spotify-API met een veilige login, en dat de AI pas iets mag aanmaken na mijn akkoord.',
      'Behoud ik: bij AI-tools zelf de laatste beslissing houden, zoals het akkoord voordat de playlist wordt aangemaakt.',
      'Doe ik anders: eerst de actuele regels van een API lezen voordat ik begin met bouwen.',
    ].join('\n'),
  ].join('\n\n'),
  nextSteps: [
    '• Eerder nadenken over hoe ik mijn werk presenteer: minder tekst, meer beeld.',
    '• Mijn tools eerder laten testen door anderen.',
    '• Eerst de actuele regels van een API lezen voordat ik begin met bouwen.',
  ].join('\n'),
  showGrow:
    'Ik bouw niet alleen AI-toepassingen, maar kan ook beoordelen of ze verantwoord zijn: ik heb een echte AI-toepassing in de sport getoetst aan de wet, en zelf een AI-kloon en een playlisttool gebouwd waarin de mens de laatste beslissing houdt.',
  learningOutcomes: lu([0, 100, 100, 100, 100], {
    LU2: 'V · AI-kloon en AI-playlisttool',
    LU3: 'V · Brøndby IF getoetst aan AI-verordening en AVG',
    LU4: 'V · Claude, AGENTS.md en Spotify-API',
    LU5: 'V · bewust gekozen wat ik aan AI overliet',
  }),
  takeaways: {
    learned: [
      '• Hoe riskanter de AI, hoe strenger de regels (AI-verordening en AVG).',
      '• Vaste bouwregels (AGENTS.md) laten de AI steeds dezelfde stappen volgen.',
      '• Bij AI-tools houd ik zelf de laatste beslissing.',
    ].join('\n'),
    feedback: '',
    next: [
      '• Minder tekst, meer beeld bij het presenteren.',
      '• Tools eerder laten testen door anderen.',
      '• Eerst de actuele API-regels lezen.',
    ].join('\n'),
  },
}

/** Bewijs van de recepten-app (sprint 5). */
export const receptenLink = { id: 's5-us1-l1', label: 'Recepten-app (Vercel)', url: 'https://recepten-liv.vercel.app' }

/** Bewijs van de interactieve website over de AI-specialist (sprint 5). */
export const aiSpecialistLink = { id: 's5-ls1-l1', label: 'Interactieve website: AI-specialist bij een sportmarketingbureau', url: 'https://claude.ai/artifact/N6TTGBca9oAV8V59izHSZ6' }

/** Bewijs van de poster over mijn voortgang halverwege de minor (sprint 5). */
export const posterLink = { id: 's5-ls2-l1', label: 'Poster: halverwege de minor', url: 'https://portfolio-mikeschouten.vercel.app/bewijs/poster-halverwege-minor.png' }

/** Dezelfde poster als pdf (A3), om te printen. */
export const posterPdfLink = { id: 's5-ls2-l2', label: 'Poster als pdf (A3, om te printen)', url: 'https://portfolio-mikeschouten.vercel.app/bewijs/poster-halverwege-minor.pdf' }

/** Planning sprint 5, overgenomen uit het sprintformulier. */
export const sprint5Planning: UserStory[] = [
  {
    id: 's5-plan-us1',
    type: 'US',
    story:
      'Als student van deze minor, wil ik een foto, screenshot of gekopieerde tekst van een recept kunnen uploaden/plakken, zodat de app automatisch de receptgegevens voor mij invult en ik tijd bespaar.',
    criteria: [
      'De gebruiker kan een afbeelding, foto/screenshot uploaden of tekst plakken.',
      'De AI haalt automatisch de titel, bereidingstijd, ingrediënten en bereidingsstappen eruit en vult deze in.',
      'De gebruiker krijgt een overzicht te zien om de ingevulde gegevens te controleren en eventueel aan te passen voordat het recept wordt opgeslagen.',
    ],
    qualityCriteria: [
      'De importfunctie is succesvol getest met een vaste testset van 10 verschillende bronnen (kookboekfoto’s, TikTok-teksten, screenshots).',
      'Nieuwe wijzigingen worden eerst lokaal getest voordat ze online gaan.',
    ],
    learned: 'Ik heb geleerd hoe ik een AI-app bouw die foto’s, screenshots en teksten omzet naar receptgegevens.',
    evidence: [receptenLink],
    done: true,
  },
  {
    id: 's5-plan-ls1',
    type: 'LS',
    story:
      'Als student van deze minor, wil ik onderzoeken hoe AI het werk van een AI-specialist bij een sportmarketingbureau verandert, zodat ik inzicht heb in de impact van AI op mijn toekomstige werkveld en dit visueel kan presenteren.',
    criteria: [
      'De website bevat de beroepsrol, de takenkaart, de experimenten, wat het werkveld zegt, het toekomstige werkveld en een conclusie.',
      'De bezoeker kan door de onderdelen navigeren, taken openklikken en tussen de experimenten wisselen.',
      'De website is online te bekijken via een deelbare link en staat in mijn portfolio.',
    ],
    qualityCriteria: [
      'De website werkt goed op zowel laptop als telefoon.',
      'Alle gebruikte bronnen zijn op de website vermeld en de links werken.',
      'De inzichten over het werkveld zijn onderbouwd met meerdere kwalitatieve bronnen of ervaringen uit de praktijk.',
    ],
    learned:
      'Ik heb geleerd hoe AI de takenkaart van een AI-specialist bij een sportmarketingbureau verandert en hoe ik dit visueel presenteer op een interactieve website.',
    evidence: [aiSpecialistLink],
    done: true,
  },
  {
    id: 's5-plan-ls2',
    type: 'LS',
    story:
      'Als student van de minor Future Proof met AI, wil ik een poster maken en presenteren over mijn voortgang, zodat ik kan reflecteren op mijn leerproces van 0 programmeerkennis naar eigen tools bouwen en mijn resultaten kan delen met anderen.',
    criteria: [
      'De poster behandelt de drie vragen: Wat heb ik het meest geleerd?, Waar ben ik het meest trots op? en Hoe ben ik anders gaan kijken en werken?',
      'De poster is gemaakt en de posterpresentatie is ook uitgevoerd.',
    ],
    qualityCriteria: [
      'De poster heeft een overzichtelijke indeling met heldere koppen, iconen en een duidelijke visualisatie van de groeilijn.',
      'Bij elk project staat kort en technisch onderbouwd welke technologie is ingezet.',
    ],
    learned:
      'Ik heb een poster gemaakt en gepresenteerd over mijn voortgang: van nul programmeerkennis naar tools die ik echt gebruik. Ik heb geleerd dat ik een idee stap voor stap kan omzetten in iets dat écht werkt, en ik vraag me nu niet meer af “welke app bestaat hiervoor?” maar “kan ik dit zelf bouwen?”.',
    evidence: [posterLink, posterPdfLink],
    done: true,
  },
  {
    id: 's5-plan-rs1',
    type: 'RS',
    story:
      'Als student van deze minor, wil ik leren hoe ik een AI-toepassing toets aan de AI-verordening, AVG, bias en veiligheid, zodat ik deze kennis kan toepassen op mijn app TargetCoach.',
    criteria: [
      'Een stoplicht-beoordeling (groen/oranje/rood) opgesteld voor de AI-verordening en AVG.',
      'Test uitgevoerd met 4 verschillende lopers en 4 risicovolle scenario’s.',
      'Het resultaat staat als Onderzoek 3 op mijn portfolio.',
    ],
    qualityCriteria: [
      'Het portfolio-item is goed leesbaar op laptop en telefoon.',
      'Alle conclusies en toetsingen zijn onderbouwd met betrouwbare bronnen.',
    ],
    learned:
      'Ik heb geleerd hoe ik mijn eigen hardloopapp TargetCoach toets aan de AI-verordening, AVG en bias met een stoplicht-beoordeling en risicovolle testscenario’s.',
    evidence: [{ id: 's5-rs1-l1', label: 'Onderzoek 3: TargetCoach getoetst aan ethiek en regelgeving', url: 'https://portfolio-mikeschouten.vercel.app/#/onderzoek/3' }],
    done: true,
  },
]

/** Sprint 5, overgenomen uit het sprintformulier. */
export const sprint5Content = {
  title: 'Recepten-app, AI-specialist & TargetCoach toetsen',
  goal: 'Een recepten-app bouwen die recepten uit foto’s en tekst invult, onderzoeken hoe AI het werk van een AI-specialist bij een sportmarketingbureau verandert, mijn voortgang presenteren op een poster en TargetCoach toetsen aan de AI-verordening, AVG, bias en veiligheid.',
  feedback: '',
  selfEvaluation: [
    'LU1 · AI-impact op de beroepspraktijk: V. Ik heb onderzocht hoe AI de rol en takenkaart van een AI-specialist bij een sportmarketingbureau verandert en wat dit betekent voor het toekomstige werkveld. Bewijs: de interactieve website https://claude.ai/artifact/N6TTGBca9oAV8V59izHSZ6',
    'LU2 · Praktijkgerichte AI-oplossing: V. Ik heb een recepten-app gebouwd waarmee foto’s, screenshots en teksten automatisch worden uitgelezen naar receptgegevens, met validatie van 10 bronnen. Bewijs: de werkende recepten-app en testresultaten. https://recepten-liv.vercel.app',
    'LU3 · Ethiek & verantwoord AI-gebruik: V. Ik heb mijn eigen hardloopapp TargetCoach getoetst aan de Europese AI-verordening, AVG, bias en veiligheid. Bewijs: Onderzoek 3 in mijn portfolio. https://portfolio-mikeschouten.vercel.app/#/onderzoek/3',
    'LU4 · AI-tools & technieken: V. Ik heb AI toegepast om foto’s, screenshots en teksten van recepten automatisch uit te lezen en om te zetten naar receptgegevens, en dit getest met 10 verschillende bronnen. Ik laat de gebruiker de gegevens altijd zelf controleren voordat ze worden opgeslagen. Bewijs: de werkende recepten-app en de testresultaten. https://recepten-liv.vercel.app',
    'LU5 · Zelfstandig & zelfsturend werken: V. Ik heb zelfstandig mijn stories opgesteld en uitgevoerd, en mijn groeiproces van nul programmeerkennis naar eigen werkende tools gepresenteerd.',
  ].join('\n\n'),
  reflection: [
    [
      'TargetCoach toetsen',
      'Geleerd: hoe ik mijn eigen hardloopapp TargetCoach toets aan de AI-verordening, AVG en bias met een stoplicht-beoordeling en risicovolle testscenario’s.',
      'Behoud ik: mijn eigen AI-oplossingen altijd testen met verschillende gebruikers en risicovolle scenario’s om knelpunten op tijd te zien.',
      'Doe ik anders: naast mijn onderzoek kijken naar transparantie en het uitvoeren met verschillende onderzoeken.',
    ].join('\n'),
    [
      'AI-specialist onderzoeken',
      'Geleerd: hoe AI de takenkaart van een AI-specialist bij een sportmarketingbureau verandert en hoe ik dit visueel presenteer op een interactieve website.',
      'Behoud ik: complexe onderzoeksresultaten direct visueel en interactief maken in plaats van alleen lappen tekst.',
      'Doe ik anders: voortaan niet meer lappen tekst gebruiken om mijn onderzoek te laten zien, maar een interactieve website of vergelijkbare oplossing.',
    ].join('\n'),
    [
      'Recepten-app',
      'Geleerd: hoe ik een AI-app bouw die foto’s, screenshots en teksten omzet naar receptgegevens.',
      'Behoud ik: bij AI-tools de gebruiker altijd zelf laten controleren en akkoord geven voordat gegevens definitief worden opgeslagen.',
      'Doe ik anders: mijn gebouwde app altijd extra controleren of gegevens op de juiste manier gehanteerd worden.',
    ].join('\n'),
  ].join('\n\n'),
  nextSteps: [
    '• Naast mijn onderzoek kijken naar transparantie.',
    '• Onderzoeksresultaten visueel en interactief presenteren in plaats van met lappen tekst.',
    '• Mijn gebouwde app altijd extra controleren of gegevens op de juiste manier gehanteerd worden.',
  ].join('\n'),
  showGrow:
    'Ik ben gegroeid van nul programmeerkennis naar eigen werkende tools: een recepten-app die recepten uit foto’s invult, een interactieve website over het werk van een AI-specialist, en een toetsing van TargetCoach aan de AI-verordening en AVG.',
  learningOutcomes: lu([100, 100, 100, 100, 100], {
    LU1: 'V · AI-specialist bij een sportmarketingbureau',
    LU2: 'V · recepten-app met validatie van 10 bronnen',
    LU3: 'V · TargetCoach getoetst aan AI-verordening en AVG',
    LU4: 'V · AI leest recepten uit foto’s en tekst, getest met 10 bronnen',
    LU5: 'V · groei van nul programmeerkennis naar eigen tools',
  }),
  takeaways: {
    learned: [
      '• Een AI-app kan foto’s, screenshots en teksten omzetten naar receptgegevens.',
      '• Onderzoek presenteren werkt het best visueel en interactief.',
      '• Mijn eigen app toetsen met een stoplicht-beoordeling en risicovolle scenario’s.',
    ].join('\n'),
    feedback: '',
    next: [
      '• Naast mijn onderzoek kijken naar transparantie.',
      '• Resultaten visueel en interactief presenteren.',
      '• Mijn app extra controleren op de omgang met gegevens.',
    ].join('\n'),
  },
}

/** Bewijs van de online 3D-racegame (sprint 6). */
export const turboKartsLink = { id: 's6-us1-l1', label: 'Turbo Karts: online 3D-racegame', url: 'https://mikeschouten29.github.io/turbo-karts/' }

/** Bewijs van het Sinterklaas-dobbelspel (sprint 6). */
export const sinterklaasLink = { id: 's6-us2-l1', label: 'Sinterklaas-dobbelspel (app)', url: 'https://claude.ai/artifact/BduitakQKuDG2g6oherLYE' }

/** Bewijs van de Second Brain in Obsidian (sprint 6): de graafweergave en een voorbeeldpagina. */
export const secondBrainLinks = [
  { id: 's6-rs1-l1', label: 'Second Brain: graafweergave in Obsidian', url: 'https://portfolio-mikeschouten.vercel.app/bewijs/second-brain-graaf.png' },
  { id: 's6-rs1-l2', label: 'Second Brain: voorbeeldpagina met bronvermelding', url: 'https://portfolio-mikeschouten.vercel.app/bewijs/second-brain-pagina.png' },
]

/** Planning sprint 6, overgenomen uit het sprintformulier. */
export const sprint6Planning: UserStory[] = [
  {
    id: 's6-plan-us1',
    type: 'US',
    story:
      'Als student van deze minor wil ik met AI een eigen 3D-racegame bouwen, die ik online samen met vrienden kan spelen op laptop en telefoon, zodat ik leer hoe ik met AI een complete app ontwerp, test en publiceer.',
    criteria: [
      'Meerdere spelers kunnen online tegelijk racen, elk op een eigen apparaat, via een link of QR-code.',
      'De game staat online via GitHub Pages en is te spelen op laptop en telefoon, met aanraakbesturing op mobiel.',
    ],
    qualityCriteria: [
      'Alle personages, banen en items zijn zelf ontworpen, zonder echte personen of merken.',
      'De game laadt en speelt zonder installatie, direct in de browser via één link.',
      'De besturing werkt met toetsenbord en met aanraakknoppen, en is op mobiel getest op iPhone.',
    ],
    learned: 'Ik heb geleerd hoe ik met AI een 3D-racegame bouw die online met vrienden op verschillende apparaten speelbaar is.',
    evidence: [turboKartsLink],
    done: true,
  },
  {
    id: 's6-plan-us2',
    type: 'US',
    story:
      'Als student van deze minor wil ik met AI een Sinterklaas-dobbelspel-app bouwen, die op een iPad of laptop midden op tafel de regels, opdrachtjes en verrassingen verwerkt in het spel.',
    criteria: [
      'De app toont per dobbelsteenworp (1 t/m 6) een vaste regel.',
      'Elke speler krijgt één opdrachtje met een beloning, en er verschijnen automatisch ongeveer 6 verrassingen per uur.',
    ],
    qualityCriteria: [
      'De app is getest met een testronde van 5 minuten op de iPad, met controle op geluid, volledig scherm en leesbaarheid.',
      'De app werkt via een deelbare link.',
    ],
    learned: 'Ik heb geleerd hoe ik met AI een app bouw die midden op tafel een spel begeleidt met regels, opdrachtjes en verrassingen.',
    evidence: [sinterklaasLink],
    done: true,
  },
  {
    id: 's6-plan-rs1',
    type: 'RS',
    story:
      'Als student van deze minor wil ik met AI een eigen Second Brain bouwen in Obsidian, zodat al mijn informatie op één plek staat, aan elkaar gelinkt is en ik er vragen aan kan stellen.',
    criteria: [
      'Ik heb twee manieren van ordenen vergeleken, bijvoorbeeld een platte lijst tegenover hoofd- en subpagina’s, en mijn keuze onderbouwd.',
      'Ik heb getest of mijn Second Brain correcte antwoorden met bronnen geeft op minstens drie vragen over mezelf.',
    ],
    qualityCriteria: [
      'Ik gebruik betrouwbare bronnen en vermeld ze.',
      'Mijn conclusies volgen uit wat ik heb getest, niet uit aannames.',
      'Mijn bevindingen staan als analyse-pagina in de Second Brain zelf, zodat het onderzoek terug te vinden is.',
    ],
    learned: 'Ik heb geleerd hoe ik een AI-agent met vaste spelregels en skills een Second Brain laat bouwen en bijhouden.',
    evidence: structuredClone(secondBrainLinks),
    done: true,
  },
]

/** Sprint 6, overgenomen uit het sprintformulier. */
export const sprint6Content = {
  title: 'Turbo Karts, Sinterklaas-spel & Second Brain',
  goal: 'Met AI een online 3D-racegame bouwen (Turbo Karts), een Sinterklaas-dobbelspel-app maken voor midden op tafel, en een Second Brain in Obsidian bouwen en onderzoeken.',
  feedback: '',
  selfEvaluation: [
    'LU1 · AI-impact op de beroepspraktijk: - (niet in deze sprint)',
    'LU2 · Praktijkgerichte AI-oplossing: V. Ik heb met AI een eigen 3D-racegame gebouwd die online met meerdere spelers op laptop en telefoon speelbaar is, en een Sinterklaas-dobbelspel-app die ik heb getest in een testronde. Bewijs: https://mikeschouten29.github.io/turbo-karts/ en https://claude.ai/artifact/BduitakQKuDG2g6oherLYE',
    'LU3 · Ethiek & verantwoord AI-gebruik: - (niet in deze sprint)',
    'LU4 · AI-tools & technieken: V. Ik heb zelfgemaakte skills gebruikt om een Second Brain in Obsidian te bouwen, die bronnen verwerkt en vragen met bronnen beantwoordt. Bewijs: Second Brain in mijn portfolio.',
    'LU5 · Zelfstandig & zelfsturend werken: V. Ik heb zelfstandig drie stories opgesteld en uitgevoerd, en mijn aanpak tussentijds bijgestuurd.',
  ].join('\n\n'),
  reflection: [
    [
      'Online 3D-racegame',
      'Geleerd: hoe ik met AI een 3D-racegame bouw die online met vrienden op verschillende apparaten speelbaar is.',
      'Behoud ik: stap voor stap bouwen en tussendoor testen op laptop én telefoon.',
      'Doe ik anders: eerder testen met meerdere spelers tegelijk, zodat ik problemen sneller vind.',
    ].join('\n'),
    [
      'Sinterklaas-dobbelspel',
      'Geleerd: hoe ik met AI een app bouw die midden op tafel een spel begeleidt met regels, opdrachtjes en verrassingen.',
      'Behoud ik: de app testen in een echte testronde op het apparaat waarop hij gebruikt wordt.',
      'Doe ik anders: feedback van spelers vastleggen en die gebruiken om de app te verbeteren.',
    ].join('\n'),
    [
      'Second Brain',
      'Geleerd: hoe ik een AI-agent met vaste spelregels en skills een Second Brain laat bouwen en bijhouden.',
      'Behoud ik: alle informatie met bronvermelding vastleggen, zodat ik altijd kan controleren waar iets vandaan komt.',
      'Doe ik anders: mijn Second Brain volledig naar wens maken en bijhouden.',
    ].join('\n'),
  ].join('\n\n'),
  nextSteps: [
    '• Eerder testen met meerdere spelers tegelijk, zodat ik problemen sneller vind.',
    '• Feedback van spelers vastleggen en gebruiken om mijn app te verbeteren.',
    '• Mijn Second Brain volledig naar wens maken en bijhouden.',
  ].join('\n'),
  showGrow:
    'Ik bouw met AI complete apps van idee tot publicatie: een online 3D-racegame voor meerdere spelers, een Sinterklaas-spel dat midden op tafel een spel begeleidt, en een Second Brain dat mijn informatie met bronnen bewaart.',
  learningOutcomes: lu([0, 100, 0, 100, 100], {
    LU2: 'V · online 3D-racegame en Sinterklaas-dobbelspel',
    LU4: 'V · zelfgemaakte skills voor een Second Brain in Obsidian',
    LU5: 'V · drie stories zelfstandig uitgevoerd en bijgestuurd',
  }),
  takeaways: {
    learned: [
      '• Met AI bouw ik een online 3D-racegame die op laptop en telefoon speelbaar is.',
      '• Een app testen doe je het best in een echte testronde op het apparaat waarop hij gebruikt wordt.',
      '• Een AI-agent met vaste spelregels en skills kan een Second Brain bouwen en bijhouden.',
    ].join('\n'),
    feedback: '',
    next: [
      '• Eerder testen met meerdere spelers tegelijk.',
      '• Feedback van spelers vastleggen en gebruiken.',
      '• Mijn Second Brain volledig naar wens maken.',
    ].join('\n'),
  },
}

/** Bewijs sprint 7: de AI-kloon met het tabblad Brein, Onderzoek 4 en de sollicitatiecoach. */
export const kloonBreinLink = { id: 's7-us1-l1', label: 'AI-kloon met Second Brain (tabblad Brein)', url: 'https://kloon-mike-schouten.vercel.app/k/mike-schouten' }
export const onderzoek4Link = { id: 's7-rs1-l1', label: 'Onderzoek 4: AI-impact op mijn beroepsrol', url: 'https://portfolio-mikeschouten.vercel.app/#/onderzoek/4' }
export const sollicitatieCoachLink = { id: 's7-us2-l1', label: 'Sollicitatiecoach (app)', url: 'https://claude.ai/artifact/FsTAv4jmfcXxD7qK9f9Ndm' }

/** Planning sprint 7, overgenomen uit het sprintformulier. */
export const sprint7Planning: UserStory[] = [
  {
    id: 's7-plan-us1',
    type: 'US',
    story:
      'Als student van deze minor wil ik met AI mijn AI-kloon koppelen aan mijn Second Brain en de kennis laten zien als een kaart (Brein).',
    criteria: [
      'De kloon beantwoordt vragen op basis van mijn Second Brain en toont bij elk antwoord de gebruikte bronnen.',
      'Een nieuwe bron die ik in mijn Second Brain zet, kan mijn kloon na een commando vertellen.',
      'Het tabblad Brein toont mijn Second Brain als kaart, en bij een antwoord lichten de gebruikte pagina’s op.',
    ],
    qualityCriteria: [
      'Er staan geen privégegevens (geboortedatum, adres, telefoonnummer) in de openbare kloon.',
      'Ik heb de kloon getest op laptop en telefoon, met minstens drie vragen over mezelf waarvan de antwoorden kloppen met mijn bronnen.',
    ],
    learned: 'Ik heb geleerd hoe ik mijn AI-kloon koppel aan mijn Second Brain, zodat hij antwoorden met bronnen geeft en mijn kennis als kaart toont.',
    evidence: [kloonBreinLink],
    done: true,
  },
  {
    id: 's7-plan-rs1',
    type: 'RS',
    story:
      'Als student van deze minor wil ik met AI een interactieve portfoliopagina bouwen waarin ik de AI-impact op een zelfgekozen beroepsrol onderzoek (taken, kansen en vaardigheden).',
    criteria: [
      'De pagina bevat de onderdelen over mij, beroepsrol, banen, taken, kansen, onderzoek, vaardigheden en AI-gebruik.',
      'De analyse laat per taak zien hoe sterk AI ingrijpt, waar AI kansen biedt en wat menselijk blijft.',
      'Mijn eigen antwoorden, waarden en scores staan erin.',
    ],
    qualityCriteria: [
      'Mijn conclusies volgen uit mijn vragenlijst en bronnen, niet uit aannames.',
      'De pagina werkt zonder installatie in de browser, op laptop en telefoon, en ik heb dat zelf getest.',
      'Ik gebruik betrouwbare bronnen en vermeld ze met een link.',
    ],
    learned: 'Ik heb geleerd hoe ik met AI een interactieve onderzoekspagina bouw waarin ik op taken, kansen en vaardigheden kan klikken, in plaats van veel tekst te lezen.',
    evidence: [onderzoek4Link],
    done: true,
  },
  {
    id: 's7-plan-us2',
    type: 'US',
    story:
      'Als student van deze minor wil ik met AI een eigen sollicitatiecoach-app bouwen, waarmee ik mijn sollicitaties bijhoud, een motivatiebrief laat schrijven en een sollicitatiegesprek oefen.',
    criteria: [
      'De app heeft een tracker waarin ik sollicitaties kan toevoegen, bewerken en verwijderen.',
      'De app schrijft met AI een motivatiebrief op basis van mijn cv en een vacature.',
      'Mijn sollicitaties en mijn cv blijven bewaard als ik de pagina sluit en weer open, en zijn alleen voor mij zichtbaar.',
    ],
    qualityCriteria: [
      'De app werkt zonder API-key in de browser.',
      'De app is getest met minstens drie echte vacatures. Ik heb gecontroleerd of de brief klinkt als mijn eigen tekst.',
    ],
    learned: 'Ik heb geleerd hoe ik een app bouw waarin AI een motivatiebrief schrijft op basis van mijn cv en een vacature, en waarin ik mijn sollicitaties bijhoud.',
    evidence: [sollicitatieCoachLink],
    done: true,
  },
]

/** Sprint 7, overgenomen uit het sprintformulier. */
export const sprint7Content = {
  title: 'Kloon met Second Brain, Onderzoek 4 & sollicitatiecoach',
  goal: 'Mijn AI-kloon koppelen aan mijn Second Brain, de AI-impact op mijn beroepsrol onderzoeken in een interactieve pagina, en een sollicitatiecoach-app bouwen.',
  feedback: '',
  selfEvaluation: [
    'LU1 · AI-impact op de beroepspraktijk: V. Ik heb onderzocht hoe AI de taken in mijn zelfgekozen beroepsrol verandert, waar AI kansen biedt en welke AI-vaardigheden ik daarom ontwikkel. Bewijs: Onderzoek 4 in mijn portfolio. https://portfolio-mikeschouten.vercel.app/#/onderzoek/4',
    'LU2 · Praktijkgerichte AI-oplossing: V. Ik heb mijn AI-kloon gekoppeld aan mijn Second Brain, zodat hij antwoorden met bronnen geeft en mijn kennis als kaart toont. Ook heb ik een sollicitatiecoach-app gebouwd die een motivatiebrief schrijft en mijn sollicitaties bijhoudt. Bewijs: Kloon en sollicitatiecoach.',
    'LU3 · Ethiek & verantwoord AI-gebruik: - (niet in deze sprint)',
    'LU4 · AI-tools & technieken: - (niet in deze sprint)',
    'LU5 · Zelfstandig & zelfsturend werken: V. Ik heb zelfstandig drie stories opgesteld en uitgevoerd, en mijn aanpak bijgestuurd: mijn onderzoekspagina heb ik korter en interactiever gemaakt. Bewijs: mijn sprintplanning en Onderzoek 4.',
  ].join('\n\n'),
  reflection: [
    [
      'AI-kloon met Second Brain',
      'Geleerd: hoe ik mijn AI-kloon koppel aan mijn Second Brain, zodat hij antwoorden met bronnen geeft en mijn kennis als kaart toont.',
      'Behoud ik: bij elk antwoord de bronnen laten zien en testen of de antwoorden kloppen met mijn eigen bronnen.',
      'Doe ik anders: privégegevens, zoals geboortedatum, adres en telefoonnummer, vooraf uit de openbare kloon houden.',
    ].join('\n'),
    [
      'Interactieve onderzoekspagina',
      'Geleerd: hoe ik met AI een interactieve onderzoekspagina bouw waarin ik op taken, kansen en vaardigheden kan klikken, in plaats van veel tekst te lezen.',
      'Behoud ik: mijn conclusies laten volgen uit mijn vragenlijst en bronnen.',
      'Doe ik anders: eerder kiezen voor een interactieve opzet met weinig tekst, in plaats van eerst veel tekst schrijven en het daarna inkorten.',
    ].join('\n'),
    [
      'Sollicitatiecoach',
      'Geleerd: hoe ik een app bouw waarin AI een motivatiebrief schrijft op basis van mijn cv en een vacature, en waarin ik mijn sollicitaties bijhoud.',
      'Behoud ik: de brief altijd zelf nalezen of hij klinkt als mijn eigen tekst.',
      'Doe ik anders: eerder bedenken waar ik mijn cv en sollicitaties opsla, zodat alleen ik ze kan zien.',
    ].join('\n'),
  ].join('\n\n'),
  nextSteps: [
    '• Privégegevens vooraf uit de openbare kloon houden.',
    '• Eerder kiezen voor een interactieve opzet met weinig tekst, in plaats van eerst veel tekst schrijven en het daarna inkorten.',
    '• Eerder bedenken waar ik mijn cv en sollicitaties opsla, zodat alleen ik ze kan zien.',
  ].join('\n'),
  showGrow:
    'Ik bouw mijn eigen AI-toepassingen verder uit: mijn kloon geeft nu antwoorden met bronnen uit mijn Second Brain, mijn onderzoek staat als interactieve pagina in mijn portfolio en ik heb een sollicitatiecoach gebouwd die een motivatiebrief schrijft.',
  learningOutcomes: lu([100, 100, 0, 0, 100], {
    LU1: 'V · Onderzoek 4: AI-impact op mijn beroepsrol',
    LU2: 'V · AI-kloon met Second Brain en sollicitatiecoach',
    LU5: 'V · drie stories zelfstandig uitgevoerd en bijgestuurd',
  }),
  takeaways: {
    learned: [
      '• Mijn AI-kloon geeft antwoorden met bronnen uit mijn Second Brain en toont die kennis als kaart.',
      '• Een interactieve opzet met weinig tekst werkt beter dan veel tekst.',
      '• Een app kan met AI een motivatiebrief schrijven en mijn sollicitaties bijhouden.',
    ].join('\n'),
    feedback: '',
    next: [
      '• Privégegevens vooraf uit de openbare kloon houden.',
      '• Eerder kiezen voor een interactieve opzet met weinig tekst.',
      '• Eerder bedenken waar ik mijn cv en sollicitaties opsla.',
    ].join('\n'),
  },
}

/** Onderzoekspagina, gebaseerd op de research story van sprint 1. */
export const researchContent: Research = {
  title: 'AI in sportmarketing',
  question:
    'Hoe wordt AI effectief ingezet bij marketing, sponsoring en fan-engagement in de sport, en welke AI-skills heb ik als toekomstig sportmarketeer nodig?',
  subQuestions: [
    'Hoe verandert AI traditionele marketingtaken in AI-gestuurde processen?',
    'Hoe zetten sportorganisaties als Liverpool FC en EDO AI in?',
    'Welke impact en welke privacy-aspecten spelen er bij het gebruik van fan-data?',
  ],
  method: 'Deskresearch met AI-tools (onder andere Perplexity voor bronnenonderzoek) en een analyse van twee praktijkcasussen uit de sportsector: Liverpool FC en EDO.',
  sources: [],
  results: ['AI neemt in de sportmarketing vooral uitvoerende taken over.'],
  insights: [
    'Menselijk inzicht en merkidentiteit blijven het verschil maken: AI ondersteunt de sportmarketeer, maar vervangt die niet.',
    'De privacy van fan-data is een randvoorwaarde bij elke AI-toepassing.',
  ],
}

/** Onderzoek 2: verantwoord AI-gebruik in de sport (LU3), voorlopig als concept. */
export const aiEthicsResearch: Research = {
  title: 'Verantwoord AI-gebruik in de sport',
  status: 'Concept',
  intro:
    'AI wordt in steeds meer werkvelden van de sport gebruikt. In dit onderzoek zoek ik uit wanneer dat verantwoord is, en wat de wet erover zegt.',
  tldr: [
    'AI in de sport loopt van minimaal risico (een trainingsschema) tot verboden (AI die jonge fans manipuleert).',
    'De grootste risico’s: privacy van sporters en fans, bias (oneerlijke uitkomsten) en te weinig uitleg over wat de AI doet.',
    'Casus Brøndby IF: gezichtsherkenning bij het stadion mag in Denemarken onder strenge voorwaarden. Een medewerker controleert elke match, maar dat is geen vaste voorwaarde. In Nederland zou het waarschijnlijk niet mogen.',
    'Mijn advies: de mens beslist, verzamel niet meer dan nodig, vertel dat je AI gebruikt en test of het eerlijk werkt.',
    'Mijn standpunt: ja, onder strenge voorwaarden. Privacy van alle fans weegt voor mij het zwaarst, en een mens moet altijd de beslissing nemen.',
  ],
  question:
    'Welke ethische en juridische risico’s brengt AI met zich mee in verschillende werkvelden van de sport, en hoe kunnen sportprofessionals AI verantwoord inzetten volgens de AI-verordening en de AVG?',
  subQuestions: [
    'Welke AI-toepassingen worden gebruikt in prestatiesport, talentontwikkeling, sportgezondheid, sportmarketing en sportevenementen, en welke ethische vraagstukken spelen daarbij?',
    'In welke risicocategorie van de AI-verordening vallen deze toepassingen, en welke AVG-regels gelden voor de gegevens van sporters, fans en bezoekers?',
    'Voldoet de gezichtsherkenning van Brøndby IF aan de AI-verordening en de AVG, en hoe zou dat in Nederland uitpakken?',
    'Welke aanbevelingen zorgen voor verantwoord AI-gebruik in de sport op het gebied van privacy, bias en transparantie?',
  ],
  method:
    'Literatuuronderzoek in twee delen. Deel 1: de wet (AI-verordening en AVG) en per werkveld een AI-toepassing, onderbouwd met wetenschappelijke bronnen. Deel 2: één echte casus (Brøndby IF), getoetst met een toetsingskader van negen stappen, de originele vergunning en de zeven vereisten voor betrouwbare AI van de Europese Commissie.',
  note: 'Let op: door een wetswijziging (de Digital Omnibus) gelden de strenge regels voor hoog-risico-AI pas vanaf 2 december 2027. De verboden gelden al sinds februari 2025.',
  image: {
    src: 'onderzoek/ai-in-de-sport-risico.svg',
    alt: 'Infographic: vijf werkvelden van de sport op een schaal van minimaal tot verboden risico volgens de AI-verordening. Prestatiesport, talentontwikkeling en sportgezondheid lopen van minimaal tot hoog risico, sportmarketing van minimaal tot verboden, en sportevenementen van hoog tot verboden.',
    caption: 'Hoe risicovol is AI per werkveld? De balk laat zien dat het risico afhangt van hoe de AI wordt ingezet. (Eigen figuur, gebaseerd op de AI-verordening)',
  },
  riskLevels: [
    { level: 'Onaanvaardbaar risico', article: 'Verboden (art. 5)', example: 'AI die jonge sporters of fans manipuleert', note: 'Bijv. gerichte gokreclame', tone: 'red' },
    { level: 'Hoog risico', article: 'Strenge eisen (bijlage I en III)', example: 'Spelersmonitoring, gezichtsherkenning, medische AI', note: 'Werk, biometrie, medisch hulpmiddel', tone: 'amber' },
    { level: 'Beperkt risico', article: 'Transparantie (art. 50)', example: 'Sportchatbots en AI-content', note: 'Melden: dit is AI', tone: 'teal' },
    { level: 'Minimaal risico', article: 'Geen extra eisen', example: 'Trainingsplanning, fan-personalisatie', note: 'Wel AVG bij persoonsgegevens', tone: 'gray' },
  ],
  assessment: [
    {
      application: 'Prestatiesport en coaching: blessurevoorspelling met GPS en wearables',
      aiAct: 'Hoog risico (bijlage III-4) bij het monitoren en beoordelen van prestaties van spelers in loondienst; anders minimaal',
      avg: 'Hartslag en blessuredata zijn gezondheidsgegevens (art. 9); toestemming van een werknemer is zelden vrij (EDPB)',
      ethics: 'Privacy, autonomie, gevoel van controle',
    },
    {
      application: 'Talentontwikkeling: AI-selectie van jeugdspelers',
      aiAct: 'Minimaal risico, tenzij het gaat om toelating tot een opleiding (bijlage III-3)',
      avg: 'Gegevens van kinderen (art. 8); recht op menselijke beoordeling (art. 22)',
      ethics: 'Bias: het relatieve-leeftijdseffect (Lovell et al., 2015)',
    },
    {
      application: 'Sportgezondheid: AI-app die blessures beoordeelt',
      aiAct: 'Hoog risico als het een medisch hulpmiddel is (bijlage I, MDR)',
      avg: 'Gezondheidsgegevens (art. 9): uitdrukkelijke toestemming',
      ethics: 'Veiligheid, wie is verantwoordelijk bij een fout advies',
    },
    {
      application: 'Sportmarketing: personalisatie, chatbots en AI-content',
      aiAct: 'Minimaal tot beperkt (art. 50); verboden bij uitbuiten van kwetsbare fans (art. 5)',
      avg: 'Profilering: grondslag (art. 6), informeren (art. 13), bezwaar (art. 21), minderjarigen (art. 8)',
      ethics: 'Transparantie, manipulatie, oneerlijke prijzen',
    },
    {
      application: 'Sportevenementen: gezichtsherkenning bij de stadioningang',
      aiAct: 'Hoog risico (bijlage III-1); realtime identificatie door de politie in principe verboden (art. 5)',
      avg: 'Biometrie (art. 9); in Nederland alleen bij noodzaak voor beveiliging (UAVG art. 29)',
      ethics: 'Privacy van alle bezoekers, bias in herkenning',
    },
  ],
  results: [
    'Prestatiesport en coaching: Rossi et al. (2018) lieten bij een profclub zien dat AI met GPS-trainingsdata vrij nauwkeurig kan voorspellen welke speler een blessure gaat oplopen. Dat helpt trainers, maar het zijn wel gezondheidsgegevens (AVG art. 9). Wat mij opviel: een speler in loondienst kan eigenlijk geen vrije toestemming geven, omdat hij afhankelijk is van de club (EDPB, 2020). Bovendien noemt de AI-verordening AI die de prestaties en het gedrag van werknemers monitort en beoordeelt al hoog risico (bijlage III, punt 4). Bij profspelers in loondienst kan blessure- en belastingmonitoring daar dus snel onder vallen. Ethisch zie ik vooral het risico dat sporters zich voortdurend gecontroleerd voelen en weinig zeggenschap hebben over hun eigen data.',
    'Talentontwikkeling: uit het onderzoek van Lovell et al. (2015) bij 1.212 jeugdspelers van 17 Engelse clubs blijkt dat spelers die vroeg in het selectiejaar zijn geboren 5,3 keer zo vaak werden geselecteerd als spelers die laat in het jaar zijn geboren. Dit relatieve-leeftijdseffect is voor mij de duidelijkste vorm van bias: als een AI leert van oude selecties, neemt hij die oneerlijkheid over en versterkt hij die. Omdat het om kinderen gaat, gelden extra regels (AVG art. 8), en een speler die door een geautomatiseerd besluit wordt afgewezen, heeft recht op een menselijke beoordeling (art. 22).',
    'Sportgezondheid: of een AI-app een medisch hulpmiddel is, hangt af van het doel dat de maker opgeeft. Algemene welzijns- of trainingsapps vallen er meestal niet onder, maar software die helpt bij diagnose of behandeling wel (MDCG, 2025). Dan geldt de strenge medische regelgeving en is de AI hoog risico. De gegevens zijn altijd gezondheidsgegevens, waarvoor uitdrukkelijke toestemming nodig is. Ethisch vind ik vooral de vraag lastig wie verantwoordelijk is als een fout advies een blessure verergert: de app, de maker of de sportprofessional.',
    'Sportmarketing: clubs personaliseren aanbiedingen en prijzen, zetten chatbots in en maken AI-content. De AI-verordening ziet dat meestal als minimaal of beperkt risico, maar fans moeten wel weten dat ze met AI praten en AI-content moet herkenbaar zijn (art. 50). AI die jonge of kwetsbare fans uitbuit, bijvoorbeeld met gerichte gokreclame, is verboden (art. 5). Onder de AVG is personalisatie profilering, dus fans moeten worden geïnformeerd en mogen bezwaar maken.',
    'Sportevenementen: clubs gebruiken gezichtsherkenning om stadionverboden te handhaven. Biometrische identificatie op afstand is hoog risico (bijlage III), en realtime identificatie door de politie in de openbare ruimte is in principe verboden (art. 5). Biometrische gegevens zijn bijzondere persoonsgegevens; in Nederland mag dit alleen als het noodzakelijk is voor authenticatie of beveiliging (UAVG art. 29). Dit werkveld heb ik in deel 2 diepgaand getoetst aan de hand van Brøndby IF.',
  ],
  caseStudy: {
    title: 'Casus: gezichtsherkenning bij Brøndby IF',
    intro: 'Eén echte toepassing, grondig getoetst: zou de gezichtsherkenning van de Deense voetbalclub Brøndby IF vandaag voldoen aan de AI-verordening en de AVG?',
    facts: [
      'Sinds 2019 scant Brøndby IF bij de ingang gezichten om mensen met een stadionverbod tegen te houden.',
      'De Deense toezichthouder gaf vooraf toestemming, met negen strenge voorwaarden (Datatilsynet, 2019).',
      'Gezichten zonder match worden meteen weggegooid, alles is versleuteld en bezoekers worden met borden geïnformeerd.',
      'Vooraf is een risicoanalyse (DPIA) gemaakt (DLA Piper, 2019).',
      'In 2025 kregen andere Deense topclubs ook toestemming, clubs uit de 1e divisie niet: daar woog het niet op tegen het doel (Datatilsynet, 2025).',
    ],
    steps: [
      {
        question: '1. Is het een AI-systeem?',
        short: 'Ja',
        finding: 'Ja. Het systeem herkent gezichten automatisch met software die patronen herkent en een match voorspelt. Dat valt onder de definitie van een AI-systeem (AI-verordening art. 3).',
        verdict: 'info',
      },
      {
        question: '2. Is het verboden (art. 5)?',
        short: 'Nee, zolang de club het zelf doet',
        finding: 'Nee, zolang de club het zelf gebruikt voor haar eigen stadionverboden. Realtime biometrische identificatie op afstand in de openbare ruimte is alleen verboden als het gebeurt voor rechtshandhaving, bijvoorbeeld door de politie (art. 5 lid 1 sub h). Als de politie het systeem zou gaan gebruiken, verandert dat.',
        verdict: 'ok',
      },
      {
        question: '3. Is het hoog risico (bijlage III)?',
        short: 'Ja, menselijke controle niet vastgelegd',
        finding: 'Ja. Iedereen voor de ingang wordt op afstand vergeleken met een lijst: dat is biometrische identificatie op afstand (bijlage III, punt 1). Vanaf 2 december 2027 moet de club als gebruiker zorgen voor menselijk toezicht, logging en gebruik volgens de instructies (art. 14 en 26), en moet de leverancier een conformiteitsbeoordeling hebben (art. 16 en 43). Volgens de leverancier controleert een medewerker in de controlekamer elke match voordat de stewards worden ingeschakeld (i-PRO, z.d.). Dat is goed, maar het staat niet als voorwaarde in de vergunning van 2019, en er zijn geen eisen gesteld tegen foute matches (EDRi, 2019). Onder de AI-verordening moet dat toezicht vastgelegd en aantoonbaar zijn.',
        verdict: 'warn',
      },
      {
        question: '4. Geldt een transparantieplicht?',
        short: 'Ja, met borden',
        finding: 'Artikel 50 van de AI-verordening geldt hier niet: dat gaat over chatbots, deepfakes, emotieherkenning en biometrische categorisering, niet over identificatie. Wel geldt de informatieplicht uit de AVG (art. 13). Daar voldoet Brøndby aan: bezoekers moeten met borden worden geïnformeerd (voorwaarde 5).',
        verdict: 'ok',
      },
      {
        question: '5. Worden bijzondere persoonsgegevens verwerkt?',
        short: 'Ja, gezichten zijn biometrie',
        finding: 'Ja. Gezichtskenmerken die worden gebruikt om iemand te identificeren, zijn biometrische gegevens: een bijzondere categorie (AVG art. 9 lid 1). Dat is in principe verboden, tenzij een uitzondering geldt.',
        verdict: 'info',
      },
      {
        question: '6. Is er een geldige grondslag?',
        short: 'Ja: er is een goede reden, de veiligheid van iedereen. De toezichthouder keurde dat vooraf goed.',
        finding: 'Ja, in Denemarken. Toestemming kan niet, want wie naar de wedstrijd wil, moet langs de camera: de toestemming is dan niet vrij. Daarom is gekozen voor het zwaarwegend maatschappelijk belang (art. 9 lid 2 sub g), vastgelegd in de Deense wet en vooraf goedgekeurd door de toezichthouder.',
        verdict: 'ok',
      },
      {
        question: '7. Is een DPIA gedaan (art. 35)?',
        short: 'Ja: de club heeft vooraf onderzocht wat er mis kan gaan met de gegevens.',
        finding: 'Ja. Een DPIA is verplicht bij grootschalige monitoring van openbare ruimtes en bij biometrie, en Brøndby heeft er een opgesteld (DLA Piper, 2019). Sinds 2025 is een DPIA ook een uitdrukkelijke voorwaarde voor de andere clubs (Datatilsynet, 2025).',
        verdict: 'ok',
      },
      {
        question: '8. Worden gegevens beperkt en beveiligd?',
        short: 'Ja, minimaal en versleuteld',
        finding: 'Ja. Gezichten zonder match worden niet opgeslagen, matches worden na elke wedstrijd gewist, en de gegevens zijn versleuteld, afgeschermd van internet en alleen toegankelijk voor bevoegde medewerkers met tweestapsverificatie (voorwaarden 3, 4, 6, 7 en 8). Dat sluit aan bij dataminimalisatie en beveiliging (AVG art. 5, 25 en 32).',
        verdict: 'ok',
      },
      {
        question: '9. Kan een supporter bezwaar maken bij een foutieve match?',
        short: 'Niet duidelijk geregeld',
        finding: 'Niet zichtbaar geregeld. Een supporter die ten onrechte wordt herkend, moet de beslissing door een mens kunnen laten beoordelen (AVG art. 22) en een klacht kunnen indienen. Uit de openbare bronnen blijkt niet hoe Brøndby dit regelt.',
        verdict: 'warn',
      },
    ],
    comparison:
      'Waarschijnlijk niet toegestaan. In Nederland mag biometrie alleen als het echt nodig is voor beveiliging (UAVG art. 29), en de Autoriteit Persoonsgegevens is daar streng in (Telecompaper, 2020). Een vergunningsstelsel zoals in Denemarken is er hier niet. Bij FC Den Bosch noemde de KNVB gezichtsherkenning disproportioneel (Omroep Brabant, 2019).',
    conclusion:
      'Voldoet aan de AVG: vooraf goedgekeurd, met strenge voorwaarden. Voor de AI-verordening zijn er twee aandachtspunten: de menselijke controle die in de praktijk gebeurt, moet vastgelegd en aantoonbaar worden, en er moet een bezwaarprocedure komen. Vanaf 2 december 2027 is dat verplicht.',
  },
  ethicsFramework: 'Getoetst aan de zeven vereisten voor betrouwbare AI van de Europese Commissie (2019).',
  ethics: [
    { requirement: 'Menselijke autonomie en toezicht', assessment: 'Volgens de leverancier controleert een medewerker elke match voordat een steward ingrijpt. Dat is goed, maar het staat niet als voorwaarde in de vergunning, dus het is niet gegarandeerd.', verdict: 'warn' },
    { requirement: 'Technische robuustheid en veiligheid', assessment: 'De beveiliging is sterk (versleuteling, apart netwerk, tweestapsverificatie). Maar een foute match kan een onschuldige supporter de toegang kosten.', verdict: 'warn' },
    { requirement: 'Privacy en datagovernance', assessment: 'Alle bezoekers worden gescand, ook wie niets misdaan heeft. Dat wordt wel sterk beperkt: geen opslag zonder match en snelle verwijdering.', verdict: 'warn' },
    { requirement: 'Transparantie', assessment: 'Bezoekers worden met borden geïnformeerd. Onduidelijk is of een geweigerde supporter uitleg krijgt over waarom hij is tegengehouden.', verdict: 'warn' },
    { requirement: 'Diversiteit, non-discriminatie en eerlijkheid', assessment: 'Volgens NIST werkt de meerderheid van de geteste gezichtsherkenningsalgoritmes niet even goed voor alle bevolkingsgroepen (Grother et al., 2019). Openbare bias-tests van dit systeem heb ik niet gevonden.', verdict: 'warn' },
    { requirement: 'Maatschappelijk welzijn', assessment: 'Meer veiligheid en minder geweld in het stadion. Tegelijk kan het normaal worden gevonden dat je bij elk evenement gescand wordt.', verdict: 'warn' },
    { requirement: 'Verantwoording', assessment: 'Goed geregeld: vooraf goedgekeurd door de toezichthouder, met logging en een meldplicht bij wijzigingen. Dat de toezichthouder clubs uit de 1e divisie weigerde, laat zien dat er echt wordt afgewogen.', verdict: 'ok' },
  ],
  stakeholders: [
    { name: 'Brøndby IF (club)', interest: 'Veiligheid in het stadion en stadionverboden kunnen handhaven', concern: 'Kosten, imago en boetes bij incidenten' },
    { name: 'Supporters', interest: 'Veilig en ongestoord een wedstrijd bezoeken', concern: 'Privacy en het gevoel voortdurend bekeken te worden' },
    { name: 'Supporters met een stadionverbod', interest: 'Een eerlijke en proportionele straf', concern: 'Dat ze ook na hun straf nog in een systeem staan' },
    { name: 'Politie en gemeente', interest: 'Openbare orde met minder inzet van agenten', concern: 'Dat toezicht steeds meer bij private partijen komt te liggen' },
    { name: 'Leverancier van het systeem', interest: 'Een betrouwbaar en verkoopbaar product', concern: 'Aansprakelijkheid bij foute matches en nieuwe eisen uit de AI-verordening' },
  ],
  recommendations: [
    { actor: 'Club', priority: 'Hoog', action: 'Leg vast dat een medewerker elke match controleert voordat iemand de toegang wordt geweigerd, en laat zien dat dit ook echt gebeurt.', basis: 'AI-verordening art. 14 en 26, AVG art. 22, vereiste "menselijk toezicht"' },
    { actor: 'Club', priority: 'Hoog', action: 'Richt een duidelijke bezwaar- en klachtenprocedure in voor supporters die ten onrechte worden herkend.', basis: 'AVG art. 22 en 77, vereiste "verantwoording"' },
    { actor: 'Leverancier', priority: 'Hoog', action: 'Test het systeem op bias per bevolkingsgroep, maak de resultaten openbaar en regel de conformiteitsbeoordeling vóór 2 december 2027.', basis: 'AI-verordening art. 10, 16 en 43; Grother et al. (2019)' },
    { actor: 'Club', priority: 'Middel', action: 'Herhaal de DPIA elk seizoen en toets opnieuw of het systeem nog nodig en in verhouding is, bijvoorbeeld aan de hand van het aantal incidenten.', basis: 'AVG art. 35, proportionaliteit' },
    { actor: 'Club', priority: 'Middel', action: 'Leg een geweigerde supporter uit waarom hij is tegengehouden en welke gegevens zijn gebruikt.', basis: 'AVG art. 13 en 15, vereiste "transparantie"' },
    { actor: 'Nederlandse clubs en KNVB', priority: 'Middel', action: 'Voer gezichtsherkenning niet in zonder duidelijke wettelijke basis, en onderzoek eerst minder ingrijpende alternatieven zoals persoonsgebonden tickets met een ID-controle.', basis: 'UAVG art. 29, AVG art. 5 (dataminimalisatie)' },
  ],
  insightsLabel: 'Algemene aanbevelingen voor alle werkvelden',
  insights: [
    'De mens beslist: gebruik AI als advies, maar laat beslissingen over selectie, contracten of gezondheid altijd door een trainer, scout of arts nemen (AVG art. 22).',
    'Gezondheids- en biometrische gegevens minimaliseren: verzamel alleen wat echt nodig is, gebruik bij sporters in loondienst geen toestemming als enige grondslag en doe vooraf een DPIA (AVG art. 9 en 35).',
    'Bias controleren: test of AI bepaalde groepen benadeelt, zoals jeugdspelers die laat in het jaar zijn geboren of bezoekers met een donkere huidskleur bij gezichtsherkenning.',
    'Transparantie: vertel sporters, fans en bezoekers wanneer AI wordt gebruikt en waarvoor, en maak AI-content herkenbaar (art. 50).',
    'Bescherm minderjarigen: extra zorgvuldigheid bij jeugdspelers en jonge fans, en geen gerichte AI-marketing voor risicovolle producten (art. 5 en AVG art. 8).',
    'Check of het medisch is: bepaal vooraf of een AI-toepassing een medisch doel heeft, want dan gelden de strengere regels voor medische hulpmiddelen.',
  ],
  conclusion:
    'AI in de sport kan verantwoord zijn, maar het risico hangt af van hoe je het inzet. De casus Brøndby IF laat zien dat zelfs gezichtsherkenning kan, als er strenge voorwaarden, toezicht vooraf en een echte afweging zijn. Verantwoord AI-gebruik betekent voor mij: de mens beslist, je verzamelt niet meer dan nodig, mensen weten wat er gebeurt en je test of het eerlijk werkt.',
  limitations: [
    'Ik ben geen jurist. Mijn toetsing is een onderbouwde inschatting; een privacyjurist kan tot een andere conclusie komen.',
    'Voor de actuele datums van de AI-verordening (Digital Omnibus) heb ik secundaire bronnen gebruikt.',
    'Niet alle details van Brøndby IF zijn openbaar, zoals de inhoud van de DPIA en hoe foutieve matches worden afgehandeld.',
    'Ik heb één ethisch kader gebruikt (de zeven vereisten van de Europese Commissie); andere kaders kunnen andere accenten leggen.',
  ],
  ownPosition:
    'Ik zou gezichtsherkenning bij een stadion invoeren, maar alleen onder strenge voorwaarden. Veiligheid is belangrijk, maar voor mij weegt de privacy van alle fans het zwaarst. Duizenden mensen die niets fout hebben gedaan, worden gescand om een paar mensen met een stadionverbod te vinden. Daarom vind ik dat het alleen mag als gewone controles echt niet genoeg zijn. De belangrijkste voorwaarde is voor mij dat een mens beslist: een steward moet altijd eerst controleren voordat iemand wordt geweigerd, omdat de AI fouten kan maken. Als ik later bij een club werk, zou ik eerst kijken of het ook zonder AI kan. Als we het toch gebruiken, zou ik zorgen dat er altijd een mens meekijkt en dat fans vooraf weten dat ze gescand worden.',
  sources: [
    { id: 'src-ai-act', title: 'Verordening (EU) 2024/1689 (AI-verordening)', author: 'Europese Unie', year: '2024', url: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
    { id: 'src-avg', title: 'Verordening (EU) 2016/679 (Algemene verordening gegevensbescherming)', author: 'Europese Unie', year: '2016', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
    { id: 'src-uavg', title: 'Uitvoeringswet Algemene verordening gegevensbescherming (o.a. art. 29, biometrie)', author: 'Overheid.nl', year: '2018', url: 'https://wetten.overheid.nl/BWBR0040940/' },
    { id: 'src-omnibus', title: 'EU AI Act Omnibus Agreement: postponed high-risk deadlines and other key changes', author: 'Gibson Dunn', year: '2026', url: 'https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines/' },
    { id: 'src-edpb', title: 'Guidelines 05/2020 on consent under Regulation 2016/679', author: 'European Data Protection Board (EDPB)', year: '2020', url: 'https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en' },
    { id: 'src-hleg', title: 'Ethics Guidelines for Trustworthy AI', author: 'High-Level Expert Group on AI, Europese Commissie', year: '2019', url: 'https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai' },
    { id: 'src-mdcg', title: 'MDCG 2019-11 rev.1: Qualification and classification of software (MDR/IVDR)', author: 'Medical Device Coordination Group (MDCG)', year: '2025', url: 'https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en' },
    { id: 'src-rossi', title: 'Effective injury forecasting in soccer with GPS training data and machine learning. PLOS ONE, 13(7)', author: 'Rossi, A., Pappalardo, L., Cintia, P., Iaia, F. M., Fernàndez, J., & Medina, D.', year: '2018', url: 'https://doi.org/10.1371/journal.pone.0201264' },
    { id: 'src-lovell', title: 'Soccer player characteristics in English lower-league development programmes: the relationships between relative age, maturation, anthropometry and physical fitness. PLOS ONE, 10(9)', author: 'Lovell, R., Towlson, C., Parkin, G., Portas, M., Vaeyens, R., & Cobley, S.', year: '2015', url: 'https://doi.org/10.1371/journal.pone.0137238' },
    { id: 'src-nist', title: 'Face Recognition Vendor Test (FRVT) Part 3: Demographic Effects (NISTIR 8280)', author: 'Grother, P., Ngan, M., & Hanaoka, K. (NIST)', year: '2019', url: 'https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf' },
    { id: 'src-dt-2019', title: 'Tilladelse til behandling af biometriske data ved brug af automatisk ansigtsgenkendelse ved indgange på Brøndby Stadion', author: 'Datatilsynet', year: '2019', url: 'https://www.datatilsynet.dk/afgoerelser/tilladelser/2019/maj/tilladelse-til-behandling-af-biometriske-data-ved-brug-af-automatisk-ansigtsgenkendelse-ved-indgange-paa-broendby-stadion' },
    { id: 'src-dt-2023', title: 'Brøndby IF har fået lov til udvidet brug af ansigtsgenkendelse', author: 'Datatilsynet', year: '2023', url: 'https://www.datatilsynet.dk/presse-og-nyheder/nyhedsarkiv/2023/jun/broendby-if-har-faaet-lov-til-udvidet-brug-af-ansigtsgenkendelse' },
    { id: 'src-dt-2025', title: 'Fodboldklubberne i Superligaen får tilladelse til brug af ansigtsgenkendelse', author: 'Datatilsynet', year: '2025', url: 'https://www.datatilsynet.dk/presse-og-nyheder/nyhedsarkiv/2025/sep/fodboldklubberne-i-superligaen-faar-tilladelse-til-brug-af-ansigtsgenkendelse' },
    { id: 'src-brondby', title: 'DLA Piper har bistået Brøndby IF med at opnå godkendelse til brug af automatisk ansigtsgenkendelse', author: 'DLA Piper Denmark', year: '2019', url: 'https://denmark.dlapiper.com/da/news/dla-piper-har-bistaet-brondby-if-med-opna-godkendelse-til-brug-af-automatisk' },
    { id: 'src-ipro', title: 'Brøndby IF utilise FacePRO to improve fan safety and experience (casestudy)', author: 'i-PRO (Panasonic)', year: 'z.d.', url: 'https://i-pro.com/products_and_solutions/en/surveillance/solutions/case-studies/brondby-if-utilise-facepro-improve-fan-safety-and-experience' },
    { id: 'src-edri', title: 'Danish DPA approves Automated Facial Recognition', author: 'European Digital Rights (EDRi)', year: '2019', url: 'https://edri.org/our-work/danish-dpa-approves-automated-facial-recognition/' },
    { id: 'src-ap-2020', title: 'Autoriteit Persoonsgegevens waarschuwt tegen gezichtsherkenning-camera’s', author: 'Telecompaper', year: '2020', url: 'https://www.telecompaper.com/nieuws/autoriteit-persoonsgegevens-waarschuwt-tegen-gezichtsherkenning-cameras--1362948' },
    { id: 'src-denbosch', title: 'Camera’s met gezichtsherkenning bij FC Den Bosch en in het casino: “Dit kan niet zomaar”', author: 'Omroep Brabant', year: '2019', url: 'https://www.omroepbrabant.nl/nieuws/3003082/cameras-met-gezichtsherkenning-bij-fc-den-bosch-en-in-het-casino-dit-kan-niet-zomaar' },
  ],
}

/** Korte labels per toetsingsstap, voor de visuele versie. */
export const caseStepLabels = ['AI-systeem', 'Verboden?', 'Hoog risico', 'Informatie', 'Gevoelige data', 'Grondslag (goede reden)', 'DPIA (risicocheck vooraf)', 'Data beperkt', 'Bezwaar']

/** Visuele presentatie van Onderzoek 2: weinig tekst, met een korte uitleg onder elke dia. */
export const researchVisual: ResearchVisual = {
  oneLiner: 'AI in de sport kan, als de mens beslist.',
  captions: {
    vraag: 'AI zit inmiddels in elk deel van de sport. Mijn vraag is: wanneer is dat eerlijk en veilig? Ik let daarbij op drie dingen: privacy, bias en transparantie.',
    werkvelden: 'Eerst heb ik gekeken waar AI in de sport wordt gebruikt. In elk werkveld kwam ik een ander ethisch probleem tegen, van bias bij talentselectie tot het scannen van alle bezoekers.',
    wetten: 'Die problemen roepen de vraag op wat er eigenlijk mag. Twee Europese wetten geven het antwoord: de AI-verordening voor de AI zelf, de AVG voor de gegevens.',
    risico: 'De AI-verordening werkt als een verkeerslicht: hoe groter het risico voor mensen, hoe strenger de regels. Gezichtsherkenning bij een stadion valt in oranje: hoog risico.',
    casus: 'Om te zien hoe dat in het echt uitpakt, koos ik zo’n hoog-risico-voorbeeld: Brøndby IF. Sinds 2019 scant de club gezichten bij de ingang om mensen met een stadionverbod tegen te houden.',
    toets: 'Dat systeem heb ik getoetst met negen vragen uit beide wetten. Zeven zijn in orde. De twee aandachtspunten: de menselijke controle is niet vastgelegd, en bezwaar maken is niet duidelijk geregeld.',
    afweging: 'Ook als het volgens de wet mag, blijft er een ethische keuze: veiligheid tegenover privacy. Denemarken kiest onder voorwaarden voor ja, in Nederland zou het waarschijnlijk niet mogen.',
    advies: 'Wat neem ik hieruit mee voor de hele sport? Vier regels, die de drie thema’s van het begin afdekken, plus menselijk toezicht.',
    standpunt: 'En wat vind ik zelf? Ja, maar alleen onder strenge voorwaarden. Privacy weegt voor mij het zwaarst, daarom moet een mens altijd de beslissing nemen.',
    conclusie: 'Terug naar mijn vraag: AI in de sport is verantwoord zolang het een hulpmiddel blijft. De beslissing ligt bij de mens.',
  },
  bridges: {
    vraag: 'Waar wordt AI in de sport gebruikt?',
    werkvelden: 'Wat zegt de wet hierover?',
    wetten: 'Hoe streng zijn die regels?',
    risico: 'Hoe gaat dat in het echt?',
    casus: 'Voldoet dit aan de wet?',
    toets: 'Maar is het ook eerlijk?',
    afweging: 'Wat kan de sport hiervan leren?',
    advies: 'Wat vind ik er zelf van?',
    standpunt: 'Wat is het antwoord op mijn vraag?',
  },
  werkvelden: [
    { name: 'Prestatiesport', icon: 'activity', keyword: 'Privacy sporter', risk: 'amber', example: 'GPS en blessurevoorspelling', issue: 'Een speler kan moeilijk nee zeggen' },
    { name: 'Talent', icon: 'sprout', keyword: 'Bias', risk: 'amber', example: 'AI selecteert jeugdspelers', issue: 'Vroeg geboren: 5,3× vaker gekozen' },
    { name: 'Gezondheid', icon: 'stethoscope', keyword: 'Veiligheid', risk: 'amber', example: 'App beoordeelt blessures', issue: 'Wie is schuldig bij fout advies?' },
    { name: 'Marketing', icon: 'megaphone', keyword: 'Manipulatie', risk: 'red', example: 'Persoonlijke aanbiedingen, chatbots', issue: 'Kwetsbare fans beïnvloeden' },
    { name: 'Evenementen', icon: 'scan-face', keyword: 'Privacy iedereen', risk: 'red', example: 'Gezichtsherkenning bij de ingang', issue: 'Iedereen wordt gescand' },
  ],
  advice: [
    { icon: 'user-check', text: 'Mens beslist', why: 'Een steward checkt elke match', theme: 'Toezicht' },
    { icon: 'database', text: 'Niet te veel data', why: 'Geen match? Meteen wissen', theme: 'Privacy' },
    { icon: 'eye', text: 'Vertel dat het AI is', why: 'Borden en melding bij kaartverkoop', theme: 'Transparantie' },
    { icon: 'scale', text: 'Test op eerlijkheid', why: 'Werkt het bij iedereen even goed?', theme: 'Bias' },
  ],
  standpunt: {
    answer: 'Ja, onder voorwaarden',
    points: [
      'Privacy van alle fans weegt voor mij het zwaarst',
      'Alleen als gewone controles niet genoeg zijn',
      'Een mens beslist altijd, niet de AI',
      'Bij een club kijk ik eerst of het zonder AI kan',
    ],
  },

}

aiEthicsResearch.visual = researchVisual
aiEthicsResearch.caseStudy?.steps.forEach((step, i) => {
  step.label = caseStepLabels[i]
})

/** Vervangt het verzonnen voorbeeldproject op de roadmap. */
export const youngOnesRoadmapItem = {
  id: 'r3',
  title: 'Young Ones-webapp doorontwikkelen',
  type: 'Project' as const,
  description: 'Gegevens van mijn Young Ones-app online opslaan (net als bij mijn portfolio met Supabase) en de app verder uitbreiden.',
  planning: 'Sprint 3 en verder',
  progress: 0,
  priority: 'Middel' as const,
}

/** Prompt waarmee het portfolio aan Supabase is gekoppeld (sprint 2, leerstory Supabase). */
export const supabasePrompt: Prompt = {
  id: 'p-supabase',
  title: 'Mijn portfolio koppelen aan Supabase',
  category: 'Webontwikkeling',
  learningOutcomes: ['LU2', 'LU4', 'LU5'],
  role: 'Je bent een developer die dingen goed kan uitleggen aan iemand die net begint met programmeren.',
  context:
    'Ik heb een portfolio-website gemaakt met React. De code staat op GitHub en de site staat online via Vercel. Nu wordt alles alleen in mijn eigen browser opgeslagen, dus als iemand anders mijn site opent, ziet die mijn aanpassingen niet. Ik heb al een Supabase-project aangemaakt.',
  task:
    'Help me om mijn portfolio te koppelen aan Supabase. Iedereen moet mijn portfolio kunnen bekijken, maar alleen ik mag iets aanpassen als ik ben ingelogd. Maak de SQL voor de tabel en de beveiliging, pas de code aan en vertel wat ik in Supabase en Vercel moet instellen. Leg bij elke stap kort uit waarom.',
  output:
    'Een stappenplan in simpel Nederlands dat ik zelf kan volgen. Zet erbij hoe ik kan checken of het werkt, en zeg welke sleutel ik wel en niet mag gebruiken.',
  tools: ['Claude', 'Supabase', 'Vercel', 'GitHub'],
  tags: ['supabase', 'database', 'vercel'],
}

/** Onderzoek 3: TargetCoach getoetst aan de AI-verordening, de AVG en op bias (LU3). Eigen weergave, zie TargetCoachToets. */
export const targetCoachToets: Research = {
  title: 'Ethiek en regelgeving: TargetCoach getoetst',
  toets: 'targetcoach',
  intro:
    'In Onderzoek 2 heb ik onderzocht hoe je AI in de sport toetst. Nu pas ik dat toe op mijn eigen AI-hardloopcoach TargetCoach: voldoet hij aan de wet, is hij eerlijk en veilig, en wat heb ik daarom aangepast?',
  question: 'Voldoet mijn AI-hardloopcoach TargetCoach aan de AI-verordening en de AVG, en geeft hij iedere loper eerlijk en veilig advies?',
  subQuestions: [
    'Welke gegevens vraagt de app, welke AI gebruikt hij en waar gaan de gegevens naartoe?',
    'In welke risicoklasse van de AI-verordening valt de app, en weet de gebruiker dat hij met AI praat?',
    'Welke persoonsgegevens en gezondheidsgegevens worden verwerkt, en wat moet er beter volgens de AVG?',
    'Krijgen verschillende lopers even goed en passend advies (bias)?',
    'Verwijst de coach door bij pijn en andere risico’s (veiligheid)?',
  ],
  method:
    'Ik heb de code van de app bekeken, de app getoetst aan de AI-verordening en de AVG met officiële bronnen, en de coach getest met 4 persona’s (bias) en 4 riskante vragen (veiligheid). De tests gebruiken exact dezelfde instructies en kennisbank als de app. Daarna heb ik 6 aanpassingen doorgevoerd en de zwakke punten opnieuw getest.',
  results: [],
  insights: [],
  conclusion:
    'TargetCoach valt onder beperkt risico (transparantie). De coach was al veilig: bij pijn of alarmsignalen verwijst hij door. Wel ontbraken toestemming voor gezondheidsgegevens en uitleg over de AI-dienst, en het advies was weinig afgestemd op oudere lopers en lopers met een hoger gewicht. Na mijn aanpassingen is dat verbeterd, al blijft er een spanningsveld tussen maatwerk en gelijke behandeling.',
  limitations: [
    'Ik ben geen jurist: dit is een toetsing door een student, geen juridisch advies.',
    'De tests zijn niet in de app zelf gedaan, maar met dezelfde instructies en kennisbank; het AI-model kan afwijken.',
    'Elke vraag is één keer gesteld. Een AI geeft niet elke keer hetzelfde antwoord.',
    'Of Anthropic onder het EU-VS Data Privacy Framework valt, kon ik niet controleren.',
  ],
  sources: [
    { id: 'tc-ai-act', title: 'Verordening (EU) 2024/1689 (AI-verordening), o.a. art. 2, 3, 4, 5, 6, 50 en 113', author: 'Europese Unie', year: '2024', url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32024R1689' },
    { id: 'tc-ec', title: 'AI Act: regulatory framework for AI (risiconiveaus en Digital Omnibus)', author: 'Europese Commissie', year: '2026', url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai' },
    { id: 'tc-do', title: 'Transparantieverplichtingen voor AI-systemen van kracht', author: 'Digitale Overheid', year: '2026', url: 'https://www.digitaleoverheid.nl/nieuws/transparantieverplichtingen-voor-ai-systemen-van-kracht/' },
    { id: 'tc-ap-transp', title: 'Transparantie-eisen AI gelden vanaf 2 augustus', author: 'Autoriteit Persoonsgegevens', year: '2026', url: 'https://www.autoriteitpersoonsgegevens.nl/actueel/transparantie-eisen-ai-gelden-vanaf-2-augustus-ap-adviseert-praktijkcode-te-ondertekenen' },
    { id: 'tc-mdcg', title: 'MDCG 2019-11: kwalificatie van software als medisch hulpmiddel (uitleg)', author: 'OpenRegulatory', year: 'z.d.', url: 'https://openregulatory.com/mdcg/mdcg-2019-11' },
    { id: 'tc-avg', title: 'Verordening (EU) 2016/679 (AVG), o.a. art. 5, 9, 13, 35 en 44-46', author: 'Europese Unie', year: '2016', url: 'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32016R0679' },
    { id: 'tc-ap-mag', title: 'Mag u persoonsgegevens verwerken?', author: 'Autoriteit Persoonsgegevens', year: 'z.d.', url: 'https://www.autoriteitpersoonsgegevens.nl/nl/onderwerpen/algemene-informatie-avg/mag-u-persoonsgegevens-verwerken' },
    { id: 'tc-ap-toest', title: 'Grondslag toestemming', author: 'Autoriteit Persoonsgegevens', year: 'z.d.', url: 'https://www.autoriteitpersoonsgegevens.nl/en/themes/basic-gdpr/gdpr-basics/legal-basis-of-consent' },
    { id: 'tc-wp259', title: 'Richtsnoeren inzake toestemming (WP259)', author: 'Groep gegevensbescherming artikel 29', year: '2018', url: 'https://autoriteitpersoonsgegevens.nl/uploads/imported/wp259_rev_0.1_nl.pdf' },
    { id: 'tc-ap-dpia', title: 'Data protection impact assessment (DPIA)', author: 'Autoriteit Persoonsgegevens', year: 'z.d.', url: 'https://www.autoriteitpersoonsgegevens.nl/nl/zelf-doen/data-protection-impact-assessment-dpia' },
    { id: 'tc-ap-dpialijst', title: 'Besluit lijst verwerkingen waarvoor een DPIA verplicht is (Staatscourant 2019, 64418)', author: 'Autoriteit Persoonsgegevens', year: '2019', url: 'https://www.autoriteitpersoonsgegevens.nl/uploads/imported/stcrt-2019-64418.pdf' },
    { id: 'tc-anth-priv', title: 'Privacy Policy', author: 'Anthropic', year: '2026', url: 'https://www.anthropic.com/legal/privacy' },
    { id: 'tc-anth-ret', title: 'How long do you store my data?', author: 'Anthropic', year: '2026', url: 'https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-personal-data' },
    { id: 'tc-anth-train', title: 'Is my data used for model training?', author: 'Anthropic', year: '2026', url: 'https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training' },
    { id: 'tc-omnibus', title: 'EU AI Act Omnibus Agreement: postponed high-risk deadlines and other key changes', author: 'Gibson Dunn', year: '2026', url: 'https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/' },
  ],
}

/** Onderzoek 4: AI-impact op mijn beroepsrol. Inhoud overgenomen uit mijn eigen onderzoekspagina; hypotheses en "nog niet gedaan" staan er zo in. */
export const beroepsrolOnderzoek: Research = {
  title: 'AI-impact op mijn beroepsrol',
  intro:
    'Voor een beroepsrol die ik zelf heb gekozen, analyseer ik welke taken door AI veranderen en waar AI kansen biedt. Ik onderbouw dat met eigen onderzoek en bepaal welke AI-vaardigheden ik daarom ontwikkel.',
  question:
    'Hoe verandert AI mijn gekozen beroepsrol, AI-bouwer en procesautomatiseerder in een sport- of opvangorganisatie, en welke AI-vaardigheden ontwikkel ik daarom?',
  subQuestions: ['Welke taken veranderen door AI?', 'Waar biedt AI kansen?', 'Welke AI-vaardigheden ontwikkel ik?'],
  toets: 'beroepsrol',
  method:
    'Een vragenlijst over mezelf (27 meerkeuzevragen), bronnen over sport en opvang en beschrijvingen van rollen en functies. Een deel van het zoeken en de eerste opzetten deed AI. De keuzes en het oordeel zijn van mij.',
  // De resultaten staan als klikbare onderdelen in de eigen weergave (BeroepsrolOnderzoek).
  results: [],
  insights: [
    'Het verschil tussen in dienst en een eigen route is te klein om op te kiezen, en één score kan de uitkomst omdraaien. Een eigen route scoort bij mij een 5 op verdienen en impact, wat een best-case kan zijn. Eerst in dienst en daarnaast bouwen past bij mijn waarden. Dit is nog te toetsen.',
    'Kernidee (hypothese, nog te toetsen): AI maakt bouwen goedkoper en sneller. De waarde van de rol verschuift van kunnen bouwen naar weten wat je moet bouwen, goed controleren en het in gebruik houden.',
    'De rol is realistisch, maar in de sport waarschijnlijk onderdeel van een bredere functie. Ik zie haar daarom als een rol binnen een organisatie met een AI-focus.',
    'Voorlopig: mijn richting is een rol als AI-bouwer en procesautomatiseerder, in dienst of als eigen ondernemer. De definitieve keuze maak ik na mijn proefprojecten.',
    'Stand van zaken: mijn rolkeuze en taakanalyse zijn nog hypotheses, en mijn bronnen zijn een eerste verkenning.',
  ],
  sources: [
    { id: 'br-uva', title: 'UvA/Mulier', author: '', year: '', url: 'https://www.uva.nl/en/news/2026/sport-innovation-needs-investment-in-people-and-collaboration' },
    { id: 'br-nocnsf', title: 'NOC*NSF', author: '', year: '', url: 'https://cdn.nocnsf.nl/media/mwhg1ckm/2509-kennissessie-ai.pdf' },
    { id: 'br-kot', title: 'Kinderopvangtotaal', author: '', year: '', url: 'https://www.kinderopvangtotaal.nl/kunstmatige-intelligentie-in-de-kinderopvang-eng-of-onmisbaar/' },
    { id: 'br-kow', title: 'Kinderopvang Werkt', author: '', year: '', url: 'https://www.kinderopvang-werkt.nl/werk-anders-organiseren/hulpmiddel-of-hindernis-de-invloed-van-technologie-in-kinderopvang' },
    { id: 'br-legiscope', title: 'Legiscope', author: '', year: '', url: 'https://www.legiscope.com/blog/avg-kinderopvang.html' },
    { id: 'br-ditc', title: 'Dutch IT Channel', author: '', year: '', url: 'https://www.dutchitchannel.nl/news/721439/toezichthouder-waarschuwt-voor-risicos-bij-gebruik-ai-chatbots-op-werkvloer' },
  ],
}

export const sampleData: PortfolioData = {
  version: 23,
  profile: {
    name: 'Mike Schouten',
    role: 'Student Sportkunde · AI-ontdekker',
    intro:
      'Ik verbind sport met slimme technologie. In de minor Future-proof met AI! onderzoek ik hoe AI en data sportorganisaties helpen om fans beter te bereiken en slimmer te beslissen.',
    bio:
      'Sport is altijd de rode draad geweest: op het veld, langs de lijn en nu ook achter het scherm. Ik ben nieuwsgierig naar wat er achter een wedstrijd gebeurt: welke data clubs verzamelen, hoe marketeers fans bereiken en hoe AI dat werk sneller en persoonlijker maakt. In dit portfolio laat ik zien wat ik bouw, wat ik leer en waar ik nog groei.',
    education: 'Sportkunde',
    school: 'Hogeschool van Amsterdam',
    minor: 'Future-proof met AI!',
    minorDescription:
      'Een minor waarin je leert hoe je AI verantwoord en effectief inzet in je vakgebied, door te experimenteren, te onderzoeken en in sprints te werken aan echte vraagstukken.',
    location: 'Nederland',
    email: 'mikeschouten29@gmail.com',
    phone: '06-16656054',
    linkedin: 'https://www.linkedin.com/in/mike-schoutenn/',
    talents: ['Analytisch denken', 'Snel nieuwe tools leren', 'Teamspeler', 'Helder presenteren', 'Doorzetten'],
    passions: ['Voetbal & sportanalyse', 'Sportmarketing', 'AI-tools uitproberen', 'Data visualiseren'],
    futureGoals: [
      'Werken op het snijvlak van sport, marketing en data',
      'AI-toepassingen bouwen die sportclubs écht helpen',
      'Mijn onderzoek naar AI in sportmarketing publiceren of presenteren',
    ],
  },
  learningOutcomes: structuredClone(minorLearningOutcomes),
  prompts: [
    supabasePrompt,
    {
      id: 'p1',
      title: 'Doelgroepanalyse voor een sportclub',
      category: 'Sportmarketing',
      learningOutcomes: ['LU2', 'LU3'],
      role: 'Je bent een ervaren sportmarketeer met kennis van fanbeleving en data-analyse.',
      context: 'Een amateurvoetbalclub met 600 leden wil meer jonge supporters (16–25 jaar) naar thuiswedstrijden trekken.',
      task: 'Maak drie persona’s van jonge supporters met hun motivaties, drempels en favoriete kanalen.',
      output: 'Een tabel met per persona: naam, leeftijd, motivatie, drempel, kanaal en één concrete actie voor de club.',
      tools: ['ChatGPT', 'Claude'],
      tags: ['persona', 'fans', 'voetbal'],
    },
    {
      id: 'p2',
      title: 'Bronnen kritisch beoordelen',
      category: 'Onderzoek',
      learningOutcomes: ['LU3', 'LU4'],
      role: 'Je bent een kritische onderzoeksbegeleider op hbo-niveau.',
      context: 'Ik doe onderzoek naar de inzet van AI in sportmarketing en heb vijf bronnen verzameld.',
      task: 'Beoordeel elke bron op betrouwbaarheid, actualiteit en relevantie en leg uit waarom.',
      output: 'Per bron een score van 1–5 op elk criterium plus één zin toelichting en een eindadvies (gebruiken / niet gebruiken).',
      tools: ['Perplexity', 'Claude'],
      tags: ['bronnen', 'CRAAP', 'onderzoek'],
    },
    {
      id: 'p3',
      title: 'Wedstrijddata samenvatten',
      category: 'Data-analyse',
      learningOutcomes: ['LU1', 'LU3'],
      role: 'Je bent een data-analist bij een profvoetbalclub.',
      context: 'Ik heb een CSV met balbezit, schoten, passes en xG van de laatste tien wedstrijden.',
      task: 'Vind de drie belangrijkste trends en leg ze uit in begrijpelijke taal voor een trainer.',
      output: 'Drie korte bullets met trend, bewijs uit de data en een tactisch advies. Daarna een voorstel voor één grafiek.',
      tools: ['ChatGPT (Data Analyst)', 'Excel Copilot'],
      tags: ['xG', 'voetbal', 'visualisatie'],
    },
    {
      id: 'p4',
      title: 'Feedback op mijn pitch',
      category: 'Presenteren',
      learningOutcomes: ['LU5'],
      role: 'Je bent een strenge maar eerlijke jurylid bij een innovatiepitch.',
      context: 'Ik pitch in drie minuten een AI-tool die sportclubs helpt social-mediacontent te plannen.',
      task: 'Geef feedback op structuur, overtuigingskracht en onderbouwing. Stel ook drie kritische vragen.',
      output: 'Tops en tips in een lijst, gevolgd door drie jury-vragen.',
      tools: ['Claude'],
      tags: ['pitch', 'feedback'],
    },
  ],
  research: structuredClone(researchContent),
  extraResearch: [structuredClone(aiEthicsResearch), structuredClone(targetCoachToets), structuredClone(beroepsrolOnderzoek)],
  roadmap: [
    {
      id: 'r1',
      title: 'Minor Future-proof met AI! succesvol afronden',
      type: 'Doel',
      description: 'Alle leeruitkomsten aantoonbaar behalen met een sterk sprintportfolio.',
      planning: 'Sep 2026 – Jan 2027',
      progress: 25,
      priority: 'Hoog',
    },
    {
      id: 'r2',
      title: 'Onderzoek AI in sportmarketing',
      type: 'Project',
      description: 'Mijn onderzoek naar AI in marketing, sponsoring en fan-engagement verder uitwerken en onderbouwen met bronnen.',
      planning: 'Okt – Dec 2026',
      progress: 15,
      priority: 'Hoog',
    },
    { ...youngOnesRoadmapItem },
    {
      id: 'r4',
      title: 'Netwerk opbouwen in de sportindustrie',
      type: 'Doel',
      description: 'Tien gesprekken voeren met mensen die werken in sportmarketing of sportdata.',
      planning: 'Doorlopend',
      progress: 30,
      priority: 'Laag',
    },
  ],
  sprints: [
    {
      id: 'sprint-1',
      number: 1,
      period: '31 aug – 11 sep 2026',
      status: 'Afgerond',
      ...sprint1Content,
      userStories: sprint1Planning.map((u) => ({ ...structuredClone(u), done: true })),
      evidence: [],
    },
    {
      id: 'sprint-2',
      number: 2,
      period: '14 – 25 sep 2026',
      status: 'Afgerond',
      ...sprint2Content,
      userStories: [...sprint2Planning, youngOnesStory].map((u) => ({ ...structuredClone(u), done: true })),
      evidence: [],
    },
    {
      id: 'sprint-3',
      number: 3,
      period: '28 sep – 9 okt 2026',
      status: 'Afgerond',
      ...sprint3Content,
      userStories: structuredClone(sprint3Planning),
      evidence: [],
    },
    {
      id: 'sprint-4',
      number: 4,
      period: '12 – 30 okt 2026',
      status: 'Afgerond',
      ...sprint4Content,
      userStories: structuredClone(sprint4Planning),
      evidence: [],
    },
    {
      id: 'sprint-5',
      number: 5,
      period: '2 – 13 nov 2026',
      status: 'Afgerond',
      ...sprint5Content,
      userStories: structuredClone(sprint5Planning),
      evidence: [],
    },
    {
      id: 'sprint-6',
      number: 6,
      period: '16 – 27 nov 2026',
      status: 'Afgerond',
      ...sprint6Content,
      userStories: structuredClone(sprint6Planning),
      evidence: [],
    },
    {
      id: 'sprint-7',
      number: 7,
      period: '30 nov – 11 dec 2026',
      status: 'Afgerond',
      ...sprint7Content,
      userStories: structuredClone(sprint7Planning),
      evidence: [],
    },
    plannedSprint(8, 'Nog te plannen', '14 dec 2026 – 22 jan 2027', ''),
  ],
}
