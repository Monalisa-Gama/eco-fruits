 import { PageFruitInfo } from "./_components/fruit-page-info"
 import { carregarGenerico } from "../../_util/carregar-generico"
 import { fetchFruitImage } from "../../_util/carregar-imagem"

type PageProps = {
  params: Promise<{
    id: string
  }>
}

export default async function FruitPage({params}: PageProps) {
    
    const resolvedParams = await params
    const id = resolvedParams.id
    const fruit = await carregarGenerico(`https://fruityvice.com/api/fruit/${id}`) as Fruit;
    const fruit_image = await fetchFruitImage(fruit.name, fruit.genus);


    return(
      <div>
        {
          <PageFruitInfo fruit={fruit} image={fruit_image} />
        }
      </div>
    )
    


}

