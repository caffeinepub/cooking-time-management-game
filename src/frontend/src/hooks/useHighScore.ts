import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useHighScore() {
  const { actor, isFetching } = useActor();
  const queryClient = useQueryClient();

  const highScoreQuery = useQuery<number>({
    queryKey: ['highScore'],
    queryFn: async () => {
      if (!actor) return 0;
      const score = await actor.getHighScore();
      return Number(score);
    },
    enabled: !!actor && !isFetching
  });

  const updateHighScoreMutation = useMutation({
    mutationFn: async (newScore: number) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateHighScore(BigInt(newScore));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['highScore'] });
    }
  });

  return {
    highScore: highScoreQuery.data ?? 0,
    isLoading: highScoreQuery.isLoading,
    updateHighScore: updateHighScoreMutation.mutate
  };
}
