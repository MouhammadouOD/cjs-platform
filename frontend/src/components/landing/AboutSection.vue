<template>
  <section id="a-propos" class="py-24 bg-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Image Side -->
        <div class="relative group">
          <div class="absolute -inset-4 bg-gradient-to-tr from-cjs-vert/20 to-cjs-jaune/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60"></div>
          <div class="relative z-10 w-full aspect-[4/3] bg-gray-100 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <!-- Placeholder for about image -->
            <div class="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
              <svg class="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            </div>
          </div>
          <!-- Decorative Label -->
          <div class="absolute -bottom-6 -left-6 z-20 bg-white px-6 py-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
             <div class="w-3 h-3 rounded-full bg-cjs-vert animate-pulse"></div>
             <p class="font-bold text-gray-900">Acteur majeur du changement</p>
          </div>
        </div>

        <!-- Content Side -->
        <div>
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm font-semibold mb-6">
            <span class="w-2 h-2 rounded-full bg-cjs-vert"></span>
            Notre Mission
          </div>
          <h2 class="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-8 leading-tight">
            À propos du <br />
            <span class="text-cjs-vert">Consortium Jeunesse Sénégal</span>
          </h2>
          
          <div class="space-y-6 text-lg text-gray-600 leading-relaxed mb-10">
            <p>
              Le Consortium Jeunesse Sénégal est une initiative dédiée à l'épanouissement et au développement des compétences des jeunes sénégalais. Notre plateforme digitale facilite la gestion, le suivi et l'accompagnement de nos membres au quotidien.
            </p>
            <p>
              Nous croyons en la puissance de la jeunesse sénégalaise et nous nous engageons à fournir les outils et les ressources nécessaires pour transformer les ambitions en réalité tangible pour le pays.
            </p>
          </div>

          <!-- Bullet Points -->
          <ul class="space-y-4">
            <li v-for="(item, index) in bullets" :key="index" class="flex items-start gap-4 p-4 rounded-2xl border border-transparent hover:border-gray-100 hover:bg-gray-50 transition-all duration-300">
              <div class="w-6 h-6 rounded-full bg-cjs-vert/10 flex items-center justify-center text-cjs-vert shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>
              </div>
              <span class="font-medium text-gray-700">{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const bullets = [
  "Plateforme 100% sécurisée et confidentielle",
  "Interface intuitive et facile à utiliser pour tous",
  "Support technique disponible 24/7 pour nos membres"
]
</script>
