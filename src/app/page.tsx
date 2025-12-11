import { FruitHero } from "./_components/fruit-hero"
import { FruitGrid } from "./_components/fruit-grid"
import { FruitStats } from "./_components/fruit-stats"


export default function Home() {
  return (
    <main className="min-h-screen">
      <FruitHero />
      {//<FruitStats />
}
      <FruitGrid />
    </main>
  )
}
