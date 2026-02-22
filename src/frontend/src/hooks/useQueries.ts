import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Category, Product } from '../backend';

export function useProducts(category: Category | 'all') {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products', category],
    queryFn: async () => {
      if (!actor) return [];
      
      if (category === 'all') {
        // Get all products by fetching from all categories
        const [flowering, fruit, indoor, pots] = await Promise.all([
          actor.getProductsByCategory(Category.FloweringPlants),
          actor.getProductsByCategory(Category.FruitPlants),
          actor.getProductsByCategory(Category.IndoorShowPlants),
          actor.getProductsByCategory(Category.PotsFertilizers),
        ]);
        return [...flowering, ...fruit, ...indoor, ...pots];
      }
      
      return actor.getProductsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProductDetail(productId: string | undefined) {
  const { actor, isFetching } = useActor();

  return useQuery<Product | null>({
    queryKey: ['product', productId],
    queryFn: async () => {
      if (!actor || !productId) return null;
      
      // Get all products and find the one with matching ID
      const [flowering, fruit, indoor, pots] = await Promise.all([
        actor.getProductsByCategory(Category.FloweringPlants),
        actor.getProductsByCategory(Category.FruitPlants),
        actor.getProductsByCategory(Category.IndoorShowPlants),
        actor.getProductsByCategory(Category.PotsFertilizers),
      ]);
      
      const allProducts = [...flowering, ...fruit, ...indoor, ...pots];
      return allProducts.find((p) => p.id.toString() === productId) || null;
    },
    enabled: !!actor && !isFetching && !!productId,
  });
}

export function useCareTips(productId: string | undefined) {
  const { actor, isFetching } = useActor();

  return useQuery<string | null>({
    queryKey: ['care-tips', productId],
    queryFn: async () => {
      if (!actor || !productId) return null;
      return actor.getPlantCareTips(BigInt(productId));
    },
    enabled: !!actor && !isFetching && !!productId,
  });
}
