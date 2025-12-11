import { Button } from "@/components/ui/button"
import { Sparkles, Apple } from "lucide-react"

export function FruitHero() {
  return (
    <section className="relative overflow-hidden border-b border-border/50">
      {/* Background decorativo sutil */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          

          {/* Título principal */}
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl lg:text-7xl animate-fade-in text-balance">
            Descubra o Mundo das <span className="text-primary">Frutas</span>
          </h1>

          {/* Subtítulo */}
          <p className="mb-10 text-lg leading-relaxed text-muted-foreground sm:text-xl animate-fade-in-up text-pretty">
            Uma jornada deliciosa através de nutrientes, sabores e informações sobre suas frutas favoritas
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in-up">
            <a href="/frutas"><Button size="lg" className="gap-2 shadow-lg shadow-primary/20">
              <Apple className="h-5 w-5" />
              Explorar Frutas
            </Button></a>
            <Button size="lg" variant="outline">
              Ver Documentação
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
