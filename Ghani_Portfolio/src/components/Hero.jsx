import React from 'react'
import pic from './pic.jpeg'

export default function Hero(){
  return (
    <div className="page">
      <div className="main-inner">
        <section className="hero section" aria-label="Hero">
          <div className="intro">
            <h1>Hi, I'm Ghani — AI Developer</h1>
            <p>AI-powered full-stack engineer specializing in intelligent systems. I build and fine-tune LLMs, design RAG architectures, and develop autonomous AI agents alongside high-performance React/Next.js frontends and scalable Python/Node backends. From prompt to production, I deliver secure, production-ready AI-native applications with clean architecture and rapid execution.</p>
            <div className="cta">
              <a className="btn" href="#/projects">View Projects</a>
              <a className="btn alt" href="#/contact">Contact Me</a>
            </div>
          </div>

          <div className="visual">
            <div className="card-float">
              <img src={pic} alt="Ghani" className="hero-pic" />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
