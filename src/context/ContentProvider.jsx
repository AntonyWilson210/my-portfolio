import { useEffect, useMemo, useState } from 'react'
import { api } from '../lib/api'
import fallbackProfile from '../data/fallback/profile.json'
import fallbackSkills from '../data/fallback/skills.json'
import fallbackProjects from '../data/fallback/projects.json'
import fallbackCertificates from '../data/fallback/certificates.json'
import fallbackTimeline from '../data/fallback/timeline.json'
import { ContentContext } from './content'

const initialContent = {
  profile: fallbackProfile,
  skills: fallbackSkills,
  projects: fallbackProjects,
  certificates: fallbackCertificates,
  timeline: fallbackTimeline,
  source: 'local',
  ready: false,
}

function validProfile(value) {
  return Boolean(value && typeof value.name === 'string' && typeof value.role === 'string')
}

function validArray(value) {
  return Array.isArray(value) && value.length > 0
}

function validTimeline(value) {
  return Boolean(value && Array.isArray(value.experience) && Array.isArray(value.education))
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(initialContent)

  useEffect(() => {
    let cancelled = false

    async function load() {
      const [profile, skills, projects, certificates, timeline] = await Promise.allSettled([
        api.getProfile(),
        api.getSkills(),
        api.getProjects(),
        api.getCertificates(),
        api.getTimeline(),
      ])
      if (cancelled) return

      const updates = {}
      let liveCount = 0

      if (profile.status === 'fulfilled' && validProfile(profile.value)) {
        updates.profile = profile.value
        liveCount += 1
      }
      if (skills.status === 'fulfilled' && validArray(skills.value)) {
        updates.skills = skills.value
        liveCount += 1
      }
      if (projects.status === 'fulfilled' && validArray(projects.value)) {
        updates.projects = projects.value
        liveCount += 1
      }
      if (certificates.status === 'fulfilled' && validArray(certificates.value)) {
        updates.certificates = certificates.value
        liveCount += 1
      }
      if (timeline.status === 'fulfilled' && validTimeline(timeline.value)) {
        updates.timeline = timeline.value
        liveCount += 1
      }

      setContent((current) => ({
        ...current,
        ...updates,
        source: liveCount > 0 ? 'api' : 'local',
        ready: true,
      }))
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo(() => content, [content])

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}
