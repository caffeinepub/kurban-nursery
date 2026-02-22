import { Product } from '../backend';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Droplets, Sun, Info } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';
import { toast } from 'sonner';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [isAdding, setIsAdding] = useState(false);

  const addToCartMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addToCart(product.id, BigInt(1));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      toast.success('Added to cart!', {
        description: `${product.name} has been added to your cart.`,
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

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdding(true);
    addToCartMutation.mutate();
  };

  const getCategoryColor = (category: Product['category']) => {
    switch (category) {
      case 'FloweringPlants':
        return 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200';
      case 'FruitPlants':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'IndoorShowPlants':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'PotsFertilizers':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const formatCategory = (category: Product['category']) => {
    switch (category) {
      case 'FloweringPlants':
        return 'Flowering Plants';
      case 'FruitPlants':
        return 'Fruit Plants';
      case 'IndoorShowPlants':
        return 'Indoor Plants';
      case 'PotsFertilizers':
        return 'Pots & Fertilizers';
      default:
        return category;
    }
  };

  const isPlant = product.category !== 'PotsFertilizers';

  return (
    <Card
      className="group cursor-pointer hover:shadow-botanical transition-all duration-300 overflow-hidden"
      onClick={() => navigate({ to: '/product/$productId', params: { productId: product.id.toString() } })}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg font-display group-hover:text-primary transition-colors">
            {product.name}
          </CardTitle>
          <Badge className={getCategoryColor(product.category)} variant="secondary">
            {formatCategory(product.category)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{product.description}</p>
        
        {isPlant && (
          <div className="flex gap-4 text-xs text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Droplets className="h-3.5 w-3.5 text-blue-500" />
              <span>{product.water}</span>
            </div>
            <div className="flex items-center gap-1">
              <Sun className="h-3.5 w-3.5 text-yellow-500" />
              <span>{product.sunlight}</span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-primary">₹{Number(product.price)}</p>
            <p className="text-xs text-muted-foreground">
              {Number(product.stock) > 0 ? `${Number(product.stock)} in stock` : 'Out of stock'}
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-0 gap-2">
        <Button
          className="flex-1"
          onClick={handleAddToCart}
          disabled={Number(product.stock) === 0 || isAdding}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {isAdding ? 'Adding...' : 'Add to Cart'}
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={(e) => {
            e.stopPropagation();
            navigate({ to: '/product/$productId', params: { productId: product.id.toString() } });
          }}
        >
          <Info className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
