// Minimal pub/sub used only for the "click a skill, jump to matching
// projects" interaction. Kept as a plain DOM CustomEvent so we don't
// need a state library for one small cross-component signal.

export const SKILL_FOCUS_EVENT = 'portfolio:skill-focus'

export function focusSkill(tech) {
  window.dispatchEvent(new CustomEvent(SKILL_FOCUS_EVENT, { detail: tech }))
}
