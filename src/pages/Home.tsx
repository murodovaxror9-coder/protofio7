import { About } from '../sections/About'
import { AITools } from '../sections/AITools'
import { Certificates } from '../sections/Certificates'
import { Contact } from '../sections/Contact'
import { Experience } from '../sections/Experience'
import { Hero } from '../sections/Hero'
import { OtherProjects } from '../sections/OtherProjects'
import { Services } from '../sections/Services'
import { TechStack } from '../sections/TechStack'
import { Testimonials } from '../sections/Testimonials'

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <TechStack />
      <Experience />
      <OtherProjects />
      <AITools />
      <Certificates />
      <Testimonials />
      <Contact />
    </>
  )
}
