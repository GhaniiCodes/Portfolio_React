import React from 'react'

export default function About(){
  return (
    <div className="page">
      <div className="main-inner">
      <section id="about" className="section">
        <h2>About Me</h2>
        <div className="about-grid">
          <div>
            <p className="bio">AI-powered full-stack developer who builds intelligent systems from scratch. I fine-tune and deploy LLMs, design RAG pipelines, and create autonomous agents while crafting fast, beautiful frontends in React/Next.js and scalable backends with Python/Node. From prompt-to-production, I deliver end-to-end AI-native applications that are smart, secure, and production-ready. Passionate about clean architecture and shipping products that think.</p>

            <div className="skills">
              <span className="skill">React</span>
              <span className="skill">JavaScript</span>
              <span className="skill">CSS / Animations</span>
              <span className="skill">Accessibility</span>
              <span className="skill">Machine Learning</span>
              <span className="skill">Deep Learning</span>
              <span className="skill">Agentic AI</span>
              <span className="skill">Generative AI</span>
              <span className="skill">Computer Vision</span>
              <span className="skill">Python</span>
            </div>
          </div>
          <aside>
            <div style={{background:'linear-gradient(135deg,var(--accent-red),var(--accent-blue))',padding:'1rem',borderRadius:12}}>
              <h4 style={{margin:'0 0 .5rem'}}>Quick Facts</h4>
              <ul style={{margin:0,paddingLeft:'1.1rem'}}>
                <li>Location: Open to remote</li>
                <li>Experience: React • CSS • Machine Learning • Deep Learning • Agentic AI • Generative AI • Computer Vision • Python</li>
                <li>Favorite: Agents</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
      </div>
    </div>
  )
}
