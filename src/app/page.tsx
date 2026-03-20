import Entry from '@/components/sections/Entry'
import Provocation from '@/components/sections/Provocation'
import Principles from '@/components/sections/Principles'
import Work from '@/components/sections/Work'
import Model from '@/components/sections/Model'
import Close from '@/components/sections/Close'

export default function Home() {
  return (
    <main className="relative">
      <Entry />
      <Provocation />
      <Principles />
      <Work />
      <Model />
      <Close />
    </main>
  )
}
