<!--
  This will be the template for a city page.
  e.g., /cities/los-angeles
  It will display all the statistics and our proprietary scores for the city.
-->
<script lang="ts">
  import type { City, Statistic, CityScores } from '$lib/types';

  export let data: { city: City; stats: Statistic[]; scores: CityScores };
</script>

<h1>{data.city.name}</h1>

<h2>City Score™: {data.scores.overallScore}/100</h2>

<div>
  <h3>Persona Scores:</h3>
  <p>Digital Nomad Score: {data.scores.digitalNomadScore}/100</p>
  <p>Young Family Score: {data.scores.youngFamilyScore}/100</p>
  <p>Retiree Score: {data.scores.retireeScore}/100</p>
</div>

<div>
  <h3>Core Statistics:</h3>
  <ul>
    {#each data.stats as stat}
      <li>{stat.name}: {stat.value}</li>
    {/each}
  </ul>
</div>
