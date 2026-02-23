import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGetHighScore() {
  const { actor, isFetching } = useActor();

  return useQuery<number>({
    queryKey: ['highScore'],
    queryFn: async () => {
      if (!actor) return 0;
      const score = await actor.getHighScore();
      return Number(score);
    },
    enabled: !!actor && !isFetching
  });
}
