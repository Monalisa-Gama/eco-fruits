type Nutritions = {
    calories: number;
    fat: number;
    sugar: number;
    carbohydrates: number;
    protein: number;
}

type Fruit = {
    name: string;
    id: number;
    family: string;
    order: string;
    genus: string;
    nutritions: Nutritions;
    
}

type PixabayImage = {
  id: number;
  webformatURL: string;
  largeImageURL: string;
  imageWidth: number;
  imageHeight: number;
  tags: string;
};

type PixabayResponse = {
  hits: PixabayImage[];
  total: number;
  totalHits: number;
};