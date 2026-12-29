import { mount, PageHero } from '../components/Layout'
import { pages } from '../content'
import { Contact, Faq } from '../sections/Info'

mount('contato.html', <>
  <PageHero {...pages.contato} />
  <Contact />
  <Faq />
</>)
