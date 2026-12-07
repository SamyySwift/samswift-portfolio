import Hero from '../sections/Hero'
import Summary from '../sections/Summary'
import Work from '../sections/Work'
import Shipped from '../sections/Shipped'
import Experience from '../sections/Experience'
import Tools from '../sections/Tools'
import Credentials from '../sections/Credentials'
import Contact from '../sections/Contact'
import { useDocumentTitle } from '../engine/react'
import { site } from '../data/site'

export default function Home() {
  useDocumentTitle(
    `${site.name} | ${site.role}`,
    'AI engineer in Abuja building LangGraph agents with human approval, self-checking RAG and computer vision in production. Open to AI engineer roles.',
    '/',
  )
  return (
    <>
      <Hero />
      <Summary />
      <Work />
      <Shipped />
      <Experience />
      <Tools />
      <Credentials />
      <Contact />
    </>
  )
}
