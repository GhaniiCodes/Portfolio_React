import React, { useEffect, useState } from 'react'
import { RESUME_PATH } from '../config'

export default function Header(){
  const [resumeExists, setResumeExists] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(()=>{
    if(!RESUME_PATH) return
    fetch(RESUME_PATH, { method: 'HEAD' })
      .then(res => { if (res.ok) setResumeExists(true) })
      .catch(()=>{/* ignore */})
  },[])

  const closeMenu = ()=> setOpen(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <div className="logo">Muhammad Usman Ghani<span style={{color:'var(--accent-red)',marginLeft:6}}>.</span></div>
          <div style={{color:'var(--muted)',fontSize:12}}>AI</div>
        </div>

        <nav>
          <a href="#/">Home</a>
          <a href="#/projects">Projects</a>
          <a href="#/about">About</a>
          <a href="#/contact">Contact</a>
          {resumeExists ? (
            <a className="btn alt" href={RESUME_PATH} download style={{marginLeft:12}} target="_blank" rel="noreferrer">Download Resume</a>
          ) : (
            <button className="btn alt" disabled style={{marginLeft:12,cursor:'not-allowed',opacity:0.7}} title="Place your resume at public/resume.pdf or set RESUME_PATH in src/config.js">Resume (upload to public)</button>
          )}
        </nav>

        <button className="mobile-toggle" aria-label="Open menu" onClick={()=>setOpen(v=>!v)} style={{background:'transparent',border:0,color:'var(--muted)'}}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>

      {open && (
        <div className="mobile-nav" onClick={closeMenu}>
          <a href="#/">Home</a>
          <a href="#/projects">Projects</a>
          <a href="#/about">About</a>
          <a href="#/contact">Contact</a>
          {resumeExists ? (
            <a className="btn alt" href={RESUME_PATH} download target="_blank" rel="noreferrer">Download Resume</a>
          ) : (
            <button className="btn alt" disabled>Resume (upload)</button>
          )}
        </div>
      )}
    </header>
  )
}
