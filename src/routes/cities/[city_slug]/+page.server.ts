import type { PageServerLoad } from './$types';
import type { City, Statistic, CityScores } from '$lib/types';

export const load: PageServerLoad = ({ params }) =&gt; {
  // Mock data for prototype
  const citySlug = params.city_slug;
  const mockCity = {
    name: citySlug.charAt(0).toUpperCase() + citySlug.slice(1).replace(/-/g, ' '),
    slug: citySlug
  };

  const mockStats: Statistic[] = [
    { name: 'Population', value: '3.8M' },
    { name: 'Cost of Living Index', value: '120' },
    { name: 'Crime Rate', value: 'Low' },
    { name: 'Median Home Price', value: '$750k' }
  ];

  const mockScores: CityScores = {
    overallScore: 82,
    digitalNomadScore: 90,
    youngFamilyScore: 75,
    retireeScore: 85
  };

  return {
    city: mockCity,
    stats: mockStats,
    scores: mockScores
  };
};
