import { mount, PageHero } from '../components/Layout'
import { pages } from '../content'
import { Plans } from '../sections/Offer'
import { Faq } from '../sections/Info'
import { Trial } from '../sections/People'

mount('planos.html', <>
  <PageHero {...pages.planos} />
  <Plans />
  <Faq />
  <Trial discount={false} />
</>)
