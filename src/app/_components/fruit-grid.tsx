import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Zap, Heart, Star } from "lucide-react"

const fruits = [
  {
    name: "Maçã",
    family: "Rosaceae",
    calories: "52 kcal",
    benefits: "Rica em fibras",
    icon: "🍎",
    color: "bg-chart-1/10",
  },
  {
    name: "Banana",
    family: "Musaceae",
    calories: "89 kcal",
    benefits: "Alto em potássio",
    icon: "🍌",
    color: "bg-chart-4/10",
  },
  {
    name: "Morango",
    family: "Rosaceae",
    calories: "32 kcal",
    benefits: "Antioxidantes",
    icon: "🍓",
    color: "bg-chart-5/10",
  },
  {
    name: "Laranja",
    family: "Rutaceae",
    calories: "47 kcal",
    benefits: "Vitamina C",
    icon: "🍊",
    color: "bg-accent/10",
  },
  {
    name: "Uva",
    family: "Vitaceae",
    calories: "69 kcal",
    benefits: "Resveratrol",
    icon: "🍇",
    color: "bg-chart-3/10",
  },
  {
    name: "Melancia",
    family: "Cucurbitaceae",
    calories: "30 kcal",
    benefits: "Hidratação",
    icon: "🍉",
    color: "bg-chart-2/10",
  },
]

export function FruitGrid() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header da seção */}
        <div className="mb-12 text-center">
          <Badge variant="outline" className="mb-4">
            <Star className="mr-1 h-3 w-3" />
            Populares
          </Badge>
          <h2 className="text-4xl font-bold text-foreground text-balance">Frutas em Destaque</h2>
          <p className="mt-4 text-lg text-muted-foreground text-pretty">
            Explore informações nutricionais e benefícios das frutas mais populares
          </p>
        </div>

        {/* Grid de frutas */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fruits.map((fruit, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-border/50 bg-card p-6 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 animate-fade-in-up cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Ícone da fruta */}
              <div
                className={`mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl ${fruit.color} text-4xl transition-transform duration-300 group-hover:scale-110`}
              >
                {fruit.icon}
              </div>

              {/* Nome e família */}
              <h3 className="mb-2 text-2xl font-semibold text-foreground">{fruit.name}</h3>
              <p className="mb-4 text-sm text-muted-foreground">{fruit.family}</p>

              {/* Informações */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Zap className="h-4 w-4 text-accent" />
                  <span className="text-foreground font-medium">{fruit.calories}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Heart className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">{fruit.benefits}</span>
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">E muito mais para descobrir...</p>
        </div>
      </div>
    </section>
  )
}
