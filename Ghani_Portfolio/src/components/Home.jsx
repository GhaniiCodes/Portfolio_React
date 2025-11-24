import React from 'react'
import Hero from './Hero'

export default function Home(){
  return (
    <div className="page">
      <div className="main-inner">
        <section className="home-intro section">
          <h2 className="topic">Welcome</h2>
          <p className="bio">Hello — I'm Ghani. I build beautiful, interactive interfaces and AI-powered tools. Explore my work, read about my skills, or get in touch.</p>
        </section>
      </div>

      <Hero />
    </div>
  )
}
