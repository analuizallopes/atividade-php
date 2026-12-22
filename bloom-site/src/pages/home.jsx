import { mount } from '../components/Layout'
import Hero from '../sections/Hero'
import { Intro, CoursesPreview, Explore } from '../sections/Home'
import { Stats } from '../sections/About'
import { Trial } from '../sections/People'
import { Testimonials } from '../sections/Offer'

mount('index.html', <>
  <Hero />
  <Intro />
  <Stats />
  <CoursesPreview />
  <Explore />
  <Trial />
  <Testimonials />
</>)
