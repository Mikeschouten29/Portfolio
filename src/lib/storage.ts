import {
  aiEthicsResearch,
  beroepsrolOnderzoek,
  caseStepLabels,
  minorLearningOutcomes,
  posterLink,
  posterPdfLink,
  researchVisual,
  researchContent,
  sampleData,
  sprint1Content,
  sprint1Planning,
  sprint2Content,
  sprint2Planning,
  sprint3Content,
  sprint3Planning,
  sprint4Content,
  sprint4Planning,
  sprint5Content,
  sprint5Planning,
  sprint6Content,
  sprint6Planning,
  sprint7Content,
  sprint7Planning,
  secondBrainLinks,
  kloonLinks,
  playlistLink,
  storyLearned,
  supabasePrompt,
  targetCoachLink,
  n8nWorkflowLink,
  youngOnesRoadmapItem,
  youngOnesStory,
  targetCoachToets,
} from '../data/sampleData'
import type { PortfolioData, UserStory } from '../types'

export const STORAGE_KEY = 'portfolio-mike-schouten:v1'
export const DATA_VERSION = 41

export function isPortfolioData(value: unknown): value is PortfolioData {
  if (!value || typeof value !== 'object') return false
  const v = value as Record<string, unknown>
  return (
    typeof v.profile === 'object' &&
    v.profile !== null &&
    Array.isArray(v.learningOutcomes) &&
    Array.isArray(v.prompts) &&
    typeof v.research === 'object' &&
    v.research !== null &&
    Array.isArray(v.roadmap) &&
    Array.isArray(v.sprints)
  )
}

/** Brengt oudere opgeslagen of geïmporteerde data naar de huidige structuur. */
export function migrate(data: PortfolioData): PortfolioData {
  const d = structuredClone(data) as PortfolioData & { showGrow?: unknown }
  const oldVersion = d.version ?? 1

  d.extraResearch ??= []

  for (const sprint of d.sprints) {
    sprint.nextSteps ??= ''
    sprint.takeaways ??= { learned: '', feedback: '', next: '' }
    sprint.userStories = sprint.userStories.map((u) => {
      const p = u as Partial<UserStory>
      return {
        ...u,
        type: p.type ?? 'US',
        qualityCriteria: p.qualityCriteria ?? [],
        learned: p.learned ?? '',
        evidence: p.evidence ?? [],
      }
    })
  }

  if (oldVersion < 2) {
    // v2: de planning van sprint 2 vervangt de oude voorbeeld-stories; Show & Grow-lijst vervalt.
    const sprint2 = d.sprints.find((s) => s.number === 2)
    const onlySampleStories = sprint2?.userStories.every((u) => u.id.startsWith('s2-us'))
    if (sprint2 && onlySampleStories) sprint2.userStories = structuredClone(sprint2Planning)
    delete d.showGrow
  }

  if (oldVersion < 3) {
    // v3: echte contactgegevens, alleen als de voorbeeldwaarden nog niet zijn aangepast.
    const p = d.profile
    if (p.email === 'naam@voorbeeld.nl') p.email = sampleData.profile.email
    if (p.phone === '+31 6 00000000') p.phone = sampleData.profile.phone
    if (p.linkedin === 'https://www.linkedin.com/in/') p.linkedin = sampleData.profile.linkedin
  }

  if (oldVersion < 4) {
    // v4: planning sprint 1 (US, RS, LS), opleiding Sportkunde en de minornaam "Future-proof met AI!".
    const sprint1 = d.sprints.find((s) => s.number === 1)
    if (sprint1?.userStories.every((u) => u.id.startsWith('s1-us'))) sprint1.userStories = structuredClone(sprint1Planning)

    const p = d.profile
    if (p.education === 'Sport, Management & Ondernemen (hbo)') p.education = sampleData.profile.education
    if (p.role === 'Student sport & data · AI-ontdekker') p.role = sampleData.profile.role
    if (p.minor === 'Futureproof met AI!') p.minor = sampleData.profile.minor
    p.intro = p.intro.replace('minor Futureproof met AI!', 'minor Future-proof met AI!')
    for (const r of d.roadmap) r.title = r.title.replace('Minor Futureproof met AI!', 'Minor Future-proof met AI!')
  }

  if (oldVersion < 5 && d.profile.school === 'Hogeschool — pas aan naar jouw school') {
    // v5: school ingevuld.
    d.profile.school = sampleData.profile.school
  }

  if (oldVersion < 6 && !d.prompts.some((p) => p.id === supabasePrompt.id)) {
    // v6: prompt voor de Supabase-koppeling bovenaan de Prompt Library.
    d.prompts.unshift(structuredClone(supabasePrompt))
  }

  if (oldVersion < 7) {
    // v7: Supabase-prompt in eenvoudigere, eigen woorden, alleen als de eerste versie nog ongewijzigd is.
    const i = d.prompts.findIndex((p) => p.id === supabasePrompt.id)
    if (i >= 0 && d.prompts[i].role.startsWith('Je bent een ervaren full-stack developer en een geduldige docent')) {
      d.prompts[i] = structuredClone(supabasePrompt)
    }
  }

  if (oldVersion < 8) {
    // v8: sprint 2 volgens het sprintformulier en de echte leeruitkomsten van de minor.
    // Alleen velden die nog de oude voorbeeldtekst bevatten worden vervangen.
    const s2 = d.sprints.find((s) => s.number === 2)
    if (s2) {
      const c = sprint2Content
      if (s2.title === 'Prompting in de sport') s2.title = c.title
      if (s2.goal === 'Een eigen promptbibliotheek bouwen voor sportmarketingvraagstukken.') s2.goal = c.goal
      if (s2.feedback === 'Energieke pitch. Werk aan minder tekst op je slides.') s2.feedback = c.feedback
      if (s2.selfEvaluation.startsWith('Het schrijven van prompts gaat steeds beter')) s2.selfEvaluation = c.selfEvaluation
      if (!s2.reflection.trim()) s2.reflection = c.reflection
      if (!s2.nextSteps.trim()) s2.nextSteps = c.nextSteps
      if (s2.showGrow === 'Pitch “Data als twaalfde man”.') s2.showGrow = c.showGrow
      const oldScores = [55, 50, 20, 25, 45]
      const ids = ['LU1', 'LU2', 'LU3', 'LU4', 'LU5'] as const
      if (ids.every((id, i) => s2.learningOutcomes[id]?.score === oldScores[i] && !s2.learningOutcomes[id]?.note)) {
        s2.learningOutcomes = structuredClone(c.learningOutcomes)
      }
      if (!s2.userStories.some((u) => u.id === youngOnesStory.id)) s2.userStories.push(structuredClone(youngOnesStory))
    }
    if (d.learningOutcomes[0]?.title === 'AI-geletterdheid') d.learningOutcomes = structuredClone(minorLearningOutcomes)
  }

  if (oldVersion < 9) {
    // v9: 'Wat ik heb geleerd' bij de Young Ones-story, alleen als het nog leeg is.
    const story = d.sprints.find((s) => s.number === 2)?.userStories.find((u) => u.id === youngOnesStory.id)
    if (story && !story.learned.trim()) story.learned = youngOnesStory.learned
  }

  if (oldVersion < 10) {
    // v10: korte, concrete 'Wat ik heb geleerd' per story van sprint 1 en 2.
    // Vervangt alleen lege velden of de eerdere, lange Young Ones-tekst.
    const oldLong = 'Ik heb geleerd hoe ik met AI een eigen webapp bouw'
    for (const sprint of d.sprints) {
      for (const story of sprint.userStories) {
        const text = storyLearned[story.id]
        if (text && (!story.learned.trim() || story.learned.startsWith(oldLong))) story.learned = text
      }
    }
  }

  if (oldVersion < 11) {
    // v11: sprint 1 volgens het sprintformulier, sprint 1 en 2 afgerond, echt onderzoek en roadmap,
    // en neutrale titels voor de nog niet geplande sprints. Alleen voorbeeldteksten worden vervangen.
    const s1 = d.sprints.find((s) => s.number === 1)
    if (s1) {
      const c = sprint1Content
      if (s1.title === 'Kick-off & AI-basis') s1.title = c.title
      if (s1.goal === 'Kennismaken met generatieve AI en een persoonlijk leerplan opstellen.') s1.goal = c.goal
      if (s1.feedback.startsWith('Goede start. Maak je leerdoelen')) s1.feedback = c.feedback
      if (s1.selfEvaluation.startsWith('Ik heb veel geleerd over hoe AI werkt')) s1.selfEvaluation = c.selfEvaluation
      if (s1.reflection.startsWith('AI is geen zoekmachine')) s1.reflection = c.reflection
      if (!s1.nextSteps.trim()) s1.nextSteps = c.nextSteps
      if (s1.showGrow === 'Leerplan gepresenteerd aan de groep.') s1.showGrow = c.showGrow
      if (s1.learningOutcomes.LU1?.score === 40 && s1.learningOutcomes.LU2?.score === 20) s1.learningOutcomes = structuredClone(c.learningOutcomes)
      s1.evidence = s1.evidence.filter((e) => !e.url.includes('example.com'))
      s1.status = 'Afgerond'
      for (const u of s1.userStories) if (u.id.startsWith('s1-plan-')) u.done = true
    }

    const s2 = d.sprints.find((s) => s.number === 2)
    if (s2) {
      if (s2.reflection.startsWith('Website & huisstijl: ik heb geleerd')) s2.reflection = sprint2Content.reflection
      s2.status = 'Afgerond'
      for (const u of s2.userStories) if (u.id.startsWith('s2-plan-')) u.done = true
    }

    const placeholders: Record<number, string> = {
      3: 'Onderzoeksopzet',
      4: 'Data verzamelen',
      5: 'Prototype bouwen',
      6: 'Testen & ethiek',
      7: 'Resultaten & advies',
      8: 'Eindpresentatie',
    }
    for (const s of d.sprints) {
      if (placeholders[s.number] && s.title === placeholders[s.number]) {
        s.title = 'Nog te plannen'
        s.goal = ''
      }
    }

    if (d.research.question.startsWith('Hoe kunnen Nederlandse amateursportclubs')) d.research = structuredClone(researchContent)

    for (const r of d.roadmap) {
      if (r.id === 'r1' && r.progress === 20) r.progress = 25
      if (r.description === 'Onderzoek afronden en de resultaten presenteren aan een sportclub.') {
        r.description = 'Mijn onderzoek naar AI in marketing, sponsoring en fan-engagement verder uitwerken en onderbouwen met bronnen.'
      }
    }
    const r3 = d.roadmap.findIndex((r) => r.title === 'AI-contentplanner doorontwikkelen')
    if (r3 >= 0) d.roadmap[r3] = { ...youngOnesRoadmapItem }
  }

  if (oldVersion < 12) {
    // v12: behaalde leeruitkomsten als 'behaald' (100) i.p.v. 60%, en korte 'Wat neem ik mee'-teksten voor de Show & Grow.
    const same = (s: (typeof d.sprints)[number], scores: number[]) =>
      (['LU1', 'LU2', 'LU3', 'LU4', 'LU5'] as const).every((id, i) => (s.learningOutcomes[id]?.score ?? 0) === scores[i])
    const s1 = d.sprints.find((s) => s.number === 1)
    if (s1 && same(s1, [60, 0, 0, 60, 60])) s1.learningOutcomes = structuredClone(sprint1Content.learningOutcomes)
    const s2 = d.sprints.find((s) => s.number === 2)
    if (s2 && same(s2, [0, 60, 0, 60, 60])) s2.learningOutcomes = structuredClone(sprint2Content.learningOutcomes)
    const empty = (t: { learned: string; feedback: string; next: string }) => !t.learned.trim() && !t.feedback.trim() && !t.next.trim()
    if (s1 && empty(s1.takeaways)) s1.takeaways = structuredClone(sprint1Content.takeaways)
    if (s2 && empty(s2.takeaways)) s2.takeaways = structuredClone(sprint2Content.takeaways)
  }

  if (oldVersion < 13) {
    // v13: minimaal aantal voldoendes per leeruitkomst en de officiële namen uit de minor.
    const oldTitles = ['AI-impact op de beroepspraktijk', 'Praktijkgerichte AI-oplossing', 'Ethiek & verantwoord AI-gebruik', 'AI-tools & technieken', 'Zelfstandig & zelfsturend werken']
    d.learningOutcomes = d.learningOutcomes.map((lo) => {
      const official = minorLearningOutcomes.find((m) => m.id === lo.id)
      if (!official) return lo
      const next = { ...lo, required: lo.required ?? official.required }
      if (oldTitles.includes(lo.title)) Object.assign(next, { title: official.title, description: official.description })
      return next
    })
  }

  if (oldVersion < 14) {
    // v14: sprint 3 volgens het sprintformulier, alleen als die nog leeg ("Nog te plannen") is.
    const s3 = d.sprints.find((s) => s.number === 3)
    const untouched = s3 && s3.title === 'Nog te plannen' && s3.userStories.every((u) => u.id === 's3-us1')
    if (s3 && untouched) {
      Object.assign(s3, structuredClone(sprint3Content))
      s3.status = 'Afgerond'
      s3.userStories = structuredClone(sprint3Planning)
    }
  }

  if (oldVersion < 15) {
    // v15: bewijslink van TargetCoach bij de TargetCoach-story van sprint 3.
    const story = d.sprints.find((s) => s.number === 3)?.userStories.find((u) => u.id === 's3-plan-ls1')
    if (story && !story.evidence.some((e) => e.url === targetCoachLink.url)) story.evidence.push({ ...targetCoachLink })
  }

  if (oldVersion < 16) {
    // v16: link naar de n8n-workflow bij de nieuwsbrief-story van sprint 3.
    const story = d.sprints.find((s) => s.number === 3)?.userStories.find((u) => u.id === 's3-plan-us1')
    if (story && !story.evidence.some((e) => e.url === n8nWorkflowLink.url)) story.evidence.push({ ...n8nWorkflowLink })
  }

  if (oldVersion < 17 && !d.extraResearch.some((r) => r.title === aiEthicsResearch.title || r.title === 'Verantwoord AI-gebruik in sportmarketing')) {
    // v17: Onderzoek 2 (verantwoord AI-gebruik in sportmarketing) als concept op de onderzoekspagina.
    d.extraResearch.push(structuredClone(aiEthicsResearch))
  }

  if (oldVersion < 18) {
    // v18: Onderzoek 2 verbreed van sportmarketing naar de sport in het algemeen (vijf werkvelden).
    const i = d.extraResearch.findIndex((r) => r.title === 'Verantwoord AI-gebruik in sportmarketing' && r.status === 'Concept')
    if (i >= 0) d.extraResearch[i] = structuredClone(aiEthicsResearch)
  }

  if (oldVersion < 19) {
    // v19: Onderzoek 2 in de ik-vorm, met wetenschappelijke bronnen, praktijkvoorbeelden en een infographic.
    const i = d.extraResearch.findIndex((r) => r.title === aiEthicsResearch.title && r.results[0]?.startsWith('Prestatiesport en coaching: clubs voorspellen'))
    if (i >= 0) d.extraResearch[i] = structuredClone(aiEthicsResearch)
  }

  if (oldVersion < 20) {
    // v20: Onderzoek 2 op niveau: casus Brøndby IF, toetsingskader, ethische afweging, aanbevelingen per partij en conclusie.
    const i = d.extraResearch.findIndex((r) => r.title === aiEthicsResearch.title && r.method.startsWith('Ik heb een literatuuronderzoek gedaan. Eerst heb ik'))
    if (i >= 0) d.extraResearch[i] = structuredClone(aiEthicsResearch)
  }

  if (oldVersion < 21) {
    // v21: Onderzoek 2 korter en overzichtelijker (In het kort, korte antwoorden per stap).
    const i = d.extraResearch.findIndex((r) => r.title === aiEthicsResearch.title && r.method.startsWith('Ik heb een literatuuronderzoek gedaan in twee delen'))
    if (i >= 0) d.extraResearch[i] = structuredClone(aiEthicsResearch)
  }

  if (oldVersion < 22) {
    // v22: visuele presentatie (weinig tekst, met spiekbriefje) voor Onderzoek 2.
    const r = d.extraResearch.find((x) => x.title === aiEthicsResearch.title)
    if (r && !r.visual) {
      r.visual = structuredClone(researchVisual)
      r.caseStudy?.steps.forEach((step, i) => {
        step.label ??= caseStepLabels[i]
      })
    }
  }

  if (oldVersion < 23) {
    // v23: kort hulpzinnetje onder elke dia van de visuele presentatie.
    const r = d.extraResearch.find((x) => x.title === aiEthicsResearch.title)
    if (r?.visual && !r.visual.captions) r.visual.captions = structuredClone(researchVisual.captions)
  }

  if (oldVersion < 24) {
    // v24: spiekbriefje weg, iets langere uitleg onder elke dia.
    const r = d.extraResearch.find((x) => x.title === aiEthicsResearch.title)
    if (r?.visual) {
      delete (r.visual as { notes?: unknown }).notes
      if (!r.visual.captions || r.visual.captions.vraag?.startsWith('AI zit overal in de sport.')) {
        r.visual.captions = structuredClone(researchVisual.captions)
      }
    }
  }

  if (oldVersion < 25) {
    // v25: mijn standpunt in het verslag, bij "In het kort" en onder de conclusie-dia.
    const r = d.extraResearch.find((x) => x.title === aiEthicsResearch.title)
    if (r) {
      if (!r.ownPosition?.trim()) r.ownPosition = aiEthicsResearch.ownPosition
      const standpunt = aiEthicsResearch.tldr?.at(-1)
      if (r.tldr && standpunt && !r.tldr.some((t) => t.startsWith('Mijn standpunt'))) r.tldr.push(standpunt)
      const caps = r.visual?.captions
      if (caps && caps.conclusie === 'AI is in de sport een hulpmiddel, geen beslisser. Met deze vier regels kan het verantwoord, maar de mens blijft verantwoordelijk.') caps.conclusie = researchVisual.captions?.conclusie ?? caps.conclusie
    }
  }

  if (oldVersion < 26) {
    // v26: visuele presentatie uitgebreid (voorbeelden, waarom per advies, dia met mijn standpunt).
    const v = d.extraResearch.find((x) => x.title === aiEthicsResearch.title)?.visual
    if (v) {
      for (const w of v.werkvelden) {
        const src = researchVisual.werkvelden.find((x) => x.name === w.name)
        w.example ??= src?.example
        w.issue ??= src?.issue
      }
      for (const a of v.advice) {
        const src = researchVisual.advice.find((x) => x.text === a.text)
        a.why ??= src?.why
        a.theme ??= src?.theme
      }
      v.standpunt ??= structuredClone(researchVisual.standpunt)
      if (v.captions) {
        v.captions.standpunt ??= researchVisual.captions?.standpunt ?? ''
        if (v.captions.conclusie === 'AI is in de sport een hulpmiddel, geen beslisser. Mijn standpunt: gezichtsherkenning mag alleen onder strenge voorwaarden, omdat privacy voor mij het zwaarst weegt en een mens moet beslissen.') v.captions.conclusie = researchVisual.captions?.conclusie ?? ''
      }
    }
  }

  if (oldVersion < 27) {
    // v27: correctie Brøndby IF (een medewerker controleert elke match, maar dat is geen voorwaarde)
    // en de visuele presentatie als één doorlopend verhaal met brugvragen.
    const r = d.extraResearch.find((x) => x.title === aiEthicsResearch.title)
    if (r) {
      const swap = (text: string | undefined, from: string, to: string) => (text === from ? to : text?.replace(from, to))
      r.tldr = r.tldr?.map((t) => swap(t, "Casus Brøndby IF: gezichtsherkenning bij het stadion mag in Denemarken onder strenge voorwaarden, maar er moet een mens meekijken. In Nederland zou het waarschijnlijk niet mogen.", "Casus Brøndby IF: gezichtsherkenning bij het stadion mag in Denemarken onder strenge voorwaarden. Een medewerker controleert elke match, maar dat is geen vaste voorwaarde. In Nederland zou het waarschijnlijk niet mogen.") ?? t)
      const step = r.caseStudy?.steps[2]
      if (step) {
        step.short = swap(step.short, "Ja, en er kijkt geen mens mee", "Ja, menselijke controle niet vastgelegd")
        step.finding = swap(step.finding, "Een menselijke controle voordat iemand de toegang wordt geweigerd, staat niet in de voorwaarden van 2019.", "Volgens de leverancier controleert een medewerker in de controlekamer elke match voordat de stewards worden ingeschakeld (i-PRO, z.d.). Dat is goed, maar het staat niet als voorwaarde in de vergunning van 2019, en er zijn geen eisen gesteld tegen foute matches (EDRi, 2019). Onder de AI-verordening moet dat toezicht vastgelegd en aantoonbaar zijn.") ?? step.finding
      }
      if (r.caseStudy) r.caseStudy.conclusion = swap(r.caseStudy.conclusion, "Voor de AI-verordening zijn er twee aandachtspunten: er moet een mens meekijken voordat iemand wordt geweigerd, en er moet een bezwaarprocedure komen.", "Voor de AI-verordening zijn er twee aandachtspunten: de menselijke controle die in de praktijk gebeurt, moet vastgelegd en aantoonbaar worden, en er moet een bezwaarprocedure komen.") ?? r.caseStudy.conclusion
      for (const e of r.ethics ?? []) e.assessment = swap(e.assessment, "Het systeem geeft een match, maar nergens staat dat een steward die controleert voordat iemand wordt geweigerd. Zo beslist in feite de AI.", "Volgens de leverancier controleert een medewerker elke match voordat een steward ingrijpt. Dat is goed, maar het staat niet als voorwaarde in de vergunning, dus het is niet gegarandeerd.") ?? e.assessment
      for (const rec of r.recommendations ?? []) rec.action = swap(rec.action, "Laat een steward elke match controleren voordat iemand de toegang wordt geweigerd.", "Leg vast dat een medewerker elke match controleert voordat iemand de toegang wordt geweigerd, en laat zien dat dit ook echt gebeurt.") ?? rec.action
      for (const src of aiEthicsResearch.sources) {
        if (!r.sources.some((x) => x.id === src.id)) r.sources.push(structuredClone(src))
      }
      const v = r.visual
      if (v) {
        if (v.standpunt) v.standpunt.points = v.standpunt.points.map((p) => (p === "Een steward beslist altijd, niet de AI" ? "Een mens beslist altijd, niet de AI" : p))
        if (!v.captions || v.captions.vraag?.startsWith('AI wordt in de hele sport gebruikt')) v.captions = structuredClone(researchVisual.captions)
        v.bridges ??= structuredClone(researchVisual.bridges)
      }
    }
  }

  if (oldVersion < 28) {
    // v28: sprint 4 volgens het sprintformulier, alleen als die nog leeg ("Nog te plannen") is.
    const s4 = d.sprints.find((s) => s.number === 4)
    const untouched = s4 && s4.title === 'Nog te plannen' && s4.userStories.every((u) => u.id === 's4-us1')
    if (s4 && untouched) {
      Object.assign(s4, structuredClone(sprint4Content))
      s4.status = 'Afgerond'
      s4.userStories = structuredClone(sprint4Planning)
    }
  }

  if (oldVersion < 29) {
    // v29: bewijslinks van de AI-kloon en de AI-playlisttool bij sprint 4.
    const s4 = d.sprints.find((s) => s.number === 4)
    const add = (storyId: string, links: { id: string; label: string; url: string }[]) => {
      const story = s4?.userStories.find((u) => u.id === storyId)
      for (const link of links) {
        if (story && !story.evidence.some((e) => e.url === link.url)) story.evidence.push({ ...link })
      }
    }
    add('s4-plan-us1', kloonLinks)
    add('s4-plan-us2', [playlistLink])
  }

  if (oldVersion < 30) {
    // v30: stap 6 (grondslag) en 7 (DPIA) in makkelijke woorden, met het moeilijke woord erbij.
    const steps = d.extraResearch.find((x) => x.title === aiEthicsResearch.title)?.caseStudy?.steps
    const fresh = aiEthicsResearch.caseStudy?.steps
    if (steps && fresh) {
      for (const [i, [oldLabel, newLabel]] of [[5, ['Grondslag', 'Grondslag (goede reden)']], [6, ['DPIA', 'DPIA (risicocheck vooraf)']]] as const) {
        if (!steps[i]) continue
        if (steps[i].label === oldLabel) steps[i].label = newLabel
        if (steps[i].short === (i === 5 ? 'Ja, een zwaarwegend belang' : 'Ja')) steps[i].short = fresh[i].short
      }
    }
  }

  if (oldVersion < 31 && !d.extraResearch.some((r) => r.toets === 'targetcoach')) {
    // v31: Onderzoek 3, TargetCoach getoetst aan de AI-verordening, de AVG en op bias (LU3).
    d.extraResearch.push(structuredClone(targetCoachToets))
  }

  if (oldVersion < 32) {
    // v32: sprint 5 volgens het sprintformulier, alleen als die nog leeg ("Nog te plannen") is.
    const s5 = d.sprints.find((s) => s.number === 5)
    const untouched = s5 && s5.title === 'Nog te plannen' && s5.userStories.every((u) => u.id === 's5-us1')
    if (s5 && untouched) {
      Object.assign(s5, structuredClone(sprint5Content))
      s5.status = 'Afgerond'
      s5.userStories = structuredClone(sprint5Planning)
    }
  }

  if (oldVersion < 33) {
    // v33: poster als bewijs en "wat ik heb geleerd" bij de poster-story van sprint 5.
    const story = d.sprints.find((s) => s.number === 5)?.userStories.find((u) => u.id === 's5-plan-ls2')
    const fresh = sprint5Planning.find((u) => u.id === 's5-plan-ls2')
    if (story && fresh) {
      if (!story.learned.trim()) story.learned = fresh.learned
      if (!story.evidence.some((e) => e.url === posterLink.url)) story.evidence.push({ ...posterLink })
    }
  }

  if (oldVersion < 34) {
    // v34: de poster opent als afbeelding (werkt op elk apparaat); de pdf blijft erbij om te printen.
    const story = d.sprints.find((s) => s.number === 5)?.userStories.find((u) => u.id === 's5-plan-ls2')
    if (story) {
      const first = story.evidence.find((e) => e.id === posterLink.id)
      if (!first) story.evidence.unshift({ ...posterLink })
      else if (first.url === posterPdfLink.url) Object.assign(first, posterLink)
      if (!story.evidence.some((e) => e.url === posterPdfLink.url)) story.evidence.push({ ...posterPdfLink })
    }
  }

  if (oldVersion < 35) {
    // v35: sprint 5 haalt ook LU4 (AI-tools en technieken) behaald, met argumentatie.
    const s5 = d.sprints.find((s) => s.number === 5)
    const fresh = sprint5Content
    if (s5 && s5.learningOutcomes.LU4.score < 100) {
      s5.learningOutcomes.LU4 = { ...fresh.learningOutcomes.LU4 }
      const oud = 'LU4 · AI-tools & technieken: - (niet in deze sprint)'
      const nieuw = fresh.selfEvaluation.split('\n\n').find((r) => r.startsWith('LU4 ·'))
      if (nieuw && s5.selfEvaluation.includes(oud)) s5.selfEvaluation = s5.selfEvaluation.replace(oud, nieuw)
    }
  }

  if (oldVersion < 36) {
    // v36: sprint 6 volgens het sprintformulier, alleen als die nog leeg ("Nog te plannen") is.
    const s6 = d.sprints.find((s) => s.number === 6)
    const untouched = s6 && s6.title === 'Nog te plannen' && s6.userStories.every((u) => u.id === 's6-us1')
    if (s6 && untouched) {
      Object.assign(s6, structuredClone(sprint6Content))
      s6.status = 'Afgerond'
      s6.userStories = structuredClone(sprint6Planning)
    }
  }

  if (oldVersion < 37) {
    // v37: schermafbeeldingen van de Second Brain als bewijs bij de Second Brain-story van sprint 6.
    const story = d.sprints.find((s) => s.number === 6)?.userStories.find((u) => u.id === 's6-plan-rs1')
    if (story) {
      for (const link of secondBrainLinks) {
        if (!story.evidence.some((e) => e.url === link.url)) story.evidence.push({ ...link })
      }
    }
  }

  if (oldVersion < 38 && !d.extraResearch.some((r) => r.title === beroepsrolOnderzoek.title)) {
    // v38: Onderzoek 4, AI-impact op mijn beroepsrol. Alleen toevoegen, er wordt niets overschreven.
    d.extraResearch.push(structuredClone(beroepsrolOnderzoek))
  }

  if (oldVersion < 39) {
    // v39: sprint 7 volgens het sprintformulier, alleen als die nog leeg ("Nog te plannen") is.
    const s7 = d.sprints.find((s) => s.number === 7)
    const untouched = s7 && s7.title === 'Nog te plannen' && s7.userStories.every((u) => u.id === 's7-us1')
    if (s7 && untouched) {
      Object.assign(s7, structuredClone(sprint7Content))
      s7.status = 'Afgerond'
      s7.userStories = structuredClone(sprint7Planning)
    }
  }

  if (oldVersion < 40) {
    // v40: sprint 7 loopt van 3 tot 17 december (alleen als de periode nog de oude standaard is).
    const s7 = d.sprints.find((s) => s.number === 7)
    if (s7 && s7.period === '30 nov – 11 dec 2026') s7.period = '3 – 17 dec 2026'
  }

  if (oldVersion < 41) {
    // v41: periodes van de sprints volgens de semesterplanning (alleen als de periode nog de oude standaard is).
    const perioden: Record<number, [string, string]> = {
      1: ['31 aug – 11 sep 2026', '3 – 17 sep 2026'],
      2: ['14 – 25 sep 2026', '17 sep – 1 okt 2026'],
      3: ['28 sep – 9 okt 2026', '1 – 15 okt 2026'],
      4: ['12 – 30 okt 2026', '15 okt – 5 nov 2026'],
      5: ['2 – 13 nov 2026', '5 – 19 nov 2026'],
      6: ['16 – 27 nov 2026', '19 nov – 3 dec 2026'],
      8: ['14 dec 2026 – 22 jan 2027', '17 dec 2026 – 14 jan 2027'],
    }
    for (const s of d.sprints) {
      const p = perioden[s.number]
      if (p && s.period === p[0]) s.period = p[1]
    }
  }

  d.version = DATA_VERSION
  return d
}

export function loadData(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (isPortfolioData(parsed)) return migrate(parsed)
    }
  } catch {
    // Opslag niet beschikbaar of beschadigd: val terug op voorbeelddata.
  }
  return structuredClone(sampleData)
}

export function saveData(data: PortfolioData): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}

export function downloadJson(data: PortfolioData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `portfolio-mike-schouten-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export async function readJsonFile(file: File): Promise<PortfolioData> {
  const parsed: unknown = JSON.parse(await file.text())
  if (!isPortfolioData(parsed)) {
    throw new Error('Dit bestand heeft niet de juiste portfolio-structuur.')
  }
  return migrate(parsed)
}
