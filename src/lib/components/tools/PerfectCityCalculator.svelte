<!-- src/lib/components/tools/PerfectCityCalculator.svelte -->
<script lang="ts">
  // State for user preferences
  let priorities = {
    costOfLiving: 5,
    career: 5,
    nightlife: 5,
  };
</script>

<div class="bg-white p-8 rounded-lg shadow-md">
  <h2 class="text-3xl font-bold text-slate-800 text-center mb-8">Find Your Perfect City</h2>
  
  <div class="space-y-6">
    <div>
      <label for="costOfLiving" class="block text-lg font-medium text-slate-700">How important is Cost of Living?</label>
      <input type="range" min="1" max="10" bind:value={priorities.costOfLiving} class="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
    </div>
    
    <div>
      <label for="career" class="block text-lg font-medium text-slate-700">How important are Career Opportunities?</label>
      <input type="range" min="1" max="10" bind:value={priorities.career} class="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
    </div>
    
    <div>
      <label for="nightlife" class="block text-lg font-medium text-slate-700">How important is Nightlife & Social Scene?</label>
      <input type="range" min="1" max="10" bind:value={priorities.nightlife} class="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
    </div>
  </div>
  
  <div class="text-center mt-8">
    <button class="px-8 py-4 text-lg font-semibold rounded-md text-white bg-blue-600 hover:bg-blue-700">
      Calculate My Cities
    </button>
  </div>
</div>
