// Scions of the Night settings, exactly as given in the mod notes.

// Blood needed (0.1–5.0) → hours between feedings. Index 0 is 0.1, index 49 is 5.0.
export const BLOOD_HOURS = [
  240, 120, 80, 60, 48, 40, 34, 30, 27, 24, // 0.1 – 1.0
  22, 20, 18, 17, 16, 15, 14, 13, 13, 12, //   1.1 – 2.0
  11, 11, 10, 10, 10, 9, 9, 9, 8, 8, //        2.1 – 3.0
  8, 8, 7, 7, 7, 7, 6, 6, 6, 6, //             3.1 – 4.0
  6, 6, 6, 5, 5, 5, 5, 5, 5, 5, //             4.1 – 5.0
] as const

export type SettingId =
  | 'bloodNeeded' | 'level' | 'days' | 'blood' | 'feeding' | 'thralls'
  | 'spells' | 'potions' | 'base' | 'stage1' | 'sunrise' | 'sunset'

export type RangeSetting = {
  id: Exclude<SettingId, 'stage1'>
  name: string
  hint: string
  min: number
  max: number
  step: number
  def: number
  unit?: '%' | 'h'
  decimals?: number
  note: string
}

export type ToggleSetting = { id: 'stage1'; name: string; hint: string; toggle: true; def: boolean; note: string }

export type Setting = RangeSetting | ToggleSetting

// In the order the mod lists them. Starting values are suggestions, not the mod's defaults.
export const SETTINGS: Setting[] = [
  { id: 'bloodNeeded', name: 'Blood needed', hint: 'How often do you want to feed? Higher means more often.', min: 0.1, max: 5, step: 0.1, def: 1, decimals: 1, note: 'Sets the time between feedings (see table)' },
  { id: 'level', name: 'Level', hint: 'Character level requirement', min: 0, max: 200, step: 10, def: 50, note: 'Progression requirement' },
  { id: 'days', name: 'Days', hint: 'Days as a vampire', min: 0, max: 100, step: 5, def: 30, note: 'Progression requirement' },
  { id: 'blood', name: 'Blood', hint: 'Blood points to collect', min: 100, max: 3000, step: 100, def: 1000, note: 'Progression requirement' },
  { id: 'feeding', name: 'Feeding', hint: 'Reward for feeding', min: 1, max: 50, step: 1, def: 10, note: 'Effect not documented yet' },
  { id: 'thralls', name: 'Thralls', hint: 'Reward for thralls', min: 1, max: 50, step: 1, def: 5, note: 'Effect not documented yet' },
  { id: 'spells', name: 'Spells', hint: 'Percentage', min: 0, max: 100, step: 5, def: 50, unit: '%', note: 'Percentage' },
  { id: 'potions', name: 'Potions', hint: 'Percentage', min: 0, max: 100, step: 5, def: 50, unit: '%', note: 'Percentage' },
  { id: 'base', name: 'Base', hint: 'Base value', min: 0, max: 100, step: 5, def: 50, note: 'Effect not documented yet' },
  { id: 'stage1', name: 'Stage 1', hint: 'Enable or disable Stage 1', toggle: true, def: true, note: 'Enable / disable toggle' },
  { id: 'sunrise', name: 'Sunrise', hint: 'Hour of the day', min: 1, max: 12, step: 1, def: 6, unit: 'h', note: 'Hour of the day' },
  { id: 'sunset', name: 'Sunset', hint: 'Hour of the day', min: 12, max: 24, step: 1, def: 18, unit: 'h', note: 'Hour of the day' },
]

export const GROUPS: { title: string; ids: SettingId[] }[] = [
  { title: 'Feeding rhythm', ids: ['bloodNeeded'] },
  { title: 'Progression requirements', ids: ['level', 'days', 'blood'] },
  { title: 'Feeding & thrall rewards', ids: ['feeding', 'thralls'] },
  { title: 'Spells & potions', ids: ['spells', 'potions'] },
  { title: 'Base, Stage 1 & daylight', ids: ['base', 'stage1', 'sunrise', 'sunset'] },
]

export type Values = {
  bloodNeeded: number; level: number; days: number; blood: number; feeding: number; thralls: number
  spells: number; potions: number; base: number; stage1: boolean; sunrise: number; sunset: number
}

export const DEFAULTS = Object.fromEntries(SETTINGS.map((s) => [s.id, s.def])) as Values

export const settingById = Object.fromEntries(SETTINGS.map((s) => [s.id, s])) as Record<SettingId, Setting>

const pad2 = (n: number) => String(n).padStart(2, '0')

export const hourText = (h: number) => `${pad2(h)}:00`

/** A value as the mod shows it. */
export function modValue(s: Setting, v: number | boolean): string {
  if ('toggle' in s) return v ? 'Enabled' : 'Disabled'
  const n = v as number
  if (s.unit === 'h') return hourText(n)
  if (s.decimals) return n.toFixed(s.decimals)
  return `${n.toLocaleString('en-US')}${s.unit ?? ''}`
}

export function rangeText(s: Setting) {
  if ('toggle' in s) return 'On / Off'
  return `${modValue(s, s.min)} – ${modValue(s, s.max)}`
}

export function stepText(s: Setting) {
  if ('toggle' in s) return '—'
  if (s.decimals) return s.step.toFixed(s.decimals)
  return `${s.step.toLocaleString('en-US')}${s.unit === '%' ? '%' : s.unit === 'h' ? ' h' : ''}`
}

/** Blood needed 0.1–5.0 → its index in BLOOD_HOURS. */
export const bloodIndex = (bloodNeeded: number) => Math.min(49, Math.max(0, Math.round(bloodNeeded * 10) - 1))

export const hoursFor = (bloodNeeded: number) => BLOOD_HOURS[bloodIndex(bloodNeeded)]

export function intervalText(hours: number) {
  if (hours >= 48 && hours % 24 === 0) return `every ${hours / 24} days`
  return `every ${hours} hours`
}

export const trim1 = (n: number) => Number(n.toFixed(1)).toLocaleString('en-US')
