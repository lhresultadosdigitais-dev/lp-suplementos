<script setup lang="ts">
// Layout sem navbar fixa, conforme o original
</script>

<template>
  <div class="relative min-h-screen">
    <main>
      <slot />
    </main>

    <!-- Footer minimalista opcional ou removível conforme seu gosto -->
    <footer class="bg-slate-900 py-10 text-center px-4 border-t border-slate-800">
      <div class="max-w-6xl mx-auto text-white">
        <h4 class="font-bold text-xl mb-4 tracking-tight">Galileo Health</h4>
        <p class="text-slate-400 text-sm">&copy; 2024 Galileo Health. Todos os direitos reservados.</p>
        <p class="text-slate-500 text-xs mt-4 max-w-2xl mx-auto leading-relaxed">
          Este produto não é um medicamento. Não exceder a recomendação diária de consumo indicada na embalagem.
          Mantenha fora do alcance de crianças.
        </p>
      </div>
    </footer>
  </div>
</template>
