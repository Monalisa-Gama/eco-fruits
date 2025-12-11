'use client'
import { Button } from "@/components/ui/button"
import { Apple, ArrowLeft, GitCompare } from "lucide-react"
import Link from "next/link"
import { notFound, useParams } from "next/navigation"

type PageFruitInfoProps = {
    fruit: Fruit
    image: string
}

export function PageFruitInfo({fruit, image}: PageFruitInfoProps){




  const getNutritionArray = (nutritions: Nutritions) => [
    { 
      label: 'Calorias', 
      value: nutritions.calories, 
      unit: 'kcal', 
      max: 200, 
      color: 'bg-orange-500' 
    },
    { 
      label: 'Gorduras', 
      value: nutritions.fat, 
      unit: 'g', 
      max: 20, 
      color: 'bg-yellow-500' 
    },
    { 
      label: 'Açúcar', 
      value: nutritions.sugar, 
      unit: 'g', 
      max: 50, 
      color: 'bg-pink-500' 
    },
    { 
      label: 'Carboidratos', 
      value: nutritions.carbohydrates, 
      unit: 'g', 
      max: 100, 
      color: 'bg-blue-500' 
    },
    { 
      label: 'Proteína', 
      value: nutritions.protein, 
      unit: 'g', 
      max: 30, 
      color: 'bg-green-500' 
    },
  ];


return (
  <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/20">
    {/* Header */}
    <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-6">
        <Link
          href="/frutas"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para a lista
        </Link>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-primary/10 animate-fade-in">
              <Apple className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-foreground text-balance animate-fade-in-up">{fruit.name}</h1>
              <p className="text-muted-foreground italic animate-fade-in-up" style={{ animationDelay: "100ms" }}>
                {fruit.genus}
              </p>
            </div>
          </div>

          <Button
            className="animate-fade-in-up gap-2 bg-transparent"
            style={{ animationDelay: "200ms" }}
            variant="outline"
            asChild
          >
            <Link href={`/frutas/${fruit.id}/comparar`}>
              <GitCompare className="w-4 h-4" />
              Comparar com outra fruta
            </Link>
          </Button>
        </div>
      </div>
    </header>

    {/* Main Content */}
    <main className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="w-full mb-5 flex items-center justify-center">
        <img
          src = {image}
          alt={fruit.name}
          className="h-80 object-contain outline-5 rounded-lg " 
        />
      </div>
      {/* Info Card */}
      <div
        className="bg-card/80 backdrop-blur-sm rounded-lg border border-border/50 p-8 mb-4 animate-fade-in-up"
        style={{ animationDelay: "300ms" }}
      >
        <h2 className="text-xl font-semibold text-foreground mb-4">Classificação Botânica</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Gênero</p>
            <p className="text-foreground italic">{fruit.genus}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Família</p>
            <p className="text-foreground">{fruit.family}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Ordem</p>
            <p className="text-foreground">{fruit.order}</p>
          </div>
        </div>
      </div>

      {/* Nutrition Card */}
      <div
        className="bg-card/80 backdrop-blur-sm rounded-lg border border-border/50 p-8 animate-fade-in-up"
        style={{ animationDelay: "400ms" }}
      >
        <h2 className="text-xl font-semibold text-foreground mb-6">Informações Nutricionais</h2>
        <div className="space-y-6">
          {getNutritionArray(fruit.nutritions).map((item, index) => (
            <div key={item.label} className="animate-fade-in-up" style={{ animationDelay: `${500 + index * 50}ms` }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">{item.label}</span>
                <span className="text-sm font-semibold text-foreground">
                  {item.value}
                  <span className="text-muted-foreground ml-0.5">{item.unit}</span>
                </span>
              </div>
              <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className={`absolute inset-y-0 left-0 ${item.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{
                    width: `${Math.min((item.value / item.max) * 100, 100)}%`,
                    animationDelay: `${500 + index * 50}ms`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  </div>
)


}