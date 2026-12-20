import { localDb } from '@/data/localDb'

const content = localDb?.hero?.content ?? {}

const hero = {
  title: content.title ?? '',
  subtitle: content.subtitle ?? '',
  description: content.description ?? '',
  primaryCta: content.primaryCta ?? null,
  secondaryCta: content.secondaryCta ?? null,
  stats: Array.isArray(content.stats) ? content.stats : [],
  profileImage: content.profileImage ?? null,
}

/** Home hero content from db.json `hero.content`. Static, so no loading state. */
export function useHeroData() {
  return { hero }
}
