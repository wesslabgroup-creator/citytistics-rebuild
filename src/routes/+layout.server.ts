import type { CityScores } from '$lib/types';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = () => {
  // Mock global data
  const scores: CityScores = {
    overallScore: 85,
    digitalNomadScore: 92,
    youngFamilyScore: 78,
    retireeScore: 88
  };
  return { scores };
};
