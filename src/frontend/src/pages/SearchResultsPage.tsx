import { useState, useEffect } from 'react';
import { useSearch } from '@tanstack/react-router';
import SearchBar from '../components/SearchBar';
import ProductCard from '../components/ProductCard';
import { useQuery } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';
import { Skeleton } from '@/components/ui/skeleton';
import { Search } from 'lucide-react';

export default function SearchResultsPage() {
  const search = useSearch({ strict: false }) as { q?: string };
  const [searchTerm, setSearchTerm] = useState(search.q || '');
  const { actor } = useActor();

  useEffect(() => {
    if (search.q) {
      setSearchTerm(search.q);
    }
  }, [search.q]);

  const { data: products, isLoading } = useQuery({
    queryKey: ['search', searchTerm],
    queryFn: async () => {
      if (!actor || !searchTerm.trim()) return [];
      return actor.searchProducts(searchTerm);
    },
    enabled: !!actor && !!searchTerm.trim(),
  });

  return (
    <div className="container py-8 animate-fade-in">
      <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Search Plants</h1>
      <p className="text-muted-foreground mb-8">Find the perfect plant for your space</p>

      <div className="max-w-2xl mb-8">
        <SearchBar onSearch={setSearchTerm} defaultValue={searchTerm} />
      </div>

      {searchTerm && (
        <>
          <p className="text-muted-foreground mb-6">
            {isLoading ? 'Searching...' : `Found ${products?.length || 0} results for "${searchTerm}"`}
          </p>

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
              <Search className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">No plants found matching your search.</p>
              <p className="text-sm text-muted-foreground mt-2">Try different keywords or browse all products.</p>
            </div>
          )}
        </>
      )}

      {!searchTerm && (
        <div className="text-center py-12">
          <Search className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
          <p className="text-muted-foreground">Enter a search term to find plants</p>
        </div>
      )}
    </div>
  );
}
