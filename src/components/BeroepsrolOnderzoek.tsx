import {
  Activity,
  ArrowRight,
  BookOpen,
  Briefcase,
  CircleCheck,
  Compass,
  Cpu,
  ExternalLink,
  FileText,
  Flag,
  GitBranch,
  Globe,
  Info,
  Layers,
  Lightbulb,
  Lock,
  MessageSquareText,
  RefreshCw,
  Rocket,
  Search,
  Shield,
  Target,
  TrendingUp,
  User,
  Users,
  Wrench,
  X,
  Zap,
  Code,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { cn } from '../lib/utils'
import type { Research } from '../types'
import { Expandable } from './Expandable'
import { SourceList } from './SourceList'
import { Badge, Card, Reveal } from './ui'

/* Onderzoek 4: AI-impact op mijn beroepsrol, als interactief overzicht.
   De inhoud komt uit mijn eigen onderzoekspagina en staat hier vast (niet in de bewerkbare data),
   zodat hypotheses en "nog niet gedaan" niet per ongeluk veranderen. */

type Accent = 'lime' | 'data' | 'flame' | 'danger'

const accent: Record<Accent, { text: string; box: string; solid: string; dot: string; bar: string }> = {
  lime: { text: 'text-lime', box: 'border-lime/40 bg-lime/10', solid: 'bg-lime text-lime-dark', dot: 'bg-lime', bar: 'bg-lime' },
  data: { text: 'text-data', box: 'border-data/40 bg-data/10', solid: 'bg-data text-bg', dot: 'bg-data', bar: 'bg-data' },
  flame: { text: 'text-flame', box: 'border-flame/40 bg-flame/10', solid: 'bg-flame text-bg', dot: 'bg-flame', bar: 'bg-flame' },
  danger: { text: 'text-danger', box: 'border-danger/40 bg-danger/10', solid: 'bg-danger text-bg', dot: 'bg-danger', bar: 'bg-danger' },
}

/* ---------- Kleine bouwstenen ---------- */

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'rounded-lg border px-3.5 py-1.5 text-sm transition-colors',
        active ? 'border-lime bg-lime font-semibold text-lime-dark' : 'border-line text-muted hover:border-lime/50 hover:text-ink',
      )}
    >
      {children}
    </button>
  )
}

function Dots({ n, of = 5, tone }: { n: number; of?: number; tone: Accent }) {
  return (
    <span className="inline-flex gap-1" aria-hidden>
      {Array.from({ length: of }, (_, i) => (
        <i key={i} className={cn('size-2.5 rounded-full', i < n ? accent[tone].dot : 'bg-line')} />
      ))}
    </span>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-3 font-mono text-[11px] tracking-wider text-muted uppercase">{children}</p>
}

function IconBadge({ icon: Icon, tone, className }: { icon: LucideIcon; tone: Accent; className?: string }) {
  return (
    <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-xl', accent[tone].solid, className)}>
      <Icon className="size-5" aria-hidden />
    </span>
  )
}

function Bron({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-xs text-muted">{children}</p>
}

/* ---------- 1. Over mij ---------- */

const eigenschappen: { naam: string; pct: number; tone: Accent; uitleg: string }[] = [
  { naam: 'Bouwen en creëren', pct: 37, tone: 'data', uitleg: 'Ik maak graag iets dat echt gebruikt wordt, zoals mijn app voor mijn belastingaangifte. Past bij rollen waarin ik oplossingen bouw.' },
  { naam: 'Organiseren en structuur', pct: 30, tone: 'lime', uitleg: 'Ik hou van overzicht en een goed ingericht proces, zoals mijn portfolio als logboek. Past bij procesverbetering.' },
  { naam: 'Ondernemen en initiatief', pct: 16, tone: 'flame', uitleg: 'Ik zie kansen en wil iets neerzetten. Past bij een eigen onderneming of productontwikkeling.' },
  { naam: 'Uitzoeken en leren', pct: 9, tone: 'data', uitleg: 'Nieuwe dingen uitzoeken vind ik leuk, maar het is niet mijn hoofdmotor.' },
  { naam: 'Cijfers en analyse', pct: 5, tone: 'flame', uitleg: 'Data-analyse trekt me weinig, daarom past een pure analistenrol minder bij mij.' },
  { naam: 'Mensen en begeleiden', pct: 3, tone: 'danger', uitleg: 'Werken met mensen en kinderen op de groep scoort laag. Een rol op de achtergrond past beter.' },
]

const waarden: { naam: string; icon: LucideIcon; tone: Accent }[] = [
  { naam: 'Zekerheid en vrijheid', icon: Shield, tone: 'data' },
  { naam: 'Goed verdienen', icon: TrendingUp, tone: 'flame' },
  { naam: 'Leren', icon: BookOpen, tone: 'lime' },
  { naam: 'Impact maken', icon: Globe, tone: 'data' },
]

function OverMij() {
  const [sel, setSel] = useState(0)
  const gekozen = eigenschappen[sel]
  return (
    <div className="space-y-8">
      <p className="max-w-3xl text-ink/90">Mijn profiel komt uit een zelfgemaakte vragenlijst van 27 meerkeuzevragen. Klik op een balk voor uitleg.</p>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <ul className="space-y-1.5" aria-label="Mijn profiel in percentages">
          {eigenschappen.map((e, i) => (
            <li key={e.naam}>
              <button
                type="button"
                aria-pressed={sel === i}
                onClick={() => setSel(i)}
                className={cn(
                  'grid w-full grid-cols-[minmax(8rem,12rem)_1fr_3rem] items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors',
                  sel === i ? accent[e.tone].box : 'border-transparent hover:bg-surface-2',
                )}
              >
                <span className="text-sm text-ink">{e.naam}</span>
                <span className="h-3 overflow-hidden rounded-full bg-line">
                  <span className={cn('block h-full rounded-full transition-all duration-500', accent[e.tone].bar)} style={{ width: `${e.pct}%` }} />
                </span>
                <span className="text-right font-mono text-sm">{e.pct}%</span>
              </button>
            </li>
          ))}
        </ul>
        <div className={cn('flex flex-col justify-center rounded-2xl border p-5', accent[gekozen.tone].box)} aria-live="polite">
          <p className={cn('font-display text-2xl font-bold uppercase', accent[gekozen.tone].text)}>
            {gekozen.naam} ({gekozen.pct}%)
          </p>
          <p className="mt-2 text-ink/90">{gekozen.uitleg}</p>
        </div>
      </div>
      <div>
        <Label>Mijn waarden, in volgorde</Label>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {waarden.map((w, i) => (
            <li key={w.naam} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4">
              <IconBadge icon={w.icon} tone={w.tone} />
              <span className="min-w-0 flex-1 font-medium text-ink">{w.naam}</span>
              <span className="font-display text-3xl font-bold text-muted/60">{i + 1}</span>
            </li>
          ))}
        </ol>
        <Bron>Een indicatie op basis van eigen antwoorden, geen wetenschappelijke test.</Bron>
      </div>
    </div>
  )
}

/* ---------- 2. Mijn beroepsrol ---------- */

const rollen: { titel: string; tag: string; icon: LucideIcon; tone: Accent; uitleg: string; fit: number; waarom: string; minder: string }[] = [
  { titel: 'AI-bouwer en procesautomatiseerder', tag: 'Gekozen', icon: Wrench, tone: 'lime', uitleg: 'Werkprocessen verbeteren door workflows en kleine apps te bouwen.', fit: 5, waarom: 'past bij bouwen en structuur, mijn twee sterkste kanten.', minder: 'in sport en opvang is er zelden een aparte functie voor.' },
  { titel: 'Product owner in de sporttech', tag: 'Overwogen', icon: Flag, tone: 'data', uitleg: 'Bepalen wat er voor een sporttool gebouwd wordt.', fit: 4, waarom: 'combineert bouwen, ondernemen en sport.', minder: 'vraagt vaak ervaring, en ik wil zelf ook bouwen.' },
  { titel: 'Procesverbeteraar in een sportorganisatie', tag: 'Overwogen', icon: Activity, tone: 'flame', uitleg: 'Werkprocessen in kaart brengen en slimmer inrichten.', fit: 3, waarom: 'past bij organiseren en structuur.', minder: 'minder zelf bouwen, meer overleg en gesprekken.' },
]

const WAARDEN = ['Zekerheid en vrijheid', 'Goed verdienen', 'Leren', 'Impact maken']

interface Scores {
  w: number[]
  a: number[]
  b: number[]
}

const voorbeelden: { id: string; label: string; sc: Scores }[] = [
  { id: 'mijn', label: 'Mijn scores', sc: { w: [5, 4, 3, 2], a: [4, 4, 4, 4], b: [3, 5, 4, 5] } },
  { id: 'voorzichtig', label: 'Voorbeeld: voorzichtiger over eigen route', sc: { w: [5, 4, 3, 2], a: [4, 4, 4, 4], b: [3, 3, 4, 4] } },
  { id: 'gelijk', label: 'Alle gewichten gelijk', sc: { w: [3, 3, 3, 3], a: [4, 4, 4, 4], b: [3, 5, 4, 5] } },
]

const komma = (n: number) => n.toFixed(1).replace('.', ',')

function MijnRol() {
  const [preset, setPreset] = useState<string | null>('mijn')
  const [sc, setSc] = useState<Scores>(voorbeelden[0].sc)
  const totaal = sc.w.reduce((x, y) => x + y, 0)
  const a = sc.w.reduce((s, w, i) => s + w * sc.a[i], 0) / totaal
  const b = sc.w.reduce((s, w, i) => s + w * sc.b[i], 0) / totaal
  const verschil = Math.abs(a - b)
  const bericht =
    verschil < 0.15
      ? 'Praktisch gelijk: de vergelijking kiest niet voor mij.'
      : `${a > b ? 'In dienst' : 'Eigen route'} komt hoger uit, met ${komma(verschil)} punt verschil. Dat blijft een eigen inschatting.`

  const zet = (k: keyof Scores, i: number, waarde: number) => {
    setPreset(null)
    setSc((prev) => ({ ...prev, [k]: prev[k].map((v, j) => (j === i ? waarde : v)) }))
  }

  const manieren: { id: 'a' | 'b'; naam: string; tag: string; icon: LucideIcon; tone: Accent; score: number }[] = [
    { id: 'a', naam: 'Bij een organisatie of bureau', tag: 'In dienst', icon: Briefcase, tone: 'lime', score: a },
    { id: 'b', naam: 'Eigen onderneming of product', tag: 'Eigen route', icon: Rocket, tone: 'flame', score: b },
  ]

  return (
    <div className="space-y-8">
      <div>
        <Label>Welke rollen heb ik overwogen?</Label>
        <ul className="grid gap-3 md:grid-cols-3">
          {rollen.map((r) => (
            <li key={r.titel} className={cn('flex flex-col gap-2 rounded-2xl border p-4', r.tag === 'Gekozen' ? accent[r.tone].box : 'border-line bg-surface')}>
              <div className="flex items-center justify-between gap-2">
                <IconBadge icon={r.icon} tone={r.tone} />
                <Badge tone={r.tag === 'Gekozen' ? 'lime' : 'neutral'}>{r.tag}</Badge>
              </div>
              <p className="font-display text-xl leading-tight font-bold uppercase">{r.titel}</p>
              <p className="text-sm text-muted">{r.uitleg}</p>
              <div className="flex items-center gap-2 text-xs text-muted">
                <Dots n={r.fit} tone={r.tone} /> past bij mij: {r.fit}/5
              </div>
              <p className="text-sm text-ink/90">
                <strong>Waarom:</strong> {r.waarom}
                <br />
                <strong>Minder:</strong> {r.minder}
              </p>
            </li>
          ))}
        </ul>
        <Bron>De bolletjes zijn mijn eigen inschatting hoe goed de rol bij mijn profiel past. De rol met de beste pasvorm heb ik uitgewerkt in dit portfolio.</Bron>
      </div>

      <div className="flex items-start gap-4 rounded-2xl border border-lime/40 bg-lime/10 p-5">
        <IconBadge icon={Wrench} tone="lime" className="size-14 rounded-2xl" />
        <div>
          <Badge tone="lime">De rol die ik onderzoek</Badge>
          <p className="mt-2 font-display text-2xl leading-tight font-bold uppercase">AI-bouwer en procesautomatiseerder in een sport- of opvangorganisatie</p>
          <p className="mt-1 text-sm text-ink/90">Iemand die werkprocessen analyseert en verbetert door AI-tools, workflows en kleine apps te bouwen, te laten werken en te beheren.</p>
        </div>
      </div>

      <div>
        <Label>Twee manieren om deze rol in te vullen</Label>
        <ul className="grid gap-4 sm:grid-cols-2" aria-live="polite">
          {manieren.map((m) => {
            const wint = m.id === 'a' ? a > b + 0.049 : b > a + 0.049
            return (
              <li key={m.id} className={cn('rounded-2xl border-2 p-5 transition-colors', wint ? accent[m.tone].box : 'border-line bg-surface')}>
                <div className="flex items-center gap-3">
                  <IconBadge icon={m.icon} tone={m.tone} />
                  <Badge tone={m.tone === 'lime' ? 'lime' : 'flame'}>{m.tag}</Badge>
                </div>
                <p className="mt-3 font-display text-xl font-bold uppercase">{m.naam}</p>
                <p className={cn('mt-1 font-display text-6xl leading-none font-extrabold', accent[m.tone].text)}>{komma(m.score)}</p>
                <p className="text-sm text-muted">van 5, gewogen op mijn waarden</p>
                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-line">
                  <div className={cn('h-full rounded-full transition-all', accent[m.tone].bar)} style={{ width: `${(m.score / 5) * 100}%` }} />
                </div>
              </li>
            )
          })}
        </ul>
        <p className="mt-3 text-sm text-ink/90">{bericht}</p>
      </div>

      <Expandable title="Zelf doorrekenen" teaser="Verschuif de scores en kijk of de uitkomst omdraait">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {voorbeelden.map((v) => (
              <Chip
                key={v.id}
                active={preset === v.id}
                onClick={() => {
                  setPreset(v.id)
                  setSc(structuredClone(v.sc))
                }}
              >
                {v.label}
              </Chip>
            ))}
          </div>
          <div className="space-y-3">
            {WAARDEN.map((naam, i) => (
              <div key={naam} className="grid gap-2 rounded-xl border border-line p-3 sm:grid-cols-[minmax(0,1fr)_repeat(3,minmax(0,1fr))] sm:items-center">
                <p className="font-medium text-ink">{naam}</p>
                {([
                  ['w', 'Gewicht'],
                  ['a', 'In dienst'],
                  ['b', 'Eigen route'],
                ] as const).map(([k, titel]) => (
                  <label key={k} className="flex items-center gap-2 text-xs text-muted">
                    <span className="w-16 shrink-0">{titel}</span>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={sc[k][i]}
                      onChange={(e) => zet(k, i, Number(e.target.value))}
                      aria-label={`${naam}: ${titel}`}
                      className="min-w-0 flex-1 accent-lime"
                    />
                    <span className="w-4 text-right font-mono text-sm text-ink">{sc[k][i]}</span>
                  </label>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Expandable>

      <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5">
        <CircleCheck className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden />
        <p className="text-ink/90">
          <strong>Conclusie tot nu toe:</strong> het verschil is te klein om op te kiezen, en één score kan de uitkomst omdraaien. Een eigen route scoort bij mij een 5 op verdienen en impact, wat een best-case kan zijn. Eerst in dienst en daarnaast bouwen past bij mijn waarden.{' '}
          <Badge tone="flame">Nog te toetsen</Badge>
        </p>
      </div>
    </div>
  )
}

/* ---------- 3. Banen ---------- */

type Richting = 'b' | 'p' | 'o'
type Niveau = 'start' | 'groei' | 'eigen'

const richtingen: Record<Richting, { naam: string; uitleg: string; tone: Accent }> = {
  b: { naam: 'Bouwen en automatiseren', uitleg: 'Rollen waarin ik zelf workflows, koppelingen en kleine tools maak. Hier past mijn profiel het best bij (bouwen en creëren, 37%).', tone: 'lime' },
  p: { naam: 'Processen en producten', uitleg: 'Rollen die bepalen wat er verbeterd of gebouwd wordt en dat bewaken. Past bij mijn kant van structuur en organiseren (30%).', tone: 'data' },
  o: { naam: 'Adviseren en ondernemen', uitleg: 'Rollen waarin ik anderen help of voor mezelf begin. Past bij mijn ondernemende kant (16%), maar met minder zekerheid.', tone: 'flame' },
}

const niveaus: Record<Niveau, string> = { start: 'Starten', groei: 'Groeirol', eigen: 'Eigen route' }

const banen: { r: Richting; n: Niveau; icon: LucideIcon; titel: string; fit: number; wat: string; werk: string[]; ai: string; vraagt: string }[] = [
  { r: 'b', n: 'start', icon: Code, titel: 'AI & Automation Specialist', fit: 5, wat: 'Bouwt AI-workflows en automatiseert repetitieve processen binnen een organisatie.', werk: ['Processen uitzoeken die veel handwerk kosten', 'Workflows bouwen in tools als n8n of Make', 'Testen, beheren en verbeteren'], ai: 'De tools worden slimmer en sneller. Het zwaartepunt verschuift naar bepalen wat zinvol is om te automatiseren.', vraagt: 'Logisch denken, no-code tools, uitleggen aan collega’s.' },
  { r: 'b', n: 'start', icon: GitBranch, titel: 'Low/No-code AI Specialist', fit: 5, wat: 'Koppelt tools zonder zwaar programmeren en leert collega’s ermee werken.', werk: ['Tools aan elkaar koppelen', 'Collega’s trainen', 'Gebruik en veiligheid bewaken'], ai: 'AI-assistenten maken bouwen makkelijker, dus uitleg en goede keuzes tellen zwaarder.', vraagt: 'Goed uitleggen, geduld, kennis van de AVG.' },
  { r: 'b', n: 'groei', icon: Cpu, titel: 'AI Automation Engineer', fit: 4, wat: 'Bouwt grotere en betrouwbaardere automatiseringen voor complexe processen.', werk: ['Systemen aan elkaar koppelen', 'Foutafhandeling en monitoring inrichten', 'Samenwerken met ontwikkelaars'], ai: 'AI schrijft veel code mee. Controleren en betrouwbaar houden wordt het echte werk.', vraagt: 'Technisch dieper dan een specialist, meestal meer ervaring.' },
  { r: 'p', n: 'start', icon: Layers, titel: 'Functioneel beheerder', fit: 3, wat: 'Beheert digitale systemen en online processen en helpt gebruikers.', werk: ['Wijzigingen doorvoeren en testen', 'Vragen van gebruikers oplossen', 'Systemen laten aansluiten op de werkwijze'], ai: 'Eenvoudige meldingen en handleidingen kan AI overnemen. De koppeling met de praktijk blijft mensenwerk.', vraagt: 'Systemen begrijpen, geduld, structuur.' },
  { r: 'p', n: 'start', icon: RefreshCw, titel: 'Procesverbeteraar', fit: 3, wat: 'Brengt werkprocessen in kaart en ontwerpt hoe het slimmer kan.', werk: ['Processen in kaart brengen', 'Knelpunten vinden', 'Verbeteringen invoeren en volgen'], ai: 'AI helpt met structureren en analyseren. Luisteren naar hoe mensen echt werken blijft mijn rol.', vraagt: 'Analyseren, gesprekken voeren, overzicht houden.' },
  { r: 'p', n: 'groei', icon: Flag, titel: 'Junior product owner', fit: 4, wat: 'Bepaalt wat er voor een product of tool gebouwd wordt en in welke volgorde.', werk: ['Wensen ophalen bij gebruikers', 'Prioriteiten stellen', 'Samenwerken met bouwers'], ai: 'Bouwen gaat sneller, dus kiezen wat de moeite waard is wordt belangrijker.', vraagt: 'Prioriteren, communiceren, productdenken.' },
  { r: 'p', n: 'groei', icon: Activity, titel: 'Operations en digitalisering in de sport', fit: 3, wat: 'Verbetert werkprocessen en digitaliseert binnen een sportorganisatie.', werk: ['Projecten trekken', 'Systemen en werkwijzen professionaliseren', 'Afstemmen met bestuur en medewerkers'], ai: 'Administratie en planning kunnen deels automatisch. Keuzes voor de hele organisatie blijven mensenwerk.', vraagt: 'Overzicht, projectmatig werken, kennis van de sport.' },
  { r: 'o', n: 'groei', icon: Users, titel: 'AI-consultant', fit: 3, wat: 'Helpt organisaties kiezen waar ze AI wel en niet inzetten.', werk: ['De situatie analyseren', 'Advies en plan maken', 'De invoering begeleiden'], ai: 'Kennis wordt gemeengoed. De waarde zit in vertrouwen, context en begeleiding.', vraagt: 'Analyse, adviseren, veel gesprekken. Past minder bij mijn profiel.' },
  { r: 'o', n: 'eigen', icon: Wrench, titel: 'Freelance automatisering', fit: 4, wat: 'Zelf workflows en tools bouwen voor klanten, bijvoorbeeld sportclubs.', werk: ['Klanten vinden', 'Oplossingen bouwen en beheren', 'Afspraken en prijzen regelen'], ai: 'Bouwen kost minder tijd, dus de concurrentie groeit. Een duidelijke niche helpt.', vraagt: 'Ondernemen en verkopen, minder zekerheid. Dit is een eigen idee.' },
  { r: 'o', n: 'eigen', icon: Rocket, titel: 'Eigen sporttool', fit: 3, wat: 'Een eigen app of tool voor clubs ontwikkelen.', werk: ['Een probleem bij clubs kiezen', 'Een prototype maken en testen', 'Gebruikers en financiering zoeken'], ai: 'Een prototype maken gaat nu snel. Klanten vinden en vertrouwen winnen blijft het lastigst.', vraagt: 'Product bouwen, doorzetten, klanten vinden. Dit is een eigen idee.' },
]

const route: { titel: string; tekst: string; icon: LucideIcon; tone: Accent }[] = [
  { titel: 'Nu', tekst: 'Minor en afstudeerstage vanaf februari', icon: Flag, tone: 'lime' },
  { titel: 'Eerste baan', tekst: 'Junior automation- of AI-specialist, of een functie met AI-focus', icon: Briefcase, tone: 'data' },
  { titel: 'Groei', tekst: 'Product owner, automation lead of consultant', icon: TrendingUp, tone: 'data' },
  { titel: 'Eigen route', tekst: 'Eigen bureau of eigen product, naast of na mijn baan', icon: Rocket, tone: 'flame' },
]

function Banen() {
  const [filter, setFilter] = useState<'alle' | Richting>('alle')
  const [open, setOpen] = useState<string[]>([])
  const wissel = (titel: string) => setOpen((o) => (o.includes(titel) ? o.filter((t) => t !== titel) : [...o, titel]))
  const groepen = (Object.keys(richtingen) as Richting[]).filter((k) => filter === 'alle' || filter === k)

  return (
    <div className="space-y-8">
      <p className="max-w-3xl text-ink/90">Tien rollen in drie richtingen. Klik op een kaart voor het dagelijkse werk en hoe AI de rol verandert. De bolletjes zijn mijn eigen inschatting hoe goed de rol bij mijn profiel past.</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter op richting">
        <Chip active={filter === 'alle'} onClick={() => setFilter('alle')}>Alles</Chip>
        {(Object.keys(richtingen) as Richting[]).map((k) => (
          <Chip key={k} active={filter === k} onClick={() => setFilter(k)}>{richtingen[k].naam}</Chip>
        ))}
      </div>
      {groepen.map((k) => (
        <section key={k} aria-label={richtingen[k].naam}>
          <h3 className="flex items-center gap-3 font-display text-2xl font-bold uppercase">
            <span className={cn('h-6 w-2 rounded-sm', accent[richtingen[k].tone].bar)} aria-hidden /> {richtingen[k].naam}
          </h3>
          <p className="mt-1 mb-4 max-w-3xl text-sm text-muted">{richtingen[k].uitleg}</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {banen
              .filter((b) => b.r === k)
              .map((b) => {
                const isOpen = open.includes(b.titel)
                return (
                  <li key={b.titel}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => wissel(b.titel)}
                      className={cn(
                        'flex h-full w-full flex-col gap-2 rounded-2xl border p-4 text-left transition-colors',
                        isOpen ? accent[richtingen[k].tone].box : 'border-line bg-surface hover:border-lime/50',
                      )}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <IconBadge icon={b.icon} tone={richtingen[k].tone} />
                        <Badge tone="neutral">{niveaus[b.n]}</Badge>
                      </span>
                      <span className="font-display text-xl leading-tight font-bold uppercase">{b.titel}</span>
                      <span className="text-sm text-muted">{b.wat}</span>
                      <span className="flex items-center gap-2 text-xs text-muted">
                        <Dots n={b.fit} tone={richtingen[k].tone} /> past bij mij: {b.fit}/5
                      </span>
                      {isOpen ? (
                        <span className="mt-1 block space-y-3 border-t border-line/70 pt-3 text-sm text-ink/90">
                          <span className="block">
                            <span className="block font-mono text-[11px] tracking-wider text-muted uppercase">Dagelijks werk</span>
                            <span className="mt-1 block space-y-1">
                              {b.werk.map((w) => (
                                <span key={w} className="flex gap-2">
                                  <span className={cn('mt-2 size-1.5 shrink-0 rounded-full', accent[richtingen[k].tone].dot)} aria-hidden /> {w}
                                </span>
                              ))}
                            </span>
                          </span>
                          <span className="block">
                            <span className="block font-mono text-[11px] tracking-wider text-muted uppercase">Hoe AI de rol verandert</span>
                            {b.ai}
                          </span>
                          <span className="block">
                            <span className="block font-mono text-[11px] tracking-wider text-muted uppercase">Wat het vraagt</span>
                            {b.vraagt}
                          </span>
                        </span>
                      ) : (
                        <span className="mt-auto pt-1 font-mono text-[11px] tracking-wider text-lime uppercase">Klik voor meer</span>
                      )}
                    </button>
                  </li>
                )
              })}
          </ul>
        </section>
      ))}
      <Bron>Beschrijvingen in mijn eigen woorden, op basis van een eerste verkenning. Het zijn richtingen, geen actuele vacatures. De naam van een rol kan per organisatie anders zijn.</Bron>

      <div>
        <Label>Een mogelijke route (hypothese)</Label>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {route.map((s, i) => (
            <li key={s.titel} className="relative rounded-2xl border border-line bg-surface p-4">
              <div className="flex items-center gap-3">
                <IconBadge icon={s.icon} tone={s.tone} className="size-9 rounded-full" />
                <span className="font-display text-xl font-bold uppercase">{s.titel}</span>
                {i < route.length - 1 && <ArrowRight className="ml-auto size-4 shrink-0 text-muted max-lg:hidden" aria-hidden />}
              </div>
              <p className="mt-2 text-sm text-muted">{s.tekst}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

/* ---------- 4. Taken ---------- */

type Impact = 'hoog' | 'mid' | 'laag'

const impactTone: Record<Impact, Accent> = { hoog: 'danger', mid: 'flame', laag: 'lime' }

const taken: { titel: string; vat: string; impact: Impact; gauge: number; label: string; kans: string; mens: string; daarom: string }[] = [
  { titel: 'Processen in kaart brengen', vat: 'AI helpt structureren, mensen vertellen hoe het echt gaat', impact: 'mid', gauge: 3, label: 'Middel', kans: 'Sneller werkwijzen vastleggen en patronen zien', mens: 'Luisteren naar hoe mensen echt werken', daarom: 'Processen analyseren en vertalen naar eisen' },
  { titel: 'Oplossingen ontwerpen', vat: 'AI geeft ideeën, keuze en prioriteit blijven mensenwerk', impact: 'laag', gauge: 2, label: 'Laag-middel', kans: 'Meer varianten en voorbeelden binnen minuten', mens: 'Keuzes en prioriteiten bepalen', daarom: 'Processen analyseren en vertalen naar eisen' },
  { titel: 'Bouwen en koppelen', vat: 'AI schrijft code en workflows sneller, agents nemen werk over', impact: 'hoog', gauge: 5, label: 'Hoog', kans: 'Veel sneller een werkende oplossing bouwen', mens: 'Eisen goed formuleren en het resultaat beoordelen', daarom: 'Workflows en kleine apps bouwen met AI en no-code' },
  { titel: 'Teksten en communicatie', vat: 'AI schrijft concepten, mens controleert toon en juistheid', impact: 'hoog', gauge: 4, label: 'Hoog', kans: 'Conceptberichten aan ouders en leden automatisch maken', mens: 'Toon, juistheid en persoonlijk contact', daarom: 'AI-uitkomsten controleren en grenzen kennen' },
  { titel: 'Kwaliteit toetsen', vat: 'Wordt belangrijker, niet minder', impact: 'laag', gauge: 1, label: 'Laag', kans: 'Hulp bij het opsporen van fouten', mens: 'Oordelen of iets klopt en veilig is', daarom: 'AI-uitkomsten controleren en grenzen kennen' },
  { titel: 'Privacy en regels bewaken', vat: 'AI vergroot het risico, toetsing blijft nodig', impact: 'laag', gauge: 1, label: 'Laag', kans: 'Hulp bij het nalopen van regels', mens: 'Verantwoordelijkheid nemen en toetsen aan AVG en AI-verordening', daarom: 'AVG en AI-verordening toetsen' },
  { titel: 'Collega’s begeleiden', vat: 'Uitleg kan ondersteund worden, draagvlak blijft mensenwerk', impact: 'laag', gauge: 2, label: 'Laag-middel', kans: 'Handleidingen en uitleg sneller maken', mens: 'Vertrouwen en draagvlak opbouwen', daarom: 'Collega’s laten werken met een oplossing en die beheren' },
  { titel: 'Beheren en verbeteren', vat: 'Deels automatiseerbaar, vraagt toezicht', impact: 'mid', gauge: 3, label: 'Middel', kans: 'Meldingen en onderhoud deels automatiseren', mens: 'Toezicht houden en bijsturen', daarom: 'Waarde aantonen: effectiviteit, efficiëntie, kosten' },
]

const aantalPerImpact = (i: Impact) => taken.filter((t) => t.impact === i).length

function Gauge({ n, tone }: { n: number; tone: Accent }) {
  return (
    <span className="inline-flex gap-1" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} className={cn('h-2 w-4 rounded-full', i < n ? accent[tone].bar : 'bg-line')} />
      ))}
    </span>
  )
}

function Taken() {
  const [filter, setFilter] = useState<'alle' | Impact>('alle')
  const [open, setOpen] = useState<string | null>(null)
  const zichtbaar = taken.filter((t) => filter === 'alle' || t.impact === filter)
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Badge tone="flame">Hypothese, nog te toetsen</Badge>
        <p className="text-sm text-muted">Acht taken, beoordeeld op hoe sterk AI ingrijpt. Klik op een taak voor meer.</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter op impact">
        {([
          ['alle', 'Alle taken'],
          ['hoog', 'Hoge impact'],
          ['mid', 'Middel'],
          ['laag', 'Lage impact'],
        ] as const).map(([k, naam]) => (
          <Chip key={k} active={filter === k} onClick={() => setFilter(k)}>{naam}</Chip>
        ))}
      </div>
      <div>
        <div className="flex h-3.5 overflow-hidden rounded-full" aria-hidden>
          {(['hoog', 'mid', 'laag'] as Impact[]).map((i) => (
            <span key={i} className={cn('block h-full', accent[impactTone[i]].bar)} style={{ flex: aantalPerImpact(i) }} />
          ))}
        </div>
        <p className="mt-1.5 text-sm text-muted">
          {aantalPerImpact('hoog')} taken met hoge impact, {aantalPerImpact('mid')} met middel, {aantalPerImpact('laag')} met lage impact.
        </p>
      </div>
      <ul className="space-y-2">
        {zichtbaar.map((t) => {
          const isOpen = open === t.titel
          return (
            <li key={t.titel}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : t.titel)}
                className={cn('w-full rounded-xl border p-4 text-left transition-colors', isOpen ? accent[impactTone[t.impact]].box : 'border-line bg-surface hover:border-lime/50')}
              >
                <span className="grid gap-2 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)_9.5rem] sm:items-start">
                  <span className="font-medium text-ink">{t.titel}</span>
                  <span className="text-sm text-muted">{t.vat}</span>
                  <span>
                    <Gauge n={t.gauge} tone={impactTone[t.impact]} />
                    <span className="mt-1 block font-mono text-[11px] tracking-wider text-muted uppercase">AI-impact: {t.label}</span>
                  </span>
                </span>
                {isOpen && (
                  <span className="mt-3 grid gap-2 sm:grid-cols-3">
                    <span className="block rounded-lg border border-lime/30 bg-lime/10 p-3 text-sm text-ink">
                      <strong>Kans:</strong> {t.kans}
                    </span>
                    <span className="block rounded-lg border border-flame/30 bg-flame/10 p-3 text-sm text-ink">
                      <strong>Blijft menselijk:</strong> {t.mens}
                    </span>
                    <span className="block rounded-lg border border-data/30 bg-data/10 p-3 text-sm text-ink">
                      <strong>Daarom ontwikkel ik:</strong> {t.daarom}
                    </span>
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
      <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5">
        <Lightbulb className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden />
        <p className="text-ink/90">
          <strong>Kernidee:</strong> AI maakt bouwen goedkoper en sneller. De waarde van de rol verschuift van kunnen bouwen naar weten wat je moet bouwen, goed controleren en het in gebruik houden.
        </p>
      </div>
    </div>
  )
}

/* ---------- 5. Kansen ---------- */

const kansen: { icon: LucideIcon; titel: string; tekst: string; bron: string; tone: Accent }[] = [
  { icon: Users, titel: 'Betrokkenheid van leden en ouders', tekst: 'Clubs willen hier vooral hulp bij. AI kan communicatie persoonlijker en sneller maken.', bron: 'Uit Mulier-onderzoek', tone: 'lime' },
  { icon: Activity, titel: 'Vrijwilligers', tekst: 'Het vinden en behouden van vrijwilligers is een knelpunt. Slimme planning en communicatie kunnen helpen.', bron: 'Hypothese op basis van Mulier', tone: 'data' },
  { icon: FileText, titel: 'Administratie in de opvang', tekst: 'AI wordt hier het vaakst voor genoemd, bijvoorbeeld voor verslagen en tekst.', bron: 'Uit sectorbronnen', tone: 'flame' },
  { icon: Layers, titel: 'Data en dashboards in de sport', tekst: 'NOC*NSF bouwt aan een gedeelde data-infrastructuur voor bonden.', bron: 'Uit NOC*NSF-notitie', tone: 'data' },
]

const ideeen: { icon: LucideIcon; titel: string; tekst: string; tone: Accent }[] = [
  { icon: MessageSquareText, titel: 'Berichten-assistent', tekst: 'Concepten voor berichten aan ouders en leden, die een mens nakijkt.', tone: 'flame' },
  { icon: RefreshCw, titel: 'Planningshulp', tekst: 'Slimmer plannen van activiteiten, vrijwilligers of roosters.', tone: 'lime' },
  { icon: FileText, titel: 'Verslagen-opzet', tekst: 'Aantekeningen omzetten in nette verslagen, zonder de professional te vervangen.', tone: 'data' },
]

function Kansen() {
  return (
    <div className="space-y-8">
      <p className="max-w-3xl text-ink/90">Plekken in sport en opvang waar AI iets kan oplossen, en wat ik daarmee zou kunnen bouwen.</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {kansen.map((k) => (
          <li key={k.titel} className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-4">
            <IconBadge icon={k.icon} tone={k.tone} />
            <p className="font-medium text-ink">{k.titel}</p>
            <p className="text-sm text-muted">{k.tekst}</p>
            <Badge tone="neutral" className="self-start">{k.bron}</Badge>
          </li>
        ))}
      </ul>
      <div>
        <Label>Wat ik hiermee zou kunnen bouwen</Label>
        <p className="mb-3 text-sm text-muted">Mijn eigen ideeën, nog niet getest.</p>
        <ul className="grid gap-3 sm:grid-cols-3">
          {ideeen.map((i) => (
            <li key={i.titel} className="rounded-2xl border border-dashed border-line bg-surface p-4">
              <div className="flex items-center justify-between gap-2">
                <IconBadge icon={i.icon} tone={i.tone} />
                <Badge tone="flame">Idee</Badge>
              </div>
              <p className="mt-3 font-medium text-ink">{i.titel}</p>
              <p className="text-sm text-muted">{i.tekst}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ---------- 6. Onderzoek ---------- */

const methoden: { icon: LucideIcon; titel: string; tekst: string; tone: Accent }[] = [
  { icon: FileText, titel: 'Vragenlijst over mezelf', tekst: '27 meerkeuzevragen, waaruit mijn profiel en voorkeuren kwamen.', tone: 'flame' },
  { icon: BookOpen, titel: 'Bronnen over sport en opvang', tekst: 'Onderzoek, nieuws en sectorbronnen over AI, innovatie en regels.', tone: 'data' },
  { icon: Briefcase, titel: 'Rollen en functies', tekst: 'Beschrijvingen van rollen in deze richting, om te zien wat ze inhouden.', tone: 'lime' },
]

const feiten: { icon: LucideIcon; groot: string; tekst: string; punten: string[]; bronnen: { naam: string; url: string }[]; tone: Accent }[] = [
  {
    icon: Activity,
    groot: '6,3',
    tekst: 'gemiddelde innovatiescore van sportorganisaties (uit 10), clubs het laagst',
    punten: ['Hogere innovatie hangt samen met beter behoud van deelnemers en vrijwilligers (samenhang, geen bewezen oorzaak)', 'Clubs willen vooral hulp bij betrokkenheid van leden en ouders'],
    bronnen: [
      { naam: 'UvA/Mulier', url: 'https://www.uva.nl/en/news/2026/sport-innovation-needs-investment-in-people-and-collaboration' },
      { naam: 'NOC*NSF', url: 'https://cdn.nocnsf.nl/media/mwhg1ckm/2509-kennissessie-ai.pdf' },
    ],
    tone: 'lime',
  },
  {
    icon: User,
    groot: 'Admin',
    tekst: 'waar AI in de kinderopvang vooral voor genoemd wordt',
    punten: ['Het oordeel over de ontwikkeling van een kind blijft bij de professional', 'Technologie kan de werkdruk verlagen, maar ook verhogen als de invoering slecht gaat'],
    bronnen: [
      { naam: 'Kinderopvangtotaal', url: 'https://www.kinderopvangtotaal.nl/kunstmatige-intelligentie-in-de-kinderopvang-eng-of-onmisbaar/' },
      { naam: 'Kinderopvang Werkt', url: 'https://www.kinderopvang-werkt.nl/werk-anders-organiseren/hulpmiddel-of-hindernis-de-invloed-van-technologie-in-kinderopvang' },
    ],
    tone: 'data',
  },
  {
    icon: Lock,
    groot: 'AVG',
    tekst: 'kinderen krijgen extra bescherming, medische gegevens zijn bijzonder',
    punten: ['Een externe AI-leverancier vraagt waarschijnlijk een verwerkersovereenkomst', 'De AP waarschuwt voor datalekken door gratis AI-chatbots op de werkvloer'],
    bronnen: [
      { naam: 'Legiscope', url: 'https://www.legiscope.com/blog/avg-kinderopvang.html' },
      { naam: 'Dutch IT Channel', url: 'https://www.dutchitchannel.nl/news/721439/toezichthouder-waarschuwt-voor-risicos-bij-gebruik-ai-chatbots-op-werkvloer' },
    ],
    tone: 'flame',
  },
]

function OnderzoekInhoud({ methode }: { methode: string }) {
  return (
    <div className="space-y-8">
      <div>
        <Label>Hoe ik onderzocht</Label>
        <p className="mb-3 max-w-3xl text-sm text-ink/90">{methode}</p>
        <ul className="grid gap-3 sm:grid-cols-3">
          {methoden.map((m) => (
            <li key={m.titel} className="rounded-2xl border border-line bg-surface p-4">
              <IconBadge icon={m.icon} tone={m.tone} />
              <p className="mt-3 font-medium text-ink">{m.titel}</p>
              <p className="text-sm text-muted">{m.tekst}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Label>Wat ik zie in sport en opvang</Label>
        <ul className="grid gap-3 lg:grid-cols-3">
          {feiten.map((f) => (
            <li key={f.groot} className="flex flex-col gap-2 rounded-2xl border border-line bg-surface p-4">
              <div className="flex items-center gap-3">
                <IconBadge icon={f.icon} tone={f.tone} />
                <span className={cn('font-display text-4xl font-extrabold', accent[f.tone].text)}>{f.groot}</span>
              </div>
              <p className="text-sm text-muted">{f.tekst}</p>
              <ul className="space-y-1.5 text-sm text-ink/90">
                {f.punten.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className={cn('mt-2 size-1.5 shrink-0 rounded-full', accent[f.tone].dot)} aria-hidden /> {p}
                  </li>
                ))}
              </ul>
              <p className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-2 text-xs">
                {f.bronnen.map((b) => (
                  <a key={b.url} href={b.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-data hover:text-lime">
                    {b.naam} <ExternalLink className="size-3" aria-hidden />
                    <span className="sr-only">(opent in nieuw tabblad)</span>
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Label>Wat dit betekent voor mijn richting</Label>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-lime/40 bg-lime/10 p-4">
            <Badge tone="lime">Wat al speelt</Badge>
            <p className="mt-2 font-medium text-ink">Bouw- en automatiseringsrollen bij bureaus en bedrijven</p>
            <ul className="mt-2 space-y-1 text-sm text-ink/90">
              <li>Workflows bouwen en repetitieve processen automatiseren</li>
              <li>Tools als n8n, Make, Zapier, Power Automate en Copilot Studio</li>
              <li>Kennis van AVG en AI-regels wordt steeds belangrijker</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-flame/40 bg-flame/10 p-4">
            <Badge tone="flame">In sport en opvang</Badge>
            <p className="mt-2 font-medium text-ink">Meestal onderdeel van een bredere functie</p>
            <ul className="mt-2 space-y-1 text-sm text-ink/90">
              <li>Digitalisering zit vaak in operations, beheer of productrollen</li>
              <li>Een aparte functie met deze naam kom ik daar zelden tegen</li>
            </ul>
            <p className="mt-2 text-xs text-muted">Een eerste verkenning, geen volledig beeld.</p>
          </div>
        </div>
        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-line bg-surface p-4">
          <CircleCheck className="mt-0.5 size-5 shrink-0 text-lime" aria-hidden />
          <p className="text-ink/90">
            <strong>Betekenis:</strong> de rol is realistisch, maar in de sport waarschijnlijk onderdeel van een bredere functie. Ik zie haar daarom als een rol binnen een organisatie met een AI-focus.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ---------- 7. Vaardigheden ---------- */

const vaardigheden: { icon: LucideIcon; titel: string; uit: string; tone: Accent }[] = [
  { icon: Layers, titel: 'Processen analyseren en vertalen naar eisen', uit: 'Processen in kaart brengen en Oplossingen ontwerpen', tone: 'data' },
  { icon: Code, titel: 'Workflows en kleine apps bouwen met AI en no-code', uit: 'Bouwen en koppelen (hoge impact)', tone: 'flame' },
  { icon: CircleCheck, titel: 'AI-uitkomsten controleren en grenzen kennen', uit: 'Teksten en communicatie en Kwaliteit toetsen', tone: 'lime' },
  { icon: Shield, titel: 'AVG en AI-verordening toetsen', uit: 'Privacy en regels bewaken', tone: 'data' },
  { icon: TrendingUp, titel: 'Waarde aantonen: effectiviteit, efficiëntie, kosten', uit: 'Beheren en verbeteren', tone: 'flame' },
  { icon: Users, titel: 'Collega’s laten werken met een oplossing en die beheren', uit: 'Collega’s begeleiden', tone: 'danger' },
]

type Stand = 'Gedaan' | 'Bezig' | 'Nog niet'
const standTone: Record<Stand, Accent> = { Gedaan: 'lime', Bezig: 'flame', 'Nog niet': 'danger' }

const bewijs: { skill: string; stand: Stand; deed: string; stap: string }[] = [
  { skill: 'Processen analyseren', stand: 'Bezig', deed: 'Dit onderzoek: vragenlijst, taakanalyse en vergelijking van rollen.', stap: 'Tijdens mijn stage één echt proces in kaart brengen.' },
  { skill: 'Bouwen met AI en no-code', stand: 'Gedaan', deed: 'Een app voor mijn klussen met automatische belastingberekening, een dobbelspel en dit portfolio.', stap: 'Eén workflow bouwen in n8n of Make.' },
  { skill: 'AI-uitkomsten controleren', stand: 'Bezig', deed: 'Voorstellen van AI afgewezen of bijgestuurd (zie Mijn AI-gebruik).', stap: 'Een vaste controlelijst maken voor AI-uitkomsten.' },
  { skill: 'AVG en AI-verordening', stand: 'Bezig', deed: 'Bronnen gelezen over de AVG, kinderen en AI-chatbots op de werkvloer.', stap: 'Een eigen toepassing toetsen, zonder echte persoonsgegevens.' },
  { skill: 'Waarde aantonen', stand: 'Nog niet', deed: 'Nog niets.', stap: 'Meten hoeveel tijd een automatisering scheelt.' },
  { skill: 'Collega’s meenemen', stand: 'Nog niet', deed: 'Nog niets.', stap: 'Tijdens mijn stage uitleg geven bij een oplossing.' },
]

function Vaardigheden() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-line border-l-4 border-l-lime bg-surface p-5">
        <Badge tone="flame">Voorlopig</Badge>
        <p className="mt-2 text-ink/90">
          Mijn richting is een rol als <strong>AI-bouwer en procesautomatiseerder</strong>, in dienst of als eigen ondernemer. De definitieve keuze maak ik na mijn proefprojecten.
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {vaardigheden.map((v, i) => (
          <li key={v.titel} className="relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-line bg-surface p-4">
            <span className="absolute top-1 right-3 font-display text-5xl font-extrabold text-muted/20" aria-hidden>{i + 1}</span>
            <IconBadge icon={v.icon} tone={v.tone} />
            <p className="relative font-medium text-ink">{v.titel}</p>
            <p className="text-xs text-muted">Volgt uit taak: {v.uit}</p>
          </li>
        ))}
      </ul>
      <div>
        <Label>Tools in deze richting</Label>
        <ul className="flex flex-wrap gap-2">
          {['n8n', 'Make', 'Zapier', 'Power Automate', 'Copilot Studio'].map((t) => (
            <li key={t} className="rounded-lg border border-data/40 bg-data/10 px-3.5 py-1.5 font-mono text-sm text-ink">{t}</li>
          ))}
        </ul>
        <Bron>Veelgenoemd in functies in deze richting.</Bron>
      </div>
      <div>
        <Label>Bewijs van mijn ontwikkeling</Label>
        <ul className="space-y-2">
          {bewijs.map((b) => (
            <li key={b.skill} className="grid gap-2 rounded-xl border border-line bg-surface p-4 md:grid-cols-[minmax(0,1.1fr)_6.5rem_minmax(0,1.5fr)_minmax(0,1.5fr)] md:items-start">
              <span className="font-medium text-ink">{b.skill}</span>
              <span><Badge tone={standTone[b.stand]}>{b.stand}</Badge></span>
              <span className="text-sm text-ink/90">
                <span className="block font-mono text-[11px] tracking-wider text-muted uppercase">Wat ik al deed</span>
                {b.deed}
              </span>
              <span className="text-sm text-ink/90">
                <span className="block font-mono text-[11px] tracking-wider text-muted uppercase">Mijn volgende stap</span>
                {b.stap}
              </span>
            </li>
          ))}
        </ul>
        <Bron>De stand zet ik zelf bij als ik iets nieuws heb gedaan.</Bron>
      </div>
    </div>
  )
}

/* ---------- 8. Mijn AI-gebruik ---------- */

function AiGebruik() {
  return (
    <div className="space-y-6">
      <p className="max-w-3xl text-ink/90">Een deel van het zoeken en de eerste opzetten deed AI. De keuzes en het oordeel zijn van mij.</p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-flame/40 bg-flame/10 p-5">
          <div className="mb-3 flex items-center gap-3">
            <IconBadge icon={Cpu} tone="flame" />
            <h3 className="font-display text-xl font-bold uppercase">Wat ik aan AI overliet</h3>
          </div>
          <ul className="space-y-1.5 text-sm text-ink/90">
            <li>Zoeken en samenvatten van bronnen</li>
            <li>Eerste opzet van de vragenlijst, de vergelijking en de taakanalyse</li>
            <li>Voorstellen voor structuur en opmaak van dit portfolio</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-lime/40 bg-lime/10 p-5">
          <div className="mb-3 flex items-center gap-3">
            <IconBadge icon={User} tone="lime" />
            <h3 className="font-display text-xl font-bold uppercase">Wat ik zelf deed</h3>
          </div>
          <ul className="space-y-1.5 text-sm text-ink/90">
            <li>Mijn antwoorden, waarden en keuzes bepalen</li>
            <li>De scores in de vergelijking invullen</li>
            <li>Beoordelen of de uitkomsten klopten</li>
          </ul>
        </div>
      </div>
      <Label>Momenten waarop ik AI corrigeerde of afwees</Label>
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-lime/30">
          <h3 className="mb-2 font-display text-xl font-bold uppercase">Ik stuurde bij</h3>
          <ul className="space-y-2 text-sm text-ink/90">
            <li>Ik wees een versie met aanvinkvakjes en invulvelden af. Ik wilde een overzicht om te laten zien, niet iets om in te vullen.</li>
            <li>AI nam aan dat mijn stageplek ook mijn doelwerkgever is. Dat corrigeerde ik: het is alleen mijn stageplek.</li>
            <li>AI voegde salarissen en schoolverwijzingen toe. Dat wilde ik niet.</li>
            <li>Ik vond het ontwerp eerst te kinderlijk en daarna te sfeerloos. Ik gaf mijn logboek als voorbeeld voor de stijl.</li>
            <li>Ik besloot de vacatures niet centraal te zetten, maar de richting van de rollen.</li>
          </ul>
        </Card>
        <Card className="border-flame/30">
          <h3 className="mb-2 font-display text-xl font-bold uppercase">AI maakte fouten</h3>
          <ul className="space-y-2 text-sm text-ink/90">
            <li>Een knop in de vragenlijst werkte niet door een fout in de opslag. Ik meldde dat en het is opgelost.</li>
            <li>Tijdens het testen wiste AI mijn ingevulde antwoorden. Ik vulde de vragenlijst opnieuw in.</li>
            <li>Een eerste opzet had maar één beroepsrol. Ik wilde meer rollen zien, dus kwamen er drie kandidaten bij.</li>
          </ul>
        </Card>
      </div>
      <Bron>Dit zijn momenten uit het maken van deze onderzoekspagina.</Bron>
    </div>
  )
}

/* ---------- 9. Inzichten ---------- */

function Inzichten({ insights }: { insights: string[] }) {
  return (
    <ol className="grid gap-3 md:grid-cols-2">
      {insights.filter(Boolean).map((tekst, i) => (
        <li key={i} className="flex gap-3 rounded-2xl border border-data/30 bg-data/[0.06] p-4">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-data font-display text-lg font-bold text-bg">{i + 1}</span>
          <p className="text-ink/90">{tekst}</p>
        </li>
      ))}
    </ol>
  )
}

/* ---------- Pop-up ---------- */

function Popup({ open, onClose, icon: Icon, kicker, titel, children }: { open: boolean; onClose: () => void; icon: LucideIcon; kicker: string; titel: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titelId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      // Klik naast de pop-up (op de achtergrond) sluit hem.
      onClick={(e) => {
        if (e.target === ref.current) onClose()
      }}
      aria-labelledby={titelId}
      className="m-auto max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-5xl overflow-y-auto rounded-2xl border border-line bg-bg p-0 text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-bg/95 px-5 py-4 backdrop-blur sm:px-7">
        <div className="min-w-0">
          <p className="kicker mb-1">{kicker}</p>
          <h2 id={titelId} className="flex items-center gap-2.5 text-2xl font-bold uppercase sm:text-3xl">
            <Icon className="size-5 shrink-0 text-lime" aria-hidden /> {titel}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Sluiten"
          className="shrink-0 rounded-lg border border-line p-2 text-muted transition-colors hover:border-lime/50 hover:text-ink"
        >
          <X className="size-5" aria-hidden />
        </button>
      </div>
      <div className="px-5 py-6 sm:px-7">{open && children}</div>
    </dialog>
  )
}

/* ---------- Pagina: hoofdvraag, korte antwoorden en tegels met details in pop-ups ---------- */

type TegelId = 'mij' | 'rol' | 'banen' | 'taken' | 'kansen' | 'onderzoek' | 'vaardig' | 'ai' | 'inzichten'

function Tegel({ icon: Icon, kicker, titel, onOpen, children }: { icon: LucideIcon; kicker: string; titel: string; onOpen: () => void; children: ReactNode }) {
  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        className="group flex h-full w-full flex-col gap-3 rounded-2xl border border-line bg-surface p-5 text-left transition-colors hover:border-lime/50 focus-visible:border-lime"
      >
        <span className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] tracking-wider text-muted uppercase">{kicker}</span>
          <Icon className="size-5 text-lime" aria-hidden />
        </span>
        <span className="font-display text-2xl leading-tight font-bold uppercase">{titel}</span>
        <span className="flex-1 text-sm text-ink/85">{children}</span>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-lime">
          Bekijk <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </span>
      </button>
    </li>
  )
}

const antwoorden: { tag: string; tone: Accent; tekst: string; id: TegelId; vraag: string }[] = [
  { tag: 'Hypothese', tone: 'flame', id: 'taken', vraag: 'Welke taken veranderen door AI?', tekst: 'Het meest bouwen en koppelen en teksten schrijven. Het minst kwaliteit toetsen en regels bewaken, die worden juist belangrijker.' },
  { tag: 'Eerste verkenning', tone: 'data', id: 'kansen', vraag: 'Waar biedt AI kansen?', tekst: 'Bij communicatie met leden en ouders, vrijwilligers, administratie in de opvang en data en dashboards.' },
  { tag: 'Voorlopig', tone: 'lime', id: 'vaardig', vraag: 'Welke AI-vaardigheden ontwikkel ik?', tekst: 'Processen analyseren, bouwen met no-code, AI-uitkomsten controleren, de AVG toetsen, waarde aantonen en collega’s meenemen.' },
]

export function BeroepsrolOnderzoek({ research: r }: { research: Research }) {
  const [open, setOpen] = useState<TegelId | null>(null)
  const sluit = () => setOpen(null)
  const stand = (s: Stand) => bewijs.filter((b) => b.stand === s).length

  const tegels: { id: TegelId; icon: LucideIcon; kicker: string; titel: string; samenvatting: ReactNode; inhoud: ReactNode }[] = [
    {
      id: 'mij',
      icon: Compass,
      kicker: '01',
      titel: 'Over mij',
      samenvatting: (
        <span className="space-y-2">
          <span className="flex h-2.5 overflow-hidden rounded-full" aria-hidden>
            {eigenschappen.map((e) => (
              <span key={e.naam} className={cn('block h-full', accent[e.tone].bar)} style={{ flex: e.pct }} />
            ))}
          </span>
          <span className="block">Bouwen en creëren 37%, organiseren 30%, ondernemen 16%.</span>
        </span>
      ),
      inhoud: <OverMij />,
    },
    {
      id: 'rol',
      icon: Target,
      kicker: '02',
      titel: 'Mijn beroepsrol',
      samenvatting: (
        <span className="space-y-2">
          <span className="flex items-center gap-2"><Dots n={5} tone="lime" /> <Dots n={4} tone="data" /> <Dots n={3} tone="flame" /></span>
          <span className="block">Drie rollen overwogen, één gekozen. In dienst of eigen route?</span>
        </span>
      ),
      inhoud: <MijnRol />,
    },
    {
      id: 'banen',
      icon: Briefcase,
      kicker: '03',
      titel: 'Banen',
      samenvatting: (
        <span className="space-y-2">
          <span className="flex gap-1.5" aria-hidden>
            {(Object.keys(richtingen) as Richting[]).map((k) => (
              <span key={k} className={cn('h-2.5 flex-1 rounded-full', accent[richtingen[k].tone].bar)} />
            ))}
          </span>
          <span className="block">Tien rollen in drie richtingen, met een mogelijke route.</span>
        </span>
      ),
      inhoud: <Banen />,
    },
    {
      id: 'taken',
      icon: RefreshCw,
      kicker: '04',
      titel: 'Taken',
      samenvatting: (
        <span className="space-y-2">
          <span className="flex h-2.5 overflow-hidden rounded-full" aria-hidden>
            {(['hoog', 'mid', 'laag'] as Impact[]).map((i) => (
              <span key={i} className={cn('block h-full', accent[impactTone[i]].bar)} style={{ flex: aantalPerImpact(i) }} />
            ))}
          </span>
          <span className="block">Acht taken: {aantalPerImpact('hoog')} hoge, {aantalPerImpact('mid')} middel, {aantalPerImpact('laag')} lage impact.</span>
        </span>
      ),
      inhoud: <Taken />,
    },
    {
      id: 'kansen',
      icon: Lightbulb,
      kicker: '05',
      titel: 'Kansen',
      samenvatting: (
        <span className="flex flex-wrap gap-1.5">
          <Badge tone="lime">{kansen.length} kansen</Badge>
          <Badge tone="flame">{ideeen.length} ideeën</Badge>
          <span className="w-full pt-1">Waar AI iets kan oplossen, en wat ik zou kunnen bouwen.</span>
        </span>
      ),
      inhoud: <Kansen />,
    },
    {
      id: 'onderzoek',
      icon: Search,
      kicker: '06',
      titel: 'Onderzoek',
      samenvatting: (
        <span className="flex flex-wrap gap-1.5">
          <Badge tone="data">{r.sources.length} bronnen</Badge>
          <Badge tone="neutral">Eerste verkenning</Badge>
          <span className="w-full pt-1">Hoe ik onderzocht en wat ik zie in sport en opvang.</span>
        </span>
      ),
      inhoud: <OnderzoekInhoud methode={r.method} />,
    },
    {
      id: 'vaardig',
      icon: Zap,
      kicker: '07',
      titel: 'Vaardigheden',
      samenvatting: (
        <span className="flex flex-wrap gap-1.5">
          <Badge tone="lime">{stand('Gedaan')} gedaan</Badge>
          <Badge tone="flame">{stand('Bezig')} bezig</Badge>
          <Badge tone="danger">{stand('Nog niet')} nog niet</Badge>
          <span className="w-full pt-1">Zes AI-vaardigheden en mijn stand per vaardigheid.</span>
        </span>
      ),
      inhoud: <Vaardigheden />,
    },
    {
      id: 'ai',
      icon: Cpu,
      kicker: '08',
      titel: 'Mijn AI-gebruik',
      samenvatting: (
        <span className="flex flex-wrap items-center gap-1.5">
          <Badge tone="flame">AI</Badge>
          <ArrowRight className="size-3.5 text-muted" aria-hidden />
          <Badge tone="lime">Ik</Badge>
          <span className="w-full pt-1">Wat AI deed, wat ik zelf deed en waar ik bijstuurde.</span>
        </span>
      ),
      inhoud: <AiGebruik />,
    },
    {
      id: 'inzichten',
      icon: Lightbulb,
      kicker: 'Afsluiting',
      titel: 'Inzichten',
      samenvatting: `${r.insights.filter(Boolean).length} inzichten, met wat nog hypothese of voorlopig is.`,
      inhoud: <Inzichten insights={r.insights} />,
    },
  ]
  const actief = tegels.find((t) => t.id === open)

  const stats: { icon: LucideIcon; n: string; tekst: string; id: TegelId }[] = [
    { icon: Target, n: '1', tekst: 'beroepsrol uitgewerkt, uit 3 overwogen', id: 'rol' },
    { icon: Briefcase, n: '10', tekst: 'toekomstige banen verkend', id: 'banen' },
    { icon: RefreshCw, n: '8', tekst: 'taken op AI-impact beoordeeld', id: 'taken' },
    { icon: Zap, n: '6', tekst: 'AI-vaardigheden die ik ontwikkel', id: 'vaardig' },
  ]

  return (
    <>
      <Reveal>
        <section aria-labelledby="br-vraag" className="relative mb-8 overflow-hidden rounded-3xl border border-lime/30 bg-gradient-to-br from-lime/[0.08] to-transparent p-6 sm:p-10">
          <p id="br-vraag" className="kicker mb-4">Hoofdvraag</p>
          <p className="max-w-4xl font-display text-3xl leading-tight font-bold sm:text-4xl">{r.question}</p>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setOpen(s.id)}
                aria-haspopup="dialog"
                className="rounded-xl border border-line bg-surface/70 p-3 text-left transition-colors hover:border-lime/50"
              >
                <span className="flex items-center gap-2">
                  <s.icon className="size-4 text-lime" aria-hidden />
                  <span className="font-display text-3xl leading-none font-extrabold">{s.n}</span>
                </span>
                <span className="mt-1 block text-xs text-muted">{s.tekst}</span>
              </button>
            ))}
          </div>
          <p className="mt-5 flex items-start gap-2 text-sm text-muted">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
            Stand van zaken: mijn rolkeuze en taakanalyse zijn nog hypotheses, en mijn bronnen zijn een eerste verkenning. Waar iets nog niet af is, staat dat erbij.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <p className="mb-4 font-mono text-[11px] tracking-wider text-muted uppercase">Deelvragen en mijn antwoord in het kort</p>
        <ul className="mb-10 grid gap-4 md:grid-cols-3">
          {antwoorden.map((a, i) => (
            <li key={a.id}>
              <button
                type="button"
                onClick={() => setOpen(a.id)}
                aria-haspopup="dialog"
                className="group flex h-full w-full flex-col gap-2 rounded-2xl border border-line bg-surface p-5 text-left transition-colors hover:border-lime/50"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm text-muted">Deelvraag {i + 1}</span>
                  <Badge tone={a.tone}>{a.tag}</Badge>
                </span>
                <span className="font-display text-2xl leading-tight font-bold uppercase">{r.subQuestions[i] || a.vraag}</span>
                <span className="flex-1 text-sm text-ink/85">{a.tekst}</span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-lime">
                  Bekijk <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <p className="mb-4 text-sm text-muted">Klik op een tegel voor de details.</p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tegels.map((t) => (
            <Tegel key={t.id} icon={t.icon} kicker={t.kicker} titel={t.titel} onOpen={() => setOpen(t.id)}>
              {t.samenvatting}
            </Tegel>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-8">
        <Expandable title={`Alle ${r.sources.length} bronnen bekijken`} teaser="De bronnen waar mijn onderzoek op steunt" aside={<BookOpen className="size-4 text-muted" aria-hidden />}>
          <SourceList sources={r.sources} />
        </Expandable>
      </Reveal>

      {tegels.map((t) => (
        <Popup key={t.id} open={open === t.id} onClose={sluit} icon={t.icon} kicker={t.kicker} titel={t.titel}>
          {t.inhoud}
        </Popup>
      ))}
      <span className="sr-only" aria-live="polite">
        {actief ? `${actief.titel} geopend` : ''}
      </span>
    </>
  )
}
