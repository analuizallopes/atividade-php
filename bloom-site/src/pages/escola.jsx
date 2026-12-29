import { mount, PageHero } from '../components/Layout'
import { pages } from '../content'
import { About, Directors, Stats } from '../sections/About'
import { Teachers, Inclusive } from '../sections/People'

// O tour virtual (sections/Experience.jsx) saiu por enquanto: vai virar um vídeo da escola.
mount('escola.html', <>
  <PageHero {...pages.escola} />
  <About />
  <Directors />
  <Stats />
  <Teachers />
  <Inclusive />
</>)
