export interface Product {
  name: string;
  brand: string;
  pricePence: number;
  stock: number;
  rating: number;
  tags: string[];
}

export interface SearchOptions {
  text?: string;
  minPricePence?: number;
  maxPricePence?: number;
  inStockOnly?: boolean;
  brands?: string[];
  minRating?: number;
  tag?: string;
}

// search returns the products that match every option given.
export function search(products: Product[], options: SearchOptions): Product[] {
  return products.filter((p) => {
    if (options.text && !p.name.toLowerCase().includes(options.text.toLowerCase())) return false;
    if (options.minPricePence !== undefined && p.pricePence < options.minPricePence) return false;
    if (options.maxPricePence !== undefined && p.pricePence > options.maxPricePence) return false;
    if (options.inStockOnly && p.stock === 0) return false;
    if (options.brands && !options.brands.includes(p.brand)) return false;
    if (options.minRating !== undefined && p.rating < options.minRating) return false;
    if (options.tag && !p.tags.includes(options.tag)) return false;
    return true;
  });
}
