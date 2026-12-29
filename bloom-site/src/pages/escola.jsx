import { mount, PageHero } from '../components/Layout'
import { pages } from '../content'
import { About, Directors, Stats, NewCampus } from '../sections/About'
import { Teachers, Inclusive } from '../sections/People'

// O tour virtual (sections/Experience.jsx) saiu por enquanto: vai virar um vídeo da escola.
mount('escola.html', <>
  <PageHero {...pages.escola} />
  <About />
  <NewCampus />
  <Directors />
  <Stats />
  <Teachers />
  <Inclusive />
</>)
