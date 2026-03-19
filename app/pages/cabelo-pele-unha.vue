<script setup lang="ts">
import { Play, Activity, ShieldCheck, Zap, Sparkles, Smile } from 'lucide-vue-next'
import { PRODUCTS } from '~/../shared/constants/products'

// Pegando os dados do produto de Cabelo, Pele e Unhas (index)
const product = PRODUCTS[0]
</script>

<template>
  <div class="relative bg-white font-sans text-slate-800">
    
    <!-- Hero Section -->
    <section class="relative pt-20 pb-16 md:pt-32 md:pb-24 px-4 overflow-hidden bg-white">
      <div class="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div class="text-center lg:text-left z-10">
          <span class="inline-block py-1.5 px-4 rounded-full bg-[#f3ebfa] text-[#662d91] font-bold text-xs tracking-widest uppercase mb-6 sm:mb-8">
            A Beleza de Dentro para Fora
          </span>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6 text-slate-900">
            Recupere a Firmeza da sua Pele, Bloqueie a Queda e Fortaleça os seus Cabelos com a <span class="gradient-purple-text">Tecnologia Softgel.</span>
          </h1>
          <p class="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Descubra o combo vitamínico premium com Ácido Hialurônico, Silício e Cisteína que nutre as suas células e garante brilho, hidratação intensa e força numa única dose diária.
          </p>
          <a href="#ofertas" class="btn-purple-gradient inline-block text-lg py-4 px-8 rounded-full shadow-lg w-full sm:w-auto text-center uppercase font-bold text-white shadow-purple-500/50">
            QUERO RESTAURAR A MINHA BELEZA AGORA
          </a>
        </div>

        <!-- Video & Produto -->
        <div class="relative w-full z-10 flex flex-col items-center lg:ml-auto space-y-8">
          <div class="relative w-full max-w-lg mx-auto transform transition duration-500 hover:scale-105">
            <NuxtImg src="/produto.png" alt="Cabelo, Pele e Unha Premium" class="w-full h-auto drop-shadow-2xl relative z-20" fetchpriority="high" format="webp" />
            <div class="absolute inset-0 bg-purple-500/20 blur-3xl rounded-full z-10"></div>
          </div>

          <!-- Video -->
          <div class="relative w-full aspect-video rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100 flex items-center justify-center group relative z-20">
            <video class="absolute inset-0 w-full h-full object-cover" autoplay loop muted playsinline controls>
              <source src="https://pub-31c859db58f54577a9156d684418b8ef.r2.dev/videos/CABELO-PELE-UNHAS-PREMIUM-da-GALILEO-HEA.mp4" type="video/mp4">
              Seu navegador não suporta a tag de vídeo.
            </video>
          </div>
        </div>
      </div>
      
      <!-- Decorative Blurs -->
      <div class="absolute top-0 right-0 -mr-48 -mt-48 w-96 h-96 rounded-full bg-purple-600/5 blur-3xl pointer-events-none"></div>
      <div class="absolute bottom-0 left-0 -ml-48 -mb-48 w-96 h-96 rounded-full bg-blue-500/5 blur-3xl pointer-events-none"></div>
    </section>

    <!-- Problema/Solução -->
    <section class="py-16 md:py-24 bg-slate-50 px-4 relative border-y border-slate-100">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-extrabold mb-8 text-slate-900 leading-tight">
          Você sabia que a falta de vitaminas é o que está detonando o seu cabelo e sua pele?
        </h2>
        <p class="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
          Na correria do dia a dia, seu corpo não recebe o que precisa. O resultado? Fios fracos e pele sem vida. A <strong class="text-purple-600 font-bold">Galileo Health</strong> criou a fórmula exata para devolver esses nutrientes e recuperar sua beleza de dentro para fora.
        </p>
      </div>
    </section>

    <!-- Ingredientes e Benefícios -->
    <section class="py-16 md:py-24 bg-white px-4">
        <div class="max-w-6xl mx-auto">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Uma Fórmula Avançada.<br /> <span class="gradient-purple-text">Resultados Visíveis.</span></h2>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div v-for="(feat, idx) in [
                    { title: 'Crescimento Acelerado', desc: 'Com o Complexo B, seu cabelo ganha força para crescer muito mais rápido e sem quebrar no caminho.', icon: Zap },
                    { title: 'Fim da Queda', desc: 'O Zinco e o Ferro agem na raiz para segurar os fios e dar aquele volume que você sempre sonhou.', icon: ShieldCheck },
                    { title: 'Brilho Espelhado', desc: 'O Trio de Ouro (Cobre, Cromo e Selênio) devolve o brilho e a vida para os seus fios.', icon: Sparkles },
                    { title: 'Pele Renovada', desc: 'O combo de Ácido Hialurônico e Vitaminas garante uma pele firme, hidratada e unhas inquebráveis.', icon: Smile }
                ]" :key="idx" class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center flex flex-col items-center group hover:border-purple-500 transition-all">
                    <div class="w-16 h-16 rounded-full bg-[#f3ebfa] flex items-center justify-center mb-6 text-purple-600 group-hover:scale-110 transition-transform">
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
           <p class="text-lg text-slate-600 max-w-2xl mx-auto">Recomendamos o tratamento de 90 dias para resultados consistentes e duradouros.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          <div v-for="(plan, i) in [
            { name: 'Inicial', days: '30 Dias', boxes: '1 Caixa', price: '79,90', old: '89,90', img: '/combo-1.png', hot: false },
            { name: 'Recomendado', days: '90 Dias', boxes: '3 Caixas', price: '229,00', old: '269,70', img: '/combo-3.png', hot: true },
            { name: 'Completo', days: '150 Dias', boxes: '5 Caixas', price: '337,00', old: '449,50', img: '/combo-5.png', hot: false }
          ]" :key="i" 
          :class="['bg-white rounded-3xl p-8 border text-center flex flex-col h-full justify-between transition-all duration-500', 
                   plan.hot ? 'border-2 border-purple-500 shadow-2xl md:scale-110 z-10' : 'border-slate-200 shadow-sm']">
            
            <div v-if="plan.hot" class="bg-purple-600 text-white px-6 py-1.5 rounded-full text-xs font-bold uppercase mb-4 self-center">Mais Escolhido</div>
            
            <div>
              <h3 class="text-xl font-bold text-slate-800 mb-1">Tratamento {{ plan.name }}</h3>
              <p class="text-purple-700 font-semibold mb-6">({{ plan.days }}) - {{ plan.boxes }}</p>
              
              <div class="h-40 flex items-center justify-center mb-6">
                <NuxtImg :src="plan.img" class="h-full object-contain drop-shadow-lg" loading="lazy" format="webp" />
              </div>

              <div class="mb-8">
                <span class="text-slate-400 line-through text-sm">De: R$ {{ plan.old }}</span>
                <div :class="['text-4xl font-black mt-2', plan.hot ? 'text-purple-600' : 'text-slate-900']">R$ {{ plan.price }}</div>
              </div>
            </div>

            <button :class="[plan.hot ? 'btn-purple-gradient py-4 rounded-2xl shadow-lg shadow-purple-500/30' : 'bg-slate-100 text-purple-700 py-4 rounded-2xl font-bold hover:bg-slate-200']">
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
                    <div class="absolute inset-0 bg-purple-600/5 blur-3xl rounded-full z-0"></div>
                    <NuxtImg src="/produto.png" alt="Produto Softgel Galileo Health" class="w-full h-auto drop-shadow-2xl relative z-10 object-contain" loading="lazy" format="webp" />
                </div>
            </div>
            <div class="w-full md:w-1/2 text-center md:text-left">
                <h2 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">O Segredo da Rápida Absorção: <br /><span class="gradient-purple-text">Cápsulas Softgel</span></h2>
                <p class="text-lg text-slate-600 leading-relaxed mb-8">
                    Esqueça os comprimidos difíceis de engolir e com baixa absorção. A nossa tecnologia Softgel garante uma alta entrega nutricional, permitindo que os nutrientes cheguem rapidamente à corrente sanguínea.
                </p>
                <div class="space-y-4">
                    <div v-for="item in [
                        { t: 'Muito Mais Fácil de Engolir', d: 'Cápsulas lisinhas que descem suave, sem o esforço dos comprimidos comuns.' },
                        { t: 'Resultados que Você Realmente Vê', d: 'Seu corpo absorve tudo. Nada de desperdiçar nutrientes, cada gota vale a pena.' },
                        { t: 'Leve para o seu Estômago', d: 'Tratamento potente, mas gentil. Sem aquele desconforto ou peso após tomar.' }
                    ]" :key="item.t" 
                         class="flex items-start space-x-4 text-slate-800 bg-slate-50 p-4 rounded-2xl border border-slate-100 transition-all hover:bg-white hover:shadow-md">
                        <div class="w-8 h-8 rounded-full bg-[#f3ebfa] flex items-center justify-center text-purple-600 shrink-0 mt-1">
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
                A Galileo Health utiliza ingredientes de alta pureza e tecnologia avançada para garantir a melhor experiência nutricional.
            </p>
        </div>
    </footer>

  </div>
</template>

<style scoped>
.gradient-purple-text {
  background: linear-gradient(135deg, #a855f7 0%, #662d91 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.btn-purple-gradient {
  background: linear-gradient(135deg, #a855f7 0%, #662d91 100%);
  color: white;
  transition: all 0.3s ease;
}
.btn-purple-gradient:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px -5px rgba(168, 85, 247, 0.4);
  background: linear-gradient(135deg, #c084fc 0%, #7e22ce 100%);
}
</style>
