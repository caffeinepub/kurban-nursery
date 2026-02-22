import { useState, useEffect } from 'react';
import { useSearch } from '@tanstack/react-router';
import { Category } from '../backend';
import { useProducts } from '../hooks/useQueries';
import ProductCard from '../components/ProductCard';
import CategoryFilter from '../components/CategoryFilter';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export default function ProductsPage() {
  const search = useSearch({ strict: false }) as { category?: Category };
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>(search.category || 'all');
  const { data: products, isLoading, error } = useProducts(selectedCategory);

  useEffect(() => {
    if (search.category) {
      setSelectedCategory(search.category);
    }
  }, [search.category]);

  return (
    <div className="container py-8 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Our Products</h1>
        <p className="text-muted-foreground">Discover our wide range of plants and gardening supplies</p>
      </div>

      <div className="mb-8">
        <CategoryFilter selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Failed to load products. Please try again later.</AlertDescription>
        </Alert>
      )}

      {isLoading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="h-48 w-full rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          ))}
        </div>
      ) : products && products.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={Number(product.id)} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No products found in this category.</p>
        </div>
      )}
    </div>
  );
}
