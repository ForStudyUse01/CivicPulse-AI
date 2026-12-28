import { useEffect } from 'react'
import { observePage } from '../lib/motion'
import { Challenge } from '../sections/Challenge'
import { Demo } from '../sections/Demo'
import { Features } from '../sections/Features'
import { Finale } from '../sections/Finale'
import { Hero } from '../sections/Hero'
import { HowItWorks } from '../sections/HowItWorks'
import { Impact } from '../sections/Impact'
import { Journey } from '../sections/Journey'
import { Showcase } from '../sections/Showcase'
import { Stack } from '../sections/Stack'
import { Vision } from '../sections/Vision'

export default function Landing() {
  useEffect(() => observePage(), [])
  return (
    <>
      <Hero />
      <Challenge />
      <Vision />
      <HowItWorks />
      <Features />
      <Demo />
      <Stack />
      <Impact />
      <Showcase />
      <Journey />
      <Finale />
    </>
  )
}
