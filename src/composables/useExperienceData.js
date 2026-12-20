import { localDb } from '@/data/localDb'

const experiences = Array.isArray(localDb?.experiences) ? localDb.experiences : []
const summary = localDb?.resume?.summary ?? ''
const skills = Array.isArray(localDb?.resume?.skills) ? localDb.resume.skills : []

/** Work history, CV summary and technical skills from db.json. Static, so no loading state. */
export function useExperienceData() {
  return { experiences, summary, skills }
}
