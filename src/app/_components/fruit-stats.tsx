import { Card } from "@/components/ui/card"
import { Apple, Leaf, Droplets, Sparkles } from "lucide-react"

const stats = [
  {
    icon: Apple,
    value: "100+",
    label: "Frutas Disponíveis",
    color: "text-chart-1",
  },
  {
    icon: Leaf,
    value: "25+",
    label: "Famílias Botânicas",
    color: "text-primary",
  },
  {
    icon: Droplets,
    value: "50+",
    label: "Nutrientes Rastreados",
    color: "text-chart-2",
  },
  {
    icon: Sparkles,
    value: "100%",
    label: "Dados Frescos",
    color: "text-accent",
  },
]

export function FruitStats() {
  return (
    <section className="border-b border-border/50 bg-muted/30 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 bg-card p-6 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`rounded-xl bg-primary/10 p-3 ${stat.color} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
