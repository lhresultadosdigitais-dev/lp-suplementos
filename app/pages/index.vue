<script setup lang="ts">
import { ArrowRight, Sparkles } from 'lucide-vue-next'
import { PRODUCTS } from '~/../shared/constants/products'

// Mapeando as rotas para cada produto
const productRoutes: Record<string, string> = {
  'cabelo-pele-unhas': '/cabelo-pele-unha',
  'colageno-tipo-ii': '/colageno',
  'coenzima-q10': '/coenzima-q10',
  'melatonina': '/melatonina',
  'trimagnesio-curcuma': '/trimagnesio-curcuma',
  'omega-3-premium': '/omega-3'
}

const displayProducts = PRODUCTS.map(p => ({
  ...p,
  route: productRoutes[p.id] || '/'
}))
</script>

<template>
  <div class="min-h-screen bg-slate-950 font-sans text-white overflow-x-hidden selection:bg-purple-500/30">
    
    <!-- Background Decor -->
    <div class="fixed inset-0 z-0">
      <div class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/20 blur-[120px]"></div>
      <div class="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px]"></div>
      <div class="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-amber-900/10 blur-[120px]"></div>
      <!-- CSS Noise Overlay -->
      <div class="absolute inset-0 opacity-[0.03] pointer-events-none noise-bg"></div>
    </div>

    <!-- Main Content -->
    <main class="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12 md:py-20">
      
      <!-- Header / Logo -->
      <div class="text-center mb-12 md:mb-16">
        <div class="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-6 backdrop-blur-md">
          <Sparkles class="w-4 h-4 text-amber-400" />
          <span class="text-xs font-bold tracking-widest uppercase text-slate-300">Bio-Tecnologia Premium</span>
        </div>
        <h1 class="text-4xl md:text-6xl font-black tracking-tighter mb-4">
          GALILEO <span class="text-[#dfb754]">HEALTH</span>
        </h1>
        <p class="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
          Nutrição de elite e ciência avançada para quem busca o extraordinário. Clique em um produto para explorar.
        </p>
      </div>

      <!-- Products Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto w-full">
        <NuxtLink 
          v-for="p in displayProducts" 
          :key="p.id"
          :to="p.route"
          class="group relative bg-white/5 border border-white/10 rounded-[2.5rem] p-8 transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:-translate-y-2 overflow-hidden flex flex-col items-center text-center"
        >
          <!-- Product Glow -->
          <div 
            class="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[80px] opacity-0 group-hover:opacity-40 transition-opacity duration-700"
            :style="{ backgroundColor: p.color }"
          ></div>

          <!-- Image Container -->
          <div class="relative h-48 w-full flex items-center justify-center mb-8 transform transition-transform duration-700 group-hover:scale-110">
             <NuxtImg :src="p.image" :alt="p.name" class="h-full object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)]" loading="lazy" format="webp" />
          </div>

          <!-- Info -->
          <div class="relative z-10 w-full">
            <h2 class="text-xl md:text-2xl font-bold mb-2 group-hover:text-white transition-colors">{{ p.name }}</h2>
            <p class="text-slate-400 text-sm mb-6 leading-relaxed line-clamp-2">
              {{ p.tagline }}
            </p>
            
            <div class="inline-flex items-center space-x-2 text-sm font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
              <span :style="{ color: p.color }">Explorar Protocolo</span>
              <ArrowRight class="w-4 h-4" :style="{ color: p.color }" />
            </div>
          </div>
        </NuxtLink>
      </div>

      <!-- Footer Info -->
      <div class="mt-20 text-center border-t border-white/5 pt-12 w-full max-w-4xl mx-auto">
        <div class="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
           <div class="flex items-center space-x-2">
             <div class="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-bold text-xs">ISO</div>
             <span class="text-xs font-bold uppercase tracking-tighter">Padrão Farmacêutico</span>
           </div>
           <div class="flex items-center space-x-2">
             <div class="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-bold text-xs uppercase">100%</div>
             <span class="text-xs font-bold uppercase tracking-tighter">Ativos Puros</span>
           </div>
           <div class="flex items-center space-x-2">
             <div class="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center font-bold text-xs">SOFT</div>
             <span class="text-xs font-bold uppercase tracking-tighter">Tecnologia Softgel</span>
           </div>
        </div>
      </div>

    </main>

  </div>
</template>

<style>
.noise-bg {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}

/* Custom transitions for Nuxt */
.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
