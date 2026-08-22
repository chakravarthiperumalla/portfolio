import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

export type RepoStats = {
  stars: number
  forks: number
  language: string | null
  updated: string
}

type GithubRepo = {
  name: string
  stargazers_count: number
  forks_count: number
  language: string | null
  pushed_at: string
}

type State = {
  stats: Record<string, RepoStats>
  /** `ok` once live data is in hand; `unavailable` when the API declined. */
  status: 'loading' | 'ok' | 'unavailable'
}

const ENDPOINT = `https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`

/**
 * Pulls live repository figures from GitHub's public API. The API is
 * unauthenticated and rate-limited, so every consumer must render correctly
 * with no stats at all — nothing here is ever substituted with a guess.
 */
export function useGithubRepos(): State {
  const [state, setState] = useState<State>({ stats: {}, status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    fetch(ENDPOINT, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub responded ${res.status}`)
        return res.json() as Promise<GithubRepo[]>
      })
      .then((repos) => {
        const stats: Record<string, RepoStats> = {}
        for (const repo of repos) {
          stats[repo.name] = {
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            language: repo.language,
            updated: repo.pushed_at,
          }
        }
        setState({ stats, status: 'ok' })
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setState({ stats: {}, status: 'unavailable' })
      })

    return () => controller.abort()
  }, [])

  return state
}

export function formatUpdated(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
}
