export interface CarrotItem {
  id: string;
  title: string;
  price: string;
  region: string;
  imageUrl: string;
  link: string;
}

export interface SearchResult {
  items: CarrotItem[];
  hasMore: boolean; // For potential pagination
}
