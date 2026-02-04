<!--
  This will be the template for a state page.
  e.g., /california
  It will load the state's data and list its major cities.
-->
<script lang="ts">
  import type { State, City } from '$lib/types';

  export let data: { state: State; cities: City[] };
</script>

<h1>{data.state.name}</h1>
<p>Top cities in {data.state.name}:</p>
<ul>
  {#each data.cities as city}
    <li><a href="/cities/{city.slug}">{city.name}</a></li>
  {/each}
</ul>
