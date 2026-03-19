<script setup lang="ts">
import { Play, Activity, ShieldCheck, Zap, Bone, Tablets } from 'lucide-vue-next'
import { PRODUCTS } from '~/../shared/constants/products'

// Pegando os dados do Trimagnesio + Curcuma
const product = PRODUCTS.find(p => p.id === 'trimagnesio-curcuma') || PRODUCTS[1]
</script>

<template>
  <div class="relative bg-white font-sans text-slate-800">
    
    <!-- Hero Section -->
    <section class="relative pt-20 pb-16 md:pt-32 md:pb-24 px-4 overflow-hidden bg-white">
      <div class="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div class="text-center lg:text-left z-10">
          <span class="inline-block py-1.5 px-4 rounded-full bg-[#fef3c7] text-[#d97706] font-bold text-xs tracking-widest uppercase mb-6 sm:mb-8">
            Alívio e Força Natural
          </span>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6 text-slate-900">
            Dê um Fim às Dores Articulares e <span class="gradient-amber-text">Desinflame seu Corpo.</span>
          </h1>
          <p class="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            A sinergia imbatível do <strong>Trimagnesio com Cúrcuma, Vitaminas D3 e K2</strong>. A solução definitiva em Softgel para recuperar sua mobilidade, blindar seus ossos e viver sem as limitações da dor.
          </p>
          <a href="#ofertas" class="btn-amber-gradient inline-block text-lg py-4 px-8 rounded-full shadow-lg w-full sm:w-auto text-center uppercase font-bold text-white shadow-amber-500/50">
            QUERO VIVER SEM DORES AGORA
          </a>
        </div>

        <!-- Video & Produto -->
        <div class="relative w-full z-10 flex flex-col items-center lg:ml-auto space-y-8">
          <div class="relative w-full max-w-lg mx-auto transform transition duration-500 hover:scale-105">
            <!-- Usando a imagem do produto trimagnesio -->
            <NuxtImg src="/trimagnesio-1.png" alt="Trimagnesio + Curcuma Premium" class="w-full h-auto drop-shadow-2xl relative z-20" fetchpriority="high" format="webp" />
            <div class="absolute inset-0 bg-amber-500/20 blur-3xl rounded-full z-10"></div>
          </div>

          <!-- Video -->
          <div class="relative w-full aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100 flex items-center justify-center group relative z-20 w">
            <video class="absolute inset-0 w-full h-full object-cover" autoplay loop muted playsinline controls>
              <source src="https://pub-31c859db58f54577a9156d684418b8ef.r2.dev/videos/trimagnesio-video.mp4" type="video/mp4">
              Seu navegador não suporta a tag de vídeo.
            </video>
          </div>
        </div>
      </div>
      
      <!-- Decorative Blurs -->
      <div class="absolute top-0 right-0 -mr-48 -mt-48 w-96 h-96 rounded-full bg-amber-600/5 blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 -ml-48 -mb-48 w-96 h-96 rounded-full bg-yellow-400/5 blur-3xl pointer-events-none"></div>
    </section>

    <!-- Problema/Solução -->
    <section class="py-16 md:py-24 bg-slate-50 px-4 relative border-y border-slate-100">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-extrabold mb-8 text-slate-900 leading-tight">
          Sentir o corpo "travado" ou dores que te impedem de caminhar não pode ser o normal.
        </h2>
        <p class="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
          A inflamação crônica é a vilã das suas articulações e ossos. Tratar apenas o sintoma não resolve. A <strong class="text-amber-600 font-bold">Galileo Health</strong> uniu a Cúrcuma (o anti-inflamatório mais potente da natureza) com 3 tipos de Magnésio e Vitaminas que direcionam o cálcio para os ossos, criando um verdadeiro sistema de restauração para o seu corpo.
        </p>
      </div>
    </section>

    <!-- Ingredientes e Benefícios -->
    <section class="py-16 md:py-24 bg-white px-4">
        <div class="max-w-6xl mx-auto">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">O que você ganha com isso? <br /> <span class="gradient-amber-text">Liberdade real de movimento.</span></h2>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div v-for="(feat, idx) in [
                    { title: 'Corpo Desinflamado', desc: 'A Cúrcuma Premium age como um faxineiro, limpando a inflamação que causa dor e inchaço nas juntas.', icon: Activity },
                    { title: 'Ossos de Aço', desc: 'As Vitaminas D3 e K2 garantem que seus ossos fiquem densos e fortes, prevenindo quebras e fraqueza.', icon: Bone },
                    { title: 'Tchau Dores Musculares', desc: 'O trio de Magnésio relaxa a musculatura e os nervos, acabando com as tensões e fisgadas.', icon: Tablets },
                    { title: 'Proteção Total', desc: 'Um escudo diário para sua estrutura óssea e articular, mantendo sua mobilidade por muito mais tempo.', icon: ShieldCheck }
                ]" :key="idx" class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center flex flex-col items-center group hover:border-amber-500 transition-all">
                    <div class="w-16 h-16 rounded-full bg-[#fef3c7] flex items-center justify-center mb-6 text-amber-600 group-hover:scale-110 transition-transform">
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
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Escolha o seu Tratamento de Restauração</h2>
           <p class="text-lg text-slate-600 max-w-2xl mx-auto">Recomendamos o uso contínuo para garantir que a inflamação não volte e seus ossos fiquem protegidos.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          <div v-for="(plan, i) in [
            { name: 'Essencial', days: '30 Dias', boxes: '1 Caixa', price: '79,90', old: '89,90', img: '/trimagnesio-1.png', hot: false },
            { name: 'Recomendado', days: '90 Dias', boxes: '3 Caixas', price: '217,00', old: '269,70', img: '/trimagnesio-3.png', hot: true },
            { name: 'Máxima Regeneração', days: '150 Dias', boxes: '5 Caixas', price: '327,00', old: '449,50', img: '/trimagnesio-5.png', hot: false }
          ]" :key="i" 
          :class="['bg-white rounded-3xl p-8 border text-center flex flex-col h-full justify-between transition-all duration-500', 
                   plan.hot ? 'border-2 border-amber-500 shadow-2xl md:scale-110 z-10' : 'border-slate-200 shadow-sm']">
            
            <div v-if="plan.hot" class="bg-amber-600 text-white px-6 py-1.5 rounded-full text-xs font-bold uppercase mb-4 self-center">Mais Escolhido</div>
            
            <div>
              <h3 class="text-xl font-bold text-slate-800 mb-1">Tratamento {{ plan.name }}</h3>
              <p class="text-amber-700 font-semibold mb-6">({{ plan.days }}) - {{ plan.boxes }}</p>
              
              <div class="h-40 flex items-center justify-center mb-6">
                <NuxtImg :src="plan.img" class="h-full object-contain drop-shadow-lg" loading="lazy" format="webp" />
              </div>

              <div class="mb-8">
                <span class="text-slate-400 line-through text-sm">De: R$ {{ plan.old }}</span>
                <div :class="['text-4xl font-black mt-2', plan.hot ? 'text-amber-600' : 'text-slate-900']">R$ {{ plan.price }}</div>
              </div>
            </div>

            <button :class="[plan.hot ? 'btn-amber-gradient py-4 rounded-2xl shadow-lg shadow-amber-500/30' : 'bg-slate-100 text-amber-700 py-4 rounded-2xl font-bold hover:bg-slate-200']">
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
                    <div class="absolute inset-0 bg-amber-600/5 blur-3xl rounded-full z-0"></div>
                    <NuxtImg src="/trimagnesio-1.png" alt="Produto Softgel Galileo Health" class="w-full h-auto drop-shadow-2xl relative z-10 object-contain" loading="lazy" format="webp" />
                </div>
            </div>
            <div class="w-full md:w-1/2 text-center md:text-left">
                <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">O poder total da Cúrcuma em <br /><span class="gradient-amber-text">Cápsulas Softgel</span></h2>
                <p class="text-lg text-slate-600 leading-relaxed mb-8">
                    Não adianta tentar usar a cúrcuma de cozinha. Para ela realmente desinflamar seu corpo, você precisa da concentração exata e de uma tecnologia que não deixe os nutrientes se perderem. Nossas Softgels garantem que a Cúrcuma e os Magnésios cheguem onde a dor está.
                </p>
                <div class="space-y-4">
                    <div v-for="item in [
                        { t: 'Biodisponibilidade Ativada', d: 'Diferente do pó comum, nossa fórmula em óleo Softgel é reconhecida e absorvida na hora pelo seu sangue.' },
                        { t: 'Conforto Digestivo', d: 'Cúrcuma concentrada pode pesar no estômago, mas nossas cápsulas são gentis e fáceis de engolir, sem azia.' },
                        { t: 'Sinergia Direcionada', d: 'Magnésio relaxa, Cúrcuma desinflama e as Vitaminas D3 e K2 fortalecem. Tudo o que você precisa em uma única cápsula.' }
                    ]" :key="item.t" 
                         class="flex items-start space-x-4 text-slate-800 bg-slate-50 p-4 rounded-2xl border border-slate-100 transition-all hover:bg-white hover:shadow-md">
                        <div class="w-8 h-8 rounded-full bg-[#fef3c7] flex items-center justify-center text-amber-600 shrink-0 mt-1">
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
                O Magnésio e a Cúrcuma auxiliam no metabolismo energético e na formação de ossos e dentes.
            </p>
        </div>
    </footer>

  </div>
</template>

<style scoped>
.gradient-amber-text {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.btn-amber-gradient {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
  transition: all 0.3s ease;
}
.btn-amber-gradient:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px -5px rgba(245, 158, 11, 0.4);
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
}
</style>
