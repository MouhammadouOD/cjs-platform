<template>
  <section class="relative bg-white pt-10 pb-20 lg:pt-20 overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-12 items-center">
        <!-- Content -->
        <div class="z-10">
          <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-cjs-vert/10 text-cjs-vert mb-6 border border-cjs-vert/20">
            Plateforme de Gestion de la Jeunesse
          </span>
          <h1 class="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Ensemble pour <br class="hidden lg:block" />
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-cjs-vert to-cjs-jaune">
              l'épanouissement
            </span> <br class="hidden lg:block" />
            de la jeunesse sénégalaise
          </h1>
          <p class="text-lg text-gray-600 mb-10 max-w-xl leading-relaxed">
            Une plateforme moderne pour gérer, suivre et accompagner les jeunes talents du Sénégal. Développez vos compétences, connectez-vous et construisez votre avenir.
          </p>

          <div class="flex flex-wrap gap-4 mb-16">
            <RouterLink to="/register" class="btn btn-primary px-8 py-3 rounded-xl shadow-lg shadow-cjs-vert/20 flex items-center gap-2 group">
              Commencer gratuitement
              <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </RouterLink>
            <RouterLink to="/login" class="btn btn-ghost px-8 py-3 rounded-xl">
              Se connecter
            </RouterLink>
          </div>

          <!-- Stats Row -->
          <div class="grid grid-cols-3 gap-8 pt-8 border-t border-gray-100">
            <div>
              <p class="text-3xl font-bold text-cjs-vert mb-1">500+</p>
              <p class="text-sm text-gray-500 font-medium">Jeunes inscrits</p>
            </div>
            <div>
              <p class="text-3xl font-bold text-cjs-jaune mb-1">50+</p>
              <p class="text-sm text-gray-500 font-medium">Programmes</p>
            </div>
            <div>
              <p class="text-3xl font-bold text-cjs-rouge mb-1">98%</p>
              <p class="text-sm text-gray-500 font-medium">Satisfaction</p>
            </div>
          </div>
        </div>

        <!-- Visual / Image -->
        <div class="relative lg:h-[600px] flex items-center justify-center">
          <!-- Abstract Background Decor -->
          <div class="absolute inset-0 bg-cjs-vert/5 rounded-3xl -rotate-3 scale-105"></div>
          
          <div class="relative z-10 w-full aspect-square max-w-[500px] bg-gray-200 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
             <!-- Placeholder for landing image -->
             <div class="w-full h-full bg-gradient-to-br from-cjs-vert/20 to-cjs-jaune/20 flex items-center justify-center">
                <svg class="w-20 h-20 text-cjs-vert/30" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
             </div>
          </div>

          <!-- Floating Card -->
          <div class="absolute top-12 -right-4 lg:right-0 z-20 bg-white p-5 rounded-2xl shadow-xl border border-gray-50 animate-bounce-slow">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
              </div>
              <div>
                <p class="text-sm text-gray-500 font-medium">Croissance mensuelle</p>
                <p class="text-xl font-bold text-gray-900">+45%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style scoped>
@keyframes bounce-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
.animate-bounce-slow {
  animation: bounce-slow 4s ease-in-out infinite;
}
</style>
