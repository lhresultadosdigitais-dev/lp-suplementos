<script setup lang="ts">
import { Play, Activity, Shield, Zap, Move } from 'lucide-vue-next'
import { PRODUCTS } from '~/../shared/constants/products'

// Pegando os dados do colágeno se existirem no array, senão usamos fallback
const product = PRODUCTS.find(p => p.id === 'colageno-tipo-ii') || PRODUCTS[1]
</script>

<template>
  <div class="relative bg-white font-sans text-slate-800">
    
    <!-- Hero Section -->
    <section class="relative pt-20 pb-16 md:pt-32 md:pb-24 px-4 overflow-hidden bg-white">
      <div class="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div class="text-center lg:text-left z-10">
          <span class="inline-block py-1.5 px-4 rounded-full bg-[#e8f4fd] text-[#005596] font-bold text-xs tracking-widest uppercase mb-6 sm:mb-8">
            Liberdade e Movimento
          </span>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6 text-slate-900">
            Recupere sua Liberdade de Movimento e Proteja suas Articulações com a <span class="gradient-blue-text">Tecnologia Softgel.</span>
          </h1>
          <p class="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            A fórmula definitiva de Colágeno Tipo II combinada com Magnésio, Cálcio, Vitamina D e K para regenerar cartilagens e fortalecer a estrutura óssea de dentro para fora.
          </p>
          <a href="#ofertas" class="btn-blue-gradient inline-block text-lg py-4 px-8 rounded-full shadow-lg w-full sm:w-auto text-center uppercase font-bold">
            QUERO MINHA MOBILIDADE DE VOLTA AGORA
          </a>
        </div>

        <!-- Video & Produto -->
        <div class="relative w-full z-10 flex flex-col items-center lg:ml-auto space-y-8">
          <div class="relative w-full max-w-lg mx-auto transform transition duration-500 hover:scale-105">
            <!-- Usando a imagem do produto colágeno -->
            <NuxtImg src="/colageno-1.png" alt="Colágeno Tipo II Premium" class="w-full h-auto drop-shadow-2xl relative z-20" fetchpriority="high" format="webp" />
            <div class="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full z-10"></div>
          </div>

          <!-- Video -->
          <div class="relative w-full aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100 flex items-center justify-center group relative z-20">
            <video class="absolute inset-0 w-full h-full object-cover" autoplay loop muted playsinline controls>
              <source src="https://pub-31c859db58f54577a9156d684418b8ef.r2.dev/videos/COLAGENO-TIPO-II-MAG-CALCIO-VIT-D-VIT-K-1024x651%20(1).mp4" type="video/mp4">
              Seu navegador não suporta a tag de vídeo.
            </video>
          </div>
        </div>
      </div>
      
      <!-- Decorative Blurs -->
      <div class="absolute top-0 right-0 -mr-48 -mt-48 w-96 h-96 rounded-full bg-blue-600/5 blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 -ml-48 -mb-48 w-96 h-96 rounded-full bg-blue-400/5 blur-3xl pointer-events-none"></div>
    </section>

    <!-- Problema/Solução -->
    <section class="py-16 md:py-24 bg-slate-50 px-4 relative border-y border-slate-100">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-extrabold mb-8 text-slate-900 leading-tight">
          Sentir dores ao se movimentar não precisa ser o seu "novo normal".
        </h2>
        <p class="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
          O desgaste natural das cartilagens e a perda de densidade óssea são processos silenciosos. A <strong class="text-blue-700 font-bold">Galileo Health</strong> desenvolveu a fórmula de alta absorção que seu corpo reconhece imediatamente, agindo na reconstrução e proteção do que é essencial para você se mover.
        </p>
      </div>
    </section>

    <!-- Ingredientes e Benefícios -->
    <section class="py-16 md:py-24 bg-white px-4">
        <div class="max-w-6xl mx-auto">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Mobilidade Total.<br /> <span class="gradient-blue-text">Conforto Articular.</span></h2>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div v-for="(feat, idx) in [
                    { title: 'Regeneração Ativa', desc: 'O Colágeno Tipo II não desnaturado age na cartilagem, reduzindo a inflamação e promovendo a recuperação dos tecidos.', icon: Activity },
                    { title: 'Ossos Inquebráveis', desc: 'Cálcio e Magnésio trabalham juntos para garantir a densidade óssea e prevenir o enfraquecimento precoce.', icon: Shield },
                    { title: 'Absorção Inteligente', desc: 'As Vitaminas D e K direcionam o cálcio diretamente para os ossos, evitando calcificações em locais indesejados.', icon: Zap },
                    { title: 'Flexibilidade Redescoberta', desc: 'Sinta a leveza de subir escadas ou praticar exercícios sem a limitação de dores constantes.', icon: Move }
                ]" :key="idx" class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center flex flex-col items-center group hover:border-blue-600 transition-all">
                    <div class="w-16 h-16 rounded-full bg-[#e8f4fd] flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition-transform">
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
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Escolha o seu Tratamento</h2>
           <p class="text-lg text-slate-600 max-w-2xl mx-auto">Recomendamos o uso contínuo para garantir a proteção total de suas articulações e ossos.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          <div v-for="(plan, i) in [
            { name: 'Essencial', days: '60 Dias', boxes: '1 Caixa', price: '107,80', old: '119,80', img: '/colageno-1.png', hot: false },
            { name: 'Recomendado', days: '180 Dias', boxes: '3 Caixas', price: '289,00', old: '359,40', img: '/colageno-3.png', hot: true },
            { name: 'Máximo Conforto', days: '300 Dias', boxes: '5 Caixas', price: '447,00', old: '599,00', img: '/colageno-5.png', hot: false }
          ]" :key="i" 
          :class="['bg-white rounded-3xl p-8 border text-center flex flex-col h-full justify-between transition-all duration-500', 
                   plan.hot ? 'border-2 border-blue-600 shadow-2xl md:scale-110 z-10' : 'border-slate-200 shadow-sm']">
            
            <div v-if="plan.hot" class="bg-blue-600 text-white px-6 py-1.5 rounded-full text-xs font-bold uppercase mb-4 self-center">Mais Escolhido</div>
            
            <div>
              <h3 class="text-xl font-bold text-slate-800 mb-1">Tratamento {{ plan.name }}</h3>
              <p class="text-blue-700 font-semibold mb-6">({{ plan.days }}) - {{ plan.boxes }}</p>
              
              <div class="h-40 flex items-center justify-center mb-6">
                <NuxtImg :src="plan.img" class="h-full object-contain drop-shadow-lg" loading="lazy" format="webp" />
              </div>

              <div class="mb-8">
                <span class="text-slate-400 line-through text-sm">De: R$ {{ plan.old }}</span>
                <div :class="['text-4xl font-black mt-2', plan.hot ? 'text-blue-600' : 'text-slate-900']">R$ {{ plan.price }}</div>
              </div>
            </div>

            <button :class="[plan.hot ? 'btn-blue-gradient py-4 rounded-2xl' : 'bg-slate-100 text-blue-700 py-4 rounded-2xl font-bold hover:bg-slate-200']">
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
                    <div class="absolute inset-0 bg-blue-600/5 blur-3xl rounded-full z-0"></div>
                    <NuxtImg src="/colageno-1.png" alt="Produto Softgel Galileo Health" class="w-full h-auto drop-shadow-2xl relative z-10 object-contain" loading="lazy" format="webp" />
                </div>
            </div>
            <div class="w-full md:w-1/2 text-center md:text-left">
                <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Potencializando a <br /><span class="gradient-blue-text">Saúde Articular</span></h2>
                <p class="text-lg text-slate-600 leading-relaxed mb-8">
                    Nossa tecnologia Softgel não é apenas sobre facilidade de tomar. É sobre garantir que cada miligrama de Colágeno Tipo II chegue intacto ao local onde seu corpo mais precisa, proporcionando resultados que comprimidos secos simplesmente não conseguem entregar.
                </p>
                <div class="space-y-4">
                    <div v-for="item in [
                        { t: 'Biodisponibilidade Máxima', d: 'Nutrientes prontos para serem absorvidos e utilizados pelo sistema articular de imediato.' },
                        { t: 'Segurança Gastrointestinal', d: 'Fórmula gentil que não agride o estômago, garantindo adesão ao tratamento longo prazo.' },
                        { t: 'Dose Precisão', d: 'A concentração exata recomendada para resultados clínicos em apenas uma cápsula ao dia.' }
                    ]" :key="item.t" 
                         class="flex items-start space-x-4 text-slate-800 bg-slate-50 p-4 rounded-2xl border border-slate-100 transition-all hover:bg-white hover:shadow-md">
                        <div class="w-8 h-8 rounded-full bg-[#e8f4fd] flex items-center justify-center text-blue-600 shrink-0 mt-1">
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
                O Colágeno Tipo II não desnaturado auxilia na manutenção da função articular.
            </p>
        </div>
    </footer>

  </div>
</template>

<style scoped>
/* Estilos específicos se necessário no futuro */
</style>
