import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { CartItem } from '../backend';

export function useCart() {
  const { actor, isFetching } = useActor();

  return useQuery<CartItem[]>({
    queryKey: ['cart'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.viewCart();
    },
    enabled: !!actor && !isFetching,
  });
}
