import React, { useEffect, useState } from 'react'
import { GITHUB_USERNAME } from '../config'

export default function Projects(){
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(()=>{
    if(!GITHUB_USERNAME || GITHUB_USERNAME === 'your-github-username') return
    let cancelled = false
    setLoading(true)

    // fetch all pages of repos via pagination (max 100 per page)
    const fetchAll = async ()=>{
      try{
        let page = 1
        const per_page = 100
        let all = []
        while(true){
          const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=${per_page}&page=${page}`)
          if(!res.ok) throw new Error(`GitHub API returned ${res.status}`)
          const data = await res.json()
          all = all.concat(data)
          if(data.length < per_page) break
          page += 1
        }
        if(!cancelled){ setRepos(all); setLoading(false) }
      }catch(err){ if(!cancelled){ setError(err.message); setLoading(false) } }
    }

    fetchAll()
    return ()=>{ cancelled = true }
  },[])

  return (
    <div className="page">
      <div className="main-inner">
      <section id="projects" className="section">
        <h2>Featured Projects</h2>

        {GITHUB_USERNAME === 'your-github-username' && (
          <p style={{color:'var(--muted)'}}>Set your GitHub username inside <code>src/components/Projects.jsx</code> to automatically list your repositories. While unset, a few example projects are shown.</p>
        )}

        {loading && <p style={{color:'var(--muted)'}}>Loading repositories…</p>}
        {error && <p style={{color:'#ffb4b4'}}>Error: {error}</p>}

        <div className="projects-grid">
          {repos && repos.length > 0 ? (
            repos.map(repo => (
              <article key={repo.id} className="project-card">
                <div className="project-media">{repo.name.split('-')[0]}</div>
                <div className="project-info">
                  <h3><a href={repo.html_url} target="_blank" rel="noreferrer" style={{color:'inherit',textDecoration:'none'}}>{repo.name}</a></h3>
                  <p style={{color:'var(--muted)'}}>{repo.description || 'No description'}</p>
                  <div className="project-tags">
                    <span className="tag">⭐ {repo.stargazers_count}</span>
                    <span className="tag">Forks: {repo.forks_count}</span>
                    <span className="tag">{repo.language || '—'}</span>
                  </div>
                </div>
              </article>
            ))
          ) : (
            // fallback sample projects
            [
              {id:1,title:'Portfolio Website',desc:'A responsive React portfolio with animations',tags:['React','CSS','Vite']},
              {id:2,title:'E-commerce UI',desc:'Design-focused product listing and cart flows',tags:['React','UX','Accessibility']},
              {id:3,title:'Dashboard',desc:'Realtime charts and responsive layout',tags:['React','D3','Charts']},
            ].map(p => (
              <article key={p.id} className="project-card">
                <div className="project-media">{p.title.split(' ')[0]}</div>
                <div className="project-info">
                  <h3>{p.title}</h3>
                  <p style={{color:'var(--muted)'}}>{p.desc}</p>
                  <div className="project-tags">
                    {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
      </div>
    </div>
  )
}
