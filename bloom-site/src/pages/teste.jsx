import { mount, PageHero } from '../components/Layout'
import { pages } from '../content'
import { LevelQuiz } from '../sections/People'
import { Tips } from '../sections/Info'

mount('teste.html', <>
  <PageHero {...pages.teste} />
  <LevelQuiz />
  <Tips />
</>)
