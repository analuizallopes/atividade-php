import { mount, PageHero } from '../components/Layout'
import { pages } from '../content'
import Experience from '../sections/Experience'
import { About, Directors, Stats } from '../sections/About'
import { Teachers, Inclusive } from '../sections/People'
import { Events, Results } from '../sections/Offer'

mount('escola.html', <>
  <PageHero {...pages.escola} />
  <Experience />
  <About />
  <Directors />
  <Stats />
  <Teachers />
  <Inclusive />
  <Events />
  <Results />
</>)
