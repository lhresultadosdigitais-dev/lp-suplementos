<script setup lang="ts">
import { Play, Activity, Moon, Zap, MoonStar, BrainCircuit } from 'lucide-vue-next'
import { PRODUCTS } from '~/../shared/constants/products'

// Pegando os dados da Melatonina
const product = PRODUCTS.find(p => p.id === 'melatonina') || PRODUCTS[1]
</script>

<template>
  <div class="relative bg-white font-sans text-slate-800">
    
    <!-- Hero Section -->
    <section class="relative pt-20 pb-16 md:pt-32 md:pb-24 px-4 overflow-hidden bg-white">
      <div class="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div class="text-center lg:text-left z-10">
          <span class="inline-block py-1.5 px-4 rounded-full bg-[#eef2ff] text-[#4f46e5] font-bold text-xs tracking-widest uppercase mb-6 sm:mb-8">
            Reprograme o seu Sono
          </span>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6 text-slate-900">
            Desligue a Ansiedade, Durma Profundamente e Acorde <span class="gradient-indigo-text">Renovado.</span>
          </h1>
          <p class="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            A combinação exata de <strong>Melatonina, Triptofano, Inositol e Magnésio</strong> em cápsulas Softgel. O atalho perfeito para mostrar ao seu cérebro que a hora de descansar chegou e destravar a sua disposição matinal.
          </p>
          <a href="#ofertas" class="btn-indigo-gradient inline-block text-lg py-4 px-8 rounded-full shadow-lg w-full sm:w-auto text-center uppercase font-bold text-white shadow-indigo-500/50">
            QUERO DORMIR BEM HOJE À NOITE
          </a>
        </div>

        <!-- Video & Produto -->
        <div class="relative w-full z-10 flex flex-col items-center lg:ml-auto space-y-8">
          <div class="relative w-full max-w-lg mx-auto transform transition duration-500 hover:scale-105">
            <!-- Usando a imagem do produto melatonina -->
            <NuxtImg src="/melatonina-1.png" alt="Melatonina Premium" class="w-full h-auto drop-shadow-2xl relative z-20" fetchpriority="high" format="webp" />
            <div class="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full z-10"></div>
          </div>

          <!-- Video -->
          <div class="relative w-full aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100 flex items-center justify-center group relative z-20 w">
            <video class="absolute inset-0 w-full h-full object-cover" autoplay loop muted playsinline controls>
              <source src="https://pub-31c859db58f54577a9156d684418b8ef.r2.dev/videos/melatonina-video.mp4" type="video/mp4">
              Seu navegador não suporta a tag de vídeo.
            </video>
          </div>
        </div>
      </div>
      
      <!-- Decorative Blurs -->
      <div class="absolute top-0 right-0 -mr-48 -mt-48 w-96 h-96 rounded-full bg-indigo-600/5 blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 -ml-48 -mb-48 w-96 h-96 rounded-full bg-purple-400/5 blur-3xl pointer-events-none"></div>
    </section>

    <!-- Problema/Solução -->
    <section class="py-16 md:py-24 bg-slate-50 px-4 relative border-y border-slate-100">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-extrabold mb-8 text-slate-900 leading-tight">
          Deitar na cama exausto mas com a mente a mil por hora não é descanso.
        </h2>
        <p class="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
          A ansiedade do dia a dia bloqueia a produção natural dos hormônios relaxantes. É por isso que você rola na cama e acorda cansado. A <strong class="text-indigo-600 font-bold">Galileo Health</strong> juntou 4 ativos que atuam virando a chave do seu corpo, aliviando o estresse e conduzindo você a um sono profundo e reparador sem apagar como um zumbi no dia seguinte.
        </p>
      </div>
    </section>

    <!-- Ingredientes e Benefícios -->
    <section class="py-16 md:py-24 bg-white px-4">
        <div class="max-w-6xl mx-auto">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">O que você ganha com isso? <br /> <span class="gradient-indigo-text">O domínio das suas noites.</span></h2>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div v-for="(feat, idx) in [
                    { title: 'Pegar no Sono Rápido', desc: 'A Melatonina pura diz para o seu corpo que já é hora de descansar, encurtando aquele tempo insuportável tentando dormir.', icon: Moon },
                    { title: 'Zero Ansiedade Noturna', desc: 'O Inositol freia a mente hiperativa. Sabe aqueles pensamentos que não deixam você desligar? Ele ajuda a silenciar.', icon: BrainCircuit },
                    { title: 'Corpo Realmente Relaxado', desc: 'O Magnésio tira as tensões musculares. Seu corpo desmancha na cama e descansa profundamente.', icon: Activity },
                    { title: 'Acordar Novo em Folha', desc: 'Fim do modo zumbi. Você vai levantar da cama com disposição de sobra pra dominar o seu dia.', icon: Zap }
                ]" :key="idx" class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center flex flex-col items-center group hover:border-indigo-500 transition-all">
                    <div class="w-16 h-16 rounded-full bg-[#eef2ff] flex items-center justify-center mb-6 text-indigo-600 group-hover:scale-110 transition-transform">
                        <component :is="feat.icon" class="w-8 h-8" />
                    </div>
                    <h3 class="text-lg font-bold mb-3 text-slate-900 leading-tight">{{ feat.title }}</h3>
                    <p class="text-slate-600 text-sm leading-relaxed">{{ feat.desc }}</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Ofertas -->
    <section id="ofertas" class="py-20 md:py-32 bg-slate-50 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16 px-4">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Escolha Seu Caminho para o Sono Perfeito</h2>
           <p class="text-lg text-slate-600 max-w-2xl mx-auto">O uso contínuo garante a reprogramação do seu relógio biológico de vez.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          <div v-for="(plan, i) in [
            { name: 'Experimente', days: '30 Dias', boxes: '1 Caixa', price: '69,50', old: '75,20', img: '/melatonina-1.png', hot: false },
            { name: 'Recomendado', days: '90 Dias', boxes: '3 Caixas', price: '187,00', old: '225,60', img: '/melatonina-3.png', hot: true },
            { name: 'Noites Ininterruptas', days: '150 Dias', boxes: '5 Caixas', price: '289,00', old: '376,00', img: '/melatonina-5.png', hot: false }
          ]" :key="i" 
          :class="['bg-white rounded-3xl p-8 border text-center flex flex-col h-full justify-between transition-all duration-500', 
                   plan.hot ? 'border-2 border-indigo-500 shadow-2xl md:scale-110 z-10' : 'border-slate-200 shadow-sm']">
            
            <div v-if="plan.hot" class="bg-indigo-600 text-white px-6 py-1.5 rounded-full text-xs font-bold uppercase mb-4 self-center">Mais Escolhido</div>
            
            <div>
              <h3 class="text-xl font-bold text-slate-800 mb-1">Tratamento {{ plan.name }}</h3>
              <p class="text-indigo-700 font-semibold mb-6">({{ plan.days }}) - {{ plan.boxes }}</p>
              
              <div class="h-40 flex items-center justify-center mb-6">
                <NuxtImg :src="plan.img" class="h-full object-contain drop-shadow-lg" loading="lazy" format="webp" />
              </div>

              <div class="mb-8">
                <span class="text-slate-400 line-through text-sm">De: R$ {{ plan.old }}</span>
                <div :class="['text-4xl font-black mt-2', plan.hot ? 'text-indigo-600' : 'text-slate-900']">R$ {{ plan.price }}</div>
              </div>
            </div>

            <button :class="[plan.hot ? 'btn-indigo-gradient py-4 rounded-2xl shadow-lg shadow-indigo-500/30' : 'bg-slate-100 text-indigo-700 py-4 rounded-2xl font-bold hover:bg-slate-200']">
              Quero o Tratamento {{ plan.name }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Diferencial Tecnológico -->
    <section class="py-16 md:py-24 bg-white px-4 relative overflow-hidden border-t border-slate-100">
        <div class="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20">
            <div class="w-full md:w-1/2 flex justify-center">
                <div class="relative w-full max-w-sm mx-auto transform transition duration-500 hover:scale-[1.02]">
                    <div class="absolute inset-0 bg-indigo-600/5 blur-3xl rounded-full z-0"></div>
                    <NuxtImg src="/melatonina-1.png" alt="Produto Softgel Galileo Health" class="w-full h-auto drop-shadow-2xl relative z-10 object-contain" loading="lazy" format="webp" />
                </div>
            </div>
            <div class="w-full md:w-1/2 text-center md:text-left">
                <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Efeito imediato com a <br /><span class="gradient-indigo-text">Tecnologia Softgel</span></h2>
                <p class="text-lg text-slate-600 leading-relaxed mb-8">
                    Não adianta tomar uma melatonina em comprimido seco e esperar horas pra fazer efeito. A nossa cápsula Softgel derrete de cara, e o corpo absorve os ativos em minutos. Isso significa que você sente o relaxamento logo que engole.
                </p>
                <div class="space-y-4">
                    <div v-for="item in [
                        { t: 'Atua na Próxima Hora', d: 'Absorção ultra veloz para o seu cérebro já começar a produzir a cascata química do sono.' },
                        { t: 'Sem Desconforto e Azia', d: 'Ingere com água e nem sente! A Softgel não para no estômago incomodando e não amarga na boca.' },
                        { t: 'Tudo Junto Misturado', d: 'Triptofano, Magnésio, Inositol e Melatonina unidos de forma balanceada numa só cápsula pronta pro uso.' }
                    ]" :key="item.t" 
                         class="flex items-start space-x-4 text-slate-800 bg-slate-50 p-4 rounded-2xl border border-slate-100 transition-all hover:bg-white hover:shadow-md">
                        <div class="w-8 h-8 rounded-full bg-[#eef2ff] flex items-center justify-center text-indigo-600 shrink-0 mt-1">
                            <MoonStar class="w-4 h-4" />
                        </div>
                        <div>
                            <div class="font-bold text-lg leading-tight">{{ item.t }}</div>
                            <p class="text-slate-600 text-sm mt-1">{{ item.d }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-slate-900 py-16 text-center px-4 border-t border-slate-800">
        <div class="max-w-6xl mx-auto">
            <h4 class="text-white font-bold text-2xl mb-4 tracking-tight uppercase">GALILEO <span class="text-[#cfa052]">HEALTH</span></h4>
            <p class="text-slate-400 text-sm">&copy; 2024 Galileo Health. Todos os direitos reservados.</p>
            <p class="text-slate-500 text-xs mt-8 max-w-3xl mx-auto leading-relaxed border-t border-white/5 pt-8">
                Este produto não é um medicamento. Não exceder a recomendação diária de consumo indicada na embalagem.
                Mantenha fora do alcance de crianças. As imagens são meramente ilustrativas.
                A Melatonina auxilia na regulação dos ritmos biológicos e na latência do sono.
            </p>
        </div>
    </footer>

  </div>
</template>

<style scoped>
.gradient-indigo-text {
  background: linear-gradient(135deg, #6366f1 0%, #4338ca 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.btn-indigo-gradient {
  background: linear-gradient(135deg, #6366f1 0%, #4338ca 100%);
  color: white;
  transition: all 0.3s ease;
}
.btn-indigo-gradient:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.4);
  background: linear-gradient(135deg, #818cf8 0%, #4f46e5 100%);
}
</style>
