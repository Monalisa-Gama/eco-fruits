import { cacheLife } from "next/cache";

export async function fetchFruitImage(fruitName: string, genus: string): Promise<string> {
'use cache'
cacheLife('days')
    const PIXABAY_API_KEY = '53668105-cf597184ae58cd45144babc49';
  
  
    try {
    // Tenta buscar com o nome comum
    const searchQueries = [
      `${fruitName} fruit`,      // "apple fruit"
      `${fruitName}`,            // "apple"
      `${genus} fruit`,          // "malus fruit" (gênero)
      `${fruitName} fresh`,      // "apple fresh"
      `${fruitName} organic`,    // "apple organic"
    ];
    
    let imageUrl = '';
    
    // Tenta cada query até encontrar uma imagem
    for (const query of searchQueries) {
      const response = await fetch(
        `https://pixabay.com/api/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(query)}&image_type=photo&per_page=3`
      );
      
      if (!response.ok) continue;
      
      const data: PixabayResponse = await response.json();
      
      if (data.hits.length > 0) {
        // Prioriza imagens mais largas (melhor para cards)
        const bestImage = data.hits.sort((a, b) => b.imageWidth - a.imageWidth)[0];
        imageUrl = bestImage.largeImageURL || bestImage.webformatURL;
        break;
      }
    }
    
    // Fallback: imagem padrão se não encontrar
    return imageUrl || '/images/default-fruit.jpg';
    
  } catch (error) {
    console.error('Erro ao buscar imagem:', error);
    return '/images/default-fruit.jpg';
  }
}