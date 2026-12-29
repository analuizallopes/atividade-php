import { mount, PageHero } from '../components/Layout'
import { pages } from '../content'
import { Courses, Levels, Formats, Reasons } from '../sections/Learning'
import { Online } from '../sections/Offer'
import { Trial } from '../sections/People'

mount('cursos.html', <>
  <PageHero {...pages.cursos} />
  <Courses />
  <Levels />
  <Formats />
  <Reasons />
  <Online />
  <Trial />
</>)
