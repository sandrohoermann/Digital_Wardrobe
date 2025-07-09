export interface IClothingItem {
  _id: string;
  scannerId: string;
  title: string;
  imagePath: string;
  inWardrobe: boolean;
  category: string;
  numWear: number;
  size: string;
  color: string;
  fav: boolean;
}
