<!-- src/lib/components/tools/CityComparisonTool.svelte -->
<script lang="ts">
  // Mock data for initial UI build
  const cityA = { name: 'Austin, TX', score: 82 };
  const cityB = { name: 'Nashville, TN', score: 78 };
</script>

<div class="bg-white p-8 rounded-lg shadow-md">
  <h2 class="text-3xl font-bold text-slate-800 text-center mb-8">City vs. City Comparison</h2>
  
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
    <div class="text-center">
      <h3 class="text-2xl font-semibold text-slate-700">{cityA.name}</h3>
      <p class="text-6xl font-bold text-blue-600 mt-2">{cityA.score}</p>
      <p class="text-slate-500">Overall City Score™</p>
    </div>
    
    <div class="text-center">
      <h3 class="text-2xl font-semibold text-slate-700">{cityB.name}</h3>
      <p class="text-6xl font-bold text-blue-600 mt-2">{cityB.score}</p>
      <p class="text-slate-500">Overall City Score™</p>
    </div>
  </div>
  
  <!-- Detailed comparison rows will be added here -->
</div>
