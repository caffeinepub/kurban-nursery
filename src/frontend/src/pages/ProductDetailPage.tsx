import { useParams, useNavigate } from '@tanstack/react-router';
import { useProductDetail, useCareTips } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ShoppingCart, ArrowLeft, Package } from 'lucide-react';
import PlantCareInfo from '../components/PlantCareInfo';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';
import { toast } from 'sonner';
import { useState } from 'react';

export default function ProductDetailPage() {
  const { productId } = useParams({ strict: false });
  const navigate = useNavigate();
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [isAdding, setIsAdding] = useState(false);

  const { data: product, isLoading: productLoading } = useProductDetail(productId);
  const { data: careTips } = useCareTips(productId);

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      if (!actor || !product) throw new Error('Actor or product not initialized');
      await actor.addToCart(product.id, BigInt(1));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Added to cart!', {
        description: `${product?.name} has been added to your cart.`,
      });
      setIsAdding(false);
    },
    onError: (error) => {
      toast.error('Failed to add to cart', {
        description: error instanceof Error ? error.message : 'Please try again.',
      });
      setIsAdding(false);
    },
  });

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCartMutation.mutate();
  };

  if (productLoading) {
    return (
      <div className="container py-8">
        <Skeleton className="h-8 w-32 mb-6" />
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="h-96 w-full rounded-lg" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-8 text-center">
        <p className="text-muted-foreground">Product not found.</p>
        <Button onClick={() => navigate({ to: '/products' })} className="mt-4">
          Back to Products
        </Button>
      </div>
    );
  }

  const isPlant = product.category !== 'PotsFertilizers';

  return (
    <div className="container py-8 animate-fade-in">
      <Button variant="ghost" onClick={() => navigate({ to: '/products' })} className="mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Products
      </Button>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <Card>
          <CardContent className="p-8 flex items-center justify-center bg-muted/30">
            <Package className="h-48 w-48 text-muted-foreground/20" />
          </CardContent>
        </Card>

        <div className="space-y-6">
          <div>
            <Badge className="mb-3">
              {product.category === 'FloweringPlants' && 'Flowering Plants'}
              {product.category === 'FruitPlants' && 'Fruit Plants'}
              {product.category === 'IndoorShowPlants' && 'Indoor Plants'}
              {product.category === 'PotsFertilizers' && 'Pots & Fertilizers'}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-3">{product.name}</h1>
            <p className="text-muted-foreground text-lg">{product.description}</p>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-primary">₹{Number(product.price)}</span>
            <span className="text-muted-foreground">
              {Number(product.stock) > 0 ? `${Number(product.stock)} in stock` : 'Out of stock'}
            </span>
          </div>

          <div className="flex gap-3">
            <Button
              size="lg"
              className="flex-1"
              onClick={handleAddToCart}
              disabled={Number(product.stock) === 0 || isAdding}
            >
              <ShoppingCart className="h-5 w-5 mr-2" />
              {isAdding ? 'Adding...' : 'Add to Cart'}
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate({ to: '/cart' })}>
              View Cart
            </Button>
          </div>
        </div>
      </div>

      {isPlant && (
        <div className="max-w-2xl">
          <PlantCareInfo water={product.water} sunlight={product.sunlight} careTips={product.careTips} />
          {careTips && (
            <Card className="mt-4">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Additional Care Information</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-line">{careTips}</p>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
