<script setup lang="ts">
import { Play, Activity, ShieldCheck, Zap, Brain, HeartPulse } from 'lucide-vue-next'
import { PRODUCTS } from '~/../shared/constants/products'

// Pegando os dados do Ômega 3 Premium
const product = PRODUCTS.find(p => p.id === 'omega-3-premium') || PRODUCTS[1]
</script>

<template>
  <div class="relative bg-white font-sans text-slate-800">
    
    <!-- Hero Section -->
    <section class="relative pt-20 pb-16 md:pt-32 md:pb-24 px-4 overflow-hidden bg-white">
      <div class="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div class="text-center lg:text-left z-10">
          <span class="inline-block py-1.5 px-4 rounded-full bg-[#ecfeff] text-[#0891b2] font-bold text-xs tracking-widest uppercase mb-6 sm:mb-8">
            Poder Concentrado do Oceano
          </span>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6 text-slate-900">
            Proteja seu Coração, Blinde sua Mente e Ative sua <span class="gradient-cyan-text">Energia Vital.</span>
          </h1>
          <p class="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            O <strong>Ômega 3 1.100mg Concentrado Premium</strong> da Galileo Health traz a pureza máxima que seu corpo exige. Nutrição de elite para quem não aceita menos que o topo no desempenho físico e mental.
          </p>
          <a href="#ofertas" class="btn-cyan-gradient inline-block text-lg py-4 px-8 rounded-full shadow-lg w-full sm:w-auto text-center uppercase font-bold text-white shadow-cyan-500/50">
            QUERO O MEU ÔMEGA PREMIUM AGORA
          </a>
        </div>

        <!-- Video & Produto -->
        <div class="relative w-full z-10 flex flex-col items-center lg:ml-auto space-y-8">
          <div class="relative w-full max-w-lg mx-auto transform transition duration-500 hover:scale-105">
            <!-- Usando a imagem do produto omega -->
            <NuxtImg src="/omega-1.png" alt="Ômega 3 Concentrado Premium" class="w-full h-auto drop-shadow-2xl relative z-20" fetchpriority="high" format="webp" />
            <div class="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full z-10"></div>
          </div>

          <!-- Video -->
          <div class="relative w-full aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100 flex items-center justify-center group relative z-20 w">
            <video class="absolute inset-0 w-full h-full object-cover" autoplay loop muted playsinline controls>
              <source src="https://pub-31c859db58f54577a9156d684418b8ef.r2.dev/videos/omega3-video.mp4" type="video/mp4">
              Seu navegador não suporta a tag de vídeo.
            </video>
          </div>
        </div>
      </div>
      
      <!-- Decorative Blurs -->
      <div class="absolute top-0 right-0 -mr-48 -mt-48 w-96 h-96 rounded-full bg-cyan-600/5 blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 -ml-48 -mb-48 w-96 h-96 rounded-full bg-blue-400/5 blur-3xl pointer-events-none"></div>
    </section>

    <!-- Problema/Solução -->
    <section class="py-16 md:py-24 bg-slate-50 px-4 relative border-y border-slate-100">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-extrabold mb-8 text-slate-900 leading-tight">
          Cansaço mental, falta de foco e um coração desprotegido não podem ser o normal.
        </h2>
        <p class="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
          O Ômega 3 é uma gordura essencial que seu corpo não produz. Sem ele, suas células ficam inflamadas e sua mente lenta. O <strong class="text-cyan-600 font-bold">Ômega 3 Premium da Galileo Health</strong> entrega a concentração exata de EPA e DHA que estudos sérios recomendam. Não é apenas óleo de peixe: é o atalho para um corpo desinflamado e uma mente afiada.
        </p>
      </div>
    </section>

    <!-- Ingredientes e Benefícios -->
    <section class="py-16 md:py-24 bg-white px-4">
        <div class="max-w-6xl mx-auto">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">O que você ganha com isso? <br /> <span class="gradient-cyan-text">Performance total.</span></h2>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div v-for="(feat, idx) in [
                    { title: 'Mente de Gênio', desc: 'DHA concentrado para você manter o foco total, aprender mais rápido e não sofrer com brancos de memória.', icon: Brain },
                    { title: 'Coração de Ferro', desc: 'Regula o colesterol e protege suas artérias, garantindo que o seu motor principal funcione sem sustos.', icon: HeartPulse },
                    { title: 'Fim da Inflamação', desc: 'Adeus dores e inchaços! O efeito anti-inflamatório age limpando as impurezas das suas células.', icon: Activity },
                    { title: 'Blindagem Celular', desc: 'Proteção avançada para todo o seu sistema imunológico, mantendo você longe de doenças.', icon: ShieldCheck }
                ]" :key="idx" class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center flex flex-col items-center group hover:border-cyan-500 transition-all">
                    <div class="w-16 h-16 rounded-full bg-[#ecfeff] flex items-center justify-center mb-6 text-cyan-600 group-hover:scale-110 transition-transform">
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
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Escolha Seu Nível de Proteção</h2>
           <p class="text-lg text-slate-600 max-w-2xl mx-auto">O uso diário é o segredo para ter um coração blindado e uma mente sempre pronta para o jogo.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          <div v-for="(plan, i) in [
            { name: 'Essencial', days: '60 Dias', boxes: '1 Caixa', price: '98,50', old: '110,70', img: '/omega-1.png', hot: false },
            { name: 'Recomendado', days: '180 Dias', boxes: '3 Caixas', price: '267,00', old: '332,10', img: '/omega-3.png', hot: true },
            { name: 'Máximo Foco', days: '300 Dias', boxes: '5 Caixas', price: '427,00', old: '553,50', img: '/omega-5.png', hot: false }
          ]" :key="i" 
          :class="['bg-white rounded-3xl p-8 border text-center flex flex-col h-full justify-between transition-all duration-500', 
                   plan.hot ? 'border-2 border-cyan-500 shadow-2xl md:scale-110 z-10' : 'border-slate-200 shadow-sm']">
            
            <div v-if="plan.hot" class="bg-cyan-600 text-white px-6 py-1.5 rounded-full text-xs font-bold uppercase mb-4 self-center">Mais Escolhido</div>
            
            <div>
              <h3 class="text-xl font-bold text-slate-800 mb-1">Tratamento {{ plan.name }}</h3>
              <p class="text-cyan-700 font-semibold mb-6">({{ plan.days }}) - {{ plan.boxes }}</p>
              
              <div class="h-40 flex items-center justify-center mb-6">
                <NuxtImg :src="plan.img" class="h-full object-contain drop-shadow-lg" loading="lazy" format="webp" />
              </div>

              <div class="mb-8">
                <span class="text-slate-400 line-through text-sm">De: R$ {{ plan.old }}</span>
                <div :class="['text-4xl font-black mt-2', plan.hot ? 'text-cyan-600' : 'text-slate-900']">R$ {{ plan.price }}</div>
              </div>
            </div>

            <button :class="[plan.hot ? 'btn-cyan-gradient py-4 rounded-2xl shadow-lg shadow-cyan-500/30' : 'bg-slate-100 text-cyan-700 py-4 rounded-2xl font-bold hover:bg-slate-200']">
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
                <div class="relative w-full max-sm mx-auto transform transition duration-500 hover:scale-[1.02]">
                    <div class="absolute inset-0 bg-cyan-600/5 blur-3xl rounded-full z-0"></div>
                    <NuxtImg src="/omega-1.png" alt="Produto Softgel Galileo Health" class="w-full h-auto drop-shadow-2xl relative z-10 object-contain" loading="lazy" format="webp" />
                </div>
            </div>
            <div class="w-full md:w-1/2 text-center md:text-left">
                <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Pureza que vem das <br /><span class="gradient-cyan-text">Águas Geladas</span></h2>
                <p class="text-lg text-slate-600 leading-relaxed mb-8">
                    Não aceite qualquer óleo. O Ômega 3 Premium da Galileo Health é extraído de peixes de águas profundas e gélidas, garantindo a maior concentração de ativos por cápsula. Tudo isso envolto em tecnologia Softgel para você absorver tudo o que precisa sem sofrer com o estômago.
                </p>
                <div class="space-y-4">
                    <div v-for="item in [
                        { t: 'Ativos Concentrados (EPA/DHA)', d: 'Cada mg conta. Entregamos uma das maiores concentrações do mercado para resultados de verdade.' },
                        { t: 'Zero Gosto de Peixe', d: 'Nossas cápsulas Softgel blindam o conteúdo, eliminando aquele gosto residual chato de peixe após tomar.' },
                        { t: 'Softgel: Conforto Absoluto', d: 'Fácil de engolir e absorção ninja. Entra na sua corrente sanguínea muito mais rápido que cápsulas duras.' }
                    ]" :key="item.t" 
                         class="flex items-start space-x-4 text-slate-800 bg-slate-50 p-4 rounded-2xl border border-slate-100 transition-all hover:bg-white hover:shadow-md">
                        <div class="w-8 h-8 rounded-full bg-[#ecfeff] flex items-center justify-center text-cyan-600 shrink-0 mt-1">
                            <Zap class="w-4 h-4" />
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
                O Ômega 3 auxilia na manutenção de níveis saudáveis de triglicerídeos e no funcionamento do coração.
            </p>
        </div>
    </footer>

  </div>
</template>

<style scoped>
.gradient-cyan-text {
  background: linear-gradient(135deg, #22d3ee 0%, #0891b2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.btn-cyan-gradient {
  background: linear-gradient(135deg, #22d3ee 0%, #0891b2 100%);
  color: white;
  transition: all 0.3s ease;
}
.btn-cyan-gradient:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px -5px rgba(34, 211, 238, 0.4);
  background: linear-gradient(135deg, #67e8f9 0%, #06b6d4 100%);
}
</style>
