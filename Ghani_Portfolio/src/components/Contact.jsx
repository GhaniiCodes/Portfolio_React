import React, { useEffect, useState } from 'react'
import { EMAIL, RESUME_PATH, SOCIALS } from '../config'

export default function Contact(){
  const email = EMAIL || 'ghanimuhammadusman09811@gmail.com'
  const phone = '+92 3149141687' // optional: add phone
  const [resumeExists, setResumeExists] = useState(false)

  useEffect(()=>{
    if(!RESUME_PATH) return
    fetch(RESUME_PATH, { method: 'HEAD' })
      .then(res => { if (res.ok) setResumeExists(true) })
      .catch(()=>{})
  },[])

  return (
    <div className="page">
      <div className="main-inner">
      <section id="contact" className="section">
        <h2>Contact</h2>
        <p style={{color:'var(--muted)'}}>Interested in working together? Send a message or reach out via the contacts below.</p>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={(e)=>e.preventDefault()}>
            <input className="input" placeholder="Your name" />
            <input className="input" placeholder="Your email" />
            <textarea className="textarea" placeholder="Message" />
            <div style={{display:'flex',justifyContent:'flex-start'}}>
              <button className="btn" type="submit">Send message</button>
            </div>
          </form>

          <aside className="contact-aside">
            <h4 style={{marginTop:0}}>Contact Info</h4>
            <p style={{color:'var(--muted)',marginBottom:8}}><strong>Email:</strong> <a href={`mailto:${email}`} style={{color:'inherit'}}>{email}</a></p>
            {phone && <p style={{color:'var(--muted)'}}><strong>Phone:</strong> {phone}</p>}

            <div style={{marginTop:12}}>
              {resumeExists ? (
                <a className="btn" href={RESUME_PATH} download>Download Resume</a>
              ) : (
                <button className="btn" disabled title="Place your resume at public/resume.pdf or set RESUME_PATH in src/config.js">Resume (upload to public)</button>
              )}
            </div>

            <div style={{marginTop:14}}>
              <h5 style={{margin:'0 0 .5rem'}}>Social</h5>
                <div style={{display:'flex',gap:'.6rem'}}>
                  <a className="btn alt" href={SOCIALS.github || '#'} target="_blank" rel="noreferrer">GitHub</a>
                  <a className="btn alt" href={SOCIALS.linkedin || '#'} target="_blank" rel="noreferrer">LinkedIn</a>
                </div>
            </div>
          </aside>
        </div>
      </section>
      </div>
    </div>
  )
}
