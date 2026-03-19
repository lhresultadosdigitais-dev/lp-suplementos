<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PRODUCTS } from '~/../shared/constants/products'
import { Zap, Activity, ShieldCheck, Play, ArrowLeft } from 'lucide-vue-next'

const route = useRoute()
const productId = route.params.id as string
const product = PRODUCTS.find(p => p.id === productId)

if (!product) {
  throw createError({ statusCode: 404, statusMessage: 'Produto não encontrado' })
}

// GSAP context management
let ctx: gsap.Context
onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)
  ctx = gsap.context(() => {
    gsap.from('.hero-content > *', {
      y: 40,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: 'power3.out'
    })
  })
})

onUnmounted(() => {
  if (ctx) ctx.revert()
})
</script>

<template>
  <div class="relative bg-[#0A0A14] text-[#F0EFF4]">
    <!-- Navbar Custom for Detail -->
    <nav class="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl glass-morphism rounded-full px-6 py-4 flex items-center justify-between">
      <NuxtLink to="/" class="text-white/50 hover:text-white flex items-center space-x-2 text-xs font-bold uppercase tracking-widest transition-colors">
        <ArrowLeft class="w-4 h-4" />
        <span>Voltar</span>
      </NuxtLink>
      <div class="text-white font-bold text-xl tracking-tighter">
        GALILEO <span class="text-plasma">HEALTH</span>
      </div>
      <button class="bg-plasma text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-lg shadow-plasma/20">
        COMPRAR
      </button>
    </nav>

    <!-- Shared Hero & Sections (Reusable Pattern) -->
    <!-- Note: In a real app, these sections would be extracted to components -->
    <section class="relative h-[100dvh] w-full flex items-end overflow-hidden">
      <div class="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover grayscale opacity-30" alt="Detail background">
        <div class="absolute inset-0 bg-gradient-to-t from-[#0A0A14] via-[#0A0A14]/60 to-transparent"></div>
      </div>

      <div class="relative z-10 w-full max-w-7xl mx-auto px-6 pb-24 lg:pb-32">
        <div class="hero-content max-w-4xl">
          <div class="flex items-center space-x-4 mb-8">
            <span class="px-4 py-1.5 rounded-full bg-plasma/10 border border-plasma/20 text-plasma text-[10px] font-bold tracking-[3px] uppercase">
              Produto Premium
            </span>
          </div>
          
          <h1 class="text-4xl md:text-6xl lg:text-8xl font-bold leading-[0.9] tracking-tighter mb-8 group">
            <span class="block opacity-80 mb-4">{{ product.name.toUpperCase() }}</span>
            <span class="font-drama text-plasma block text-5xl md:text-8xl lg:text-9xl italic">ALÉM DO LIMITE.</span>
          </h1>

          <p class="text-lg md:text-xl text-white/50 max-w-2xl mb-12 font-medium">
            {{ product.purpose }}
          </p>

          <button class="bg-plasma text-white font-bold px-10 py-5 rounded-full shadow-2xl shadow-plasma/40 flex items-center space-x-3">
            <span>Garantir meu tratamento agora</span>
            <Play class="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>
    </section>

    <!-- Benefits Grid -->
    <section class="py-24 bg-[#18181B] border-y border-white/5">
      <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        <div v-for="benefit in product.benefits" :key="benefit" class="p-8 group">
          <div class="w-1.5 h-1.5 bg-plasma rounded-full mx-auto mb-6 scale-0 group-hover:scale-150 transition-transform duration-500"></div>
          <h4 class="text-xl font-bold text-white/90">{{ benefit }}</h4>
        </div>
      </div>
    </section>

    <!-- Use same sections or dynamic components here... -->

  </div>
</template>
