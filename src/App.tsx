import { useState } from 'react'

import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassSelect } from '@/components/liquid-glass/glass-select'

import {
  DEFAULTS, GROUPS, SETTINGS, bloodIndex, hourText, hoursFor, intervalText,
  modValue, settingById, trim1, type RangeSetting, type Values,
} from './data'

const RED = '#d45555'

const panel = 'rounded-2xl border border-white/10 bg-[#14181f]/85 p-6'
const eyebrow = 'text-[11px] font-bold tracking-[0.18em] text-[#cda76a] uppercase'

const OVERHAULS = [
  { value: 'scions', label: 'Scions of the Night' },
  { value: 'more', label: 'More overhauls — coming soon', disabled: true },
]

function Stat({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className={`${panel} min-h-32`}>
      <p className="text-[11px] text-neutral-400">{label}</p>
      <p className="mt-3 font-serif text-[25px] leading-tight text-neutral-100">{value}</p>
      <p className="mt-1 text-xs text-neutral-400">{detail}</p>
    </div>
  )
}

export default function App() {
  const [v, setV] = useState<Values>(DEFAULTS)
  const [overhaul, setOverhaul] = useState<string | null>('scions')
  const [survival, setSurvival] = useState(false)
  const [copied, setCopied] = useState(false)

  const set = <K extends keyof Values>(key: K, value: Values[K]) => setV((prev) => ({ ...prev, [key]: value }))

  // Derived plan.
  const hours = hoursFor(v.bloodNeeded)
  const perDay = 24 / hours
  const bloodNeeded = v.bloodNeeded.toFixed(1)
  const rhythm = perDay >= 1 ? `About ${trim1(perDay)} feeding${perDay === 1 ? '' : 's'} a day.` : `One feeding every ${trim1(hours / 24)} days.`
  const totalFeedings = Math.round((v.days * 24) / hours)
  const supplyScore = (v.potions + v.spells) / 2
  const supplies = supplyScore < 25 ? 'Scarce' : supplyScore < 75 ? 'Occasional' : 'Abundant'
  const daylight = v.sunset - v.sunrise
  const experience = hours <= 8 || supplyScore >= 75 ? 'High intensity' : hours >= 48 && supplyScore < 50 ? 'Low maintenance' : 'Balanced'
  const experienceDetail =
    experience === 'High intensity' ? 'Frequent feeding or plentiful supplies.'
      : experience === 'Low maintenance' ? 'Long gaps between feedings and lean supplies.'
        : 'A good starting point for a first playthrough.'

  const copySettings = async () => {
    const text = SETTINGS.map((s) => `${s.name}: ${modValue(s, v[s.id])}`).join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* Clipboard blocked: the values stay visible on the page. */
    }
  }

  const slider = (s: RangeSetting) => (
    <div key={s.id}>
      <p className="mb-1 text-xs text-neutral-400">{s.hint}</p>
      <RangeSlider
        label={s.name}
        value={v[s.id] as number}
        onChange={(n) => set(s.id, (s.decimals ? Number(n.toFixed(s.decimals)) : n) as never)}
        min={s.min}
        max={s.max}
        step={s.step}
        color={RED}
        theme="dark"
      />
      <div className="mt-1 flex justify-between text-[10px] text-neutral-500">
        <span>{s.id === 'bloodNeeded' ? 'Every 10 days' : modValue(s, s.min)}</span>
        {s.id === 'bloodNeeded' && <span className="text-[#cda76a]">Feed {intervalText(hours)}</span>}
        <span>{s.id === 'bloodNeeded' ? 'Every 5 hours' : modValue(s, s.max)}</span>
      </div>
    </div>
  )

  return (
    <div className="min-h-dvh text-neutral-100">
      <header className="mx-auto flex h-20 w-[min(1120px,calc(100%-32px))] items-center">
        <a href="#top" className="flex items-center gap-2.5 text-xs font-bold tracking-[0.13em]" aria-label="Skyrim Vampire Life home">
          <span className="text-xl text-[#cda76a]">✦</span>
          <span>SKYRIM <b className="text-[#d45555]">VAMPIRE LIFE</b></span>
        </a>
      </header>

      <main id="top" className="mx-auto w-[min(1120px,calc(100%-32px))]">
        <section className="pt-10 pb-16">
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className={eyebrow}>Your playthrough</p>
              <h1 className="mt-3 font-serif text-5xl leading-none tracking-tight md:text-6xl">
                Shape the <em className="text-[#d45555]">night</em>
              </h1>
              <p className="mt-4 max-w-xl text-neutral-400">
                Move the sliders to match your playthrough. Every slider uses the mod&rsquo;s own range and step, and the plan updates as you go.
              </p>
            </div>
            <GlassSelect className="w-full md:w-72" label="Calculator for" options={OVERHAULS} value={overhaul} onValueChange={setOverhaul} />
          </div>

          <div className="grid items-start gap-4 lg:grid-cols-2">
            {/* Controls: a plain panel; the glass is on the controls. */}
            <form className={`${panel} flex flex-col gap-7`} onSubmit={(e) => e.preventDefault()}>
              <div className="flex items-baseline justify-between">
                <h2 className="font-semibold">Tell us about your playthrough</h2>
                <span className="text-xs text-neutral-500">Sliders match the mod</span>
              </div>
              {GROUPS.map((group) => (
                <fieldset key={group.title} className="flex flex-col gap-5 border-t border-white/10 pt-5">
                  <legend className={`${eyebrow} float-left mb-1 w-full`}>{group.title}</legend>
                  <div className={group.ids.length === 2 && group.title.startsWith('Spells') ? 'grid gap-5 sm:grid-cols-2' : 'flex flex-col gap-5'}>
                    {group.ids.map((id) => {
                      const s = settingById[id]
                      if ('toggle' in s) {
                        return (
                          <Switch key={id} label={s.name} description={s.hint} checked={v.stage1} onChange={(on) => set('stage1', on)} color={RED} theme="dark" />
                        )
                      }
                      return slider(s)
                    })}
                  </div>
                </fieldset>
              ))}
              <div className="border-t border-white/10 pt-5">
                <Switch label="Survival Mode planning" description="Add Survival Mode reminders to the plan" checked={survival} onChange={setSurvival} color={RED} theme="dark" />
              </div>
            </form>

            {/* Results */}
            <div className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-4">
              <div className="relative isolate">
                {/* A blood moon behind the card, for the glass to bend. */}
                <div aria-hidden className="absolute -top-6 right-6 -z-10 size-48 rounded-full bg-[radial-gradient(circle_at_35%_35%,#ff8a7a,#b3242f_55%,#4a0d18_100%)]" />
                <div aria-hidden className="absolute bottom-4 left-10 -z-10 h-16 w-40 rounded-full bg-[linear-gradient(90deg,#cda76a,#7a2a4a)]" />
                <GlassCard className="p-7">
                  <div className="flex items-start justify-between">
                    <p className="font-semibold">Your feeding answer</p>
                    <span className="text-2xl text-[#cda76a]">☾</span>
                  </div>
                  <p className="mt-5 font-serif text-4xl leading-tight text-[#ff7b7b] md:text-5xl">Feed {intervalText(hours)}.</p>
                  <p className="mt-3 max-w-md text-sm opacity-80">
                    {rhythm} Set Blood needed to <b>{bloodNeeded}</b> in the mod.
                    {survival && ' With Survival Mode on, plan to keep food and blood within reach between feedings.'}
                  </p>
                  <div className="mt-7 h-1.5 overflow-hidden rounded-full bg-black/30">
                    <span className="block h-full rounded-full bg-[#d45555] transition-all" style={{ width: `${((bloodIndex(v.bloodNeeded) + 1) / 50) * 100}%` }} />
                  </div>
                  <div className="mt-1.5 flex justify-between text-[10px] opacity-60"><span>Rarely</span><span>Often</span></div>
                </GlassCard>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Stat label="Progression requirements" value={`Level ${v.level} · ${v.days} days`} detail={`and ${v.blood.toLocaleString('en-US')} blood points.`} />
                <Stat
                  label="Feedings along the way"
                  value={v.days === 0 ? 'No day limit' : `≈ ${totalFeedings.toLocaleString('en-US')} feedings`}
                  detail={v.days === 0 ? 'Days is set to 0.' : `over ${v.days} days, feeding ${intervalText(hours)}.`}
                />
                <Stat label="Feeding / thrall rewards" value={`${v.feeding} / ${v.thralls}`} detail={`Feeding ${v.feeding} · Thralls ${v.thralls}`} />
                <Stat label="Spells & potions" value={supplies} detail={`Spells ${v.spells}% · Potions ${v.potions}%`} />
                <Stat
                  label="Daylight"
                  value={`${hourText(v.sunrise)} – ${hourText(v.sunset)}`}
                  detail={`${daylight} h of daylight, ${24 - daylight} h of night. Base ${v.base} · Stage 1 ${v.stage1 ? 'on' : 'off'}.`}
                />
                <Stat label="Overall experience" value={experience} detail={experienceDetail} />
              </div>
            </div>
          </div>

          <div className={`${panel} mt-4`}>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold">Settings to enter in the mod</h2>
                <p className="text-xs text-neutral-500">In the order the mod lists them</p>
              </div>
              <div className="flex gap-2">
                <GlassButton onClick={() => setV(DEFAULTS)}>Reset</GlassButton>
                <GlassButton material="tinted" className="bg-[#b33a3a] text-white" onClick={copySettings}>
                  {copied ? 'Copied' : 'Copy settings'}
                </GlassButton>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-6">
              {SETTINGS.map((s) => (
                <div key={s.id} className="border-l-2 border-[#d45555] py-1 pl-3">
                  <p className="text-[11px] text-neutral-400">{s.name}</p>
                  <p className="mt-1 font-serif text-lg text-[#cda76a]">{modValue(s, v[s.id])}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 text-[11px] text-neutral-500">
        <div className="mx-auto flex w-[min(1120px,calc(100%-32px))] flex-col gap-3 py-6">
          <div className="flex flex-col justify-between gap-1 sm:flex-row">
            <span>Skyrim Vampire Life</span>
            <span>Unofficial community tool, not affiliated with Bethesda or the Scions of the Night authors · v0.3</span>
          </div>
          <p>
            Glass components from{' '}
            <a className="text-neutral-300 underline underline-offset-2" href="https://liquidglass.onemorethink.dev" target="_blank" rel="noreferrer">Liquid Glass UI</a>{' '}
            by <a className="text-neutral-300 underline underline-offset-2" href="https://github.com/bilalgursen" target="_blank" rel="noreferrer">Bilal Abdullah Gürşen</a>{' '}
            (<a className="underline underline-offset-2" href="https://github.com/bilalgursen/liquid-glass" target="_blank" rel="noreferrer">MIT</a>), which builds on{' '}
            <a className="underline underline-offset-2" href="https://github.com/0kzh/glisse" target="_blank" rel="noreferrer">Glisse</a> by Kelvin Zhang,{' '}
            <a className="underline underline-offset-2" href="https://github.com/Glass-HQ/liquid-glass" target="_blank" rel="noreferrer">liquid-glass</a> by Glass HQ,{' '}
            <a className="underline underline-offset-2" href="https://github.com/iyinchao/liquid-glass-studio" target="_blank" rel="noreferrer">Liquid Glass Studio</a> by Charles Yin and{' '}
            <a className="underline underline-offset-2" href="https://github.com/Jakubantalik/Libraries.dev" target="_blank" rel="noreferrer">Distortion Waves</a> by Jakub Antalik (all MIT).
            Component behaviour from <a className="text-neutral-300 underline underline-offset-2" href="https://github.com/vercel-labs/ui" target="_blank" rel="noreferrer">UI SDK</a> by Vercel (Apache-2.0).
            Built with React, Tailwind CSS and Vite.{' '}
            <a className="text-neutral-300 underline underline-offset-2" href="./THIRD_PARTY_NOTICES.txt">Licenses and notices</a>
          </p>
        </div>
      </footer>
    </div>
  )
}
