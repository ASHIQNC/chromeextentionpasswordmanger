export interface Order {
  id: string;
  platform: 'Amazon' | 'Flipkart';
  productName: string;
  price: number;
  date: string;
}
