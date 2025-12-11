'use client'
import { Button } from "@/components/ui/button"
import { Apple, Search, ArrowLeft } from "lucide-react"
import { useMemo, useState } from "react"
import Link from "next/link"

type listaFrutasProps = {
    fruits: Fruit[]
}

export default function listaFrutas({ fruits }: listaFrutasProps) {


    const [searchQuery, setSearchQuery] = useState("")

    const filteredFruits = useMemo(() => {
        if (!searchQuery.trim()) return fruits

        const query = searchQuery.toLowerCase()
        return fruits.filter((fruit) => {
        const searchableText = `
            ${fruit.name}
            ${fruit.genus}
            ${fruit.family}
            ${fruit.order}
            ${fruit.nutritions.calories}
            ${fruit.nutritions.sugar}
            ${fruit.nutritions.carbohydrates}
            ${fruit.nutritions.protein}
            ${fruit.nutritions.fat}
        `.toLowerCase()

        return searchableText.includes(query)
        })
    }, [searchQuery])


    filteredFruits.sort((a, b) => a.name.localeCompare(b.name));



    return (
        
        <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-accent/20">
            {/* Header */}
            <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-10">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-primary/10">
                            <Apple/>
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-foreground text-balance">Lista de Frutas</h1>
                            <p className="text-muted-foreground text-sm">Catálogo completo com {filteredFruits.length} frutas</p>
                        </div>
                    </div>
                    <div >
                        <div className="mt-4 relative max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                            type="text"
                            placeholder="Buscar por nome, família, gênero..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                            />
                            {searchQuery && (
                            <button
                                onClick={() => setSearchQuery("")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Limpar
                            </button>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-12 max-w-4xl">
                <div className="mb-8 flex justify-start">
                    <Link href="/">
                        <Button
                            variant="ghost"
                            className="mb-6 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Voltar para lista
                        </Button>
                    </Link>
                </div>

                <div className="bg-card/80 backdrop-blur-sm rounded-lg border border-border/50 overflow-hidden">
                    <ul className="divide-y divide-border/50">
                        {filteredFruits.map((fruit, index) => (
                            <Link href={`/frutas/${fruit.id}`}>
                            <li
                                key={fruit.id}
                                className="p-6 hover:bg-accent/5 transition-all duration-300 animate-fade-in-up group"
                                style={{ animationDelay: `${index * 30}ms` }}
                            >
                                <div className="flex items-start justify-between gap-6">
                                    {/* Left Side - Main Info */}
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="p-1.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                                <span className="text-2xl">{fruit.name.charAt(0)}</span>
                                            </div>
                                            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                                                {fruit.name}
                                            </h3>
                                        </div>

                                        <div className="ml-11 space-y-1">
                                            <p className="text-sm text-muted-foreground">
                                              <span className="font-medium">Gênero:</span> <span className="italic">{fruit.genus}</span>
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                <span className="font-medium">Família:</span> {fruit.family}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                <span className="font-medium">Ordem:</span> {fruit.order}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Right Side - Nutritional Info */}
                                    <div className="flex-shrink-0 text-right space-y-1">
                                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Nutrição</p>
                                        <p className="text-sm text-foreground">
                                            <span className="font-semibold text-primary">{fruit.nutritions.calories}</span> cal
                                        </p>
                                        <p className="text-xs text-muted-foreground">{fruit.nutritions.sugar}g açúcar</p>
                                        <p className="text-xs text-muted-foreground">{fruit.nutritions.carbohydrates}g carboidratos</p>
                                        <p className="text-xs text-muted-foreground">{fruit.nutritions.protein}g proteína</p>
                                        <p className="text-xs text-muted-foreground">{fruit.nutritions.fat}g gordura</p>
                                    </div>
                                </div>
                            </li>
                            </Link>
                        ))}
                    </ul>
                </div>
            </main>
        </div>
       

    )
}