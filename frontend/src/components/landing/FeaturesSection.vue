<template>
  <section id="fonctionnalites" class="py-24 bg-gray-50 overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <!-- Background Shape -->
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-cjs-jaune/5 rounded-full blur-3xl opacity-50"></div>
      
      <div class="text-center max-w-3xl mx-auto mb-20 relative">
        <h2 class="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-6">
          Fonctionnalités Principales
        </h2>
        <p class="text-lg text-gray-600 leading-relaxed">
          Tout ce dont vous avez besoin pour gérer efficacement votre consortium et accompagner la jeunesse vers la réussite.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        <!-- Card 1: Gestion des Membres -->
        <div class="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 group">
          <div class="w-16 h-16 bg-cjs-vert/10 rounded-2xl flex items-center justify-center text-cjs-vert mb-8 group-hover:bg-cjs-vert group-hover:text-white transition-colors duration-300">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-4">Gestion des Membres</h3>
          <p class="text-gray-600 leading-relaxed mb-6">
            Créez, modifiez et gérez facilement les profils des jeunes membres. Suivi complet des compétences et des parcours individuels.
          </p>
          <div class="flex items-center gap-2 text-cjs-vert font-semibold text-sm">
            En savoir plus
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
          </div>
        </div>

        <!-- Card 2: Suivi & Statistiques -->
        <div class="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 group translate-y-4">
          <div class="w-16 h-16 bg-cjs-jaune/10 rounded-2xl flex items-center justify-center text-cjs-jaune mb-8 group-hover:bg-cjs-jaune group-hover:text-white transition-colors duration-300">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-4">Suivi & Statistiques</h3>
          <p class="text-gray-600 leading-relaxed mb-6">
            Tableaux de bord intuitifs avec filtres avancés et recherche pour suivre la progression globale et individuelle de vos membres.
          </p>
          <div class="flex items-center gap-2 text-cjs-jaune font-semibold text-sm">
            En savoir plus
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
          </div>
        </div>

        <!-- Card 3: Développement des Talents -->
        <div class="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 group">
          <div class="w-16 h-16 bg-cjs-rouge/10 rounded-2xl flex items-center justify-center text-cjs-rouge mb-8 group-hover:bg-cjs-rouge group-hover:text-white transition-colors duration-300">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-4">Développement des Talents</h3>
          <p class="text-gray-600 leading-relaxed mb-6">
            Programmes de formation, mentorat et opportunités sur mesure pour transformer les ambitions des jeunes en réalités concrètes.
          </p>
          <div class="flex items-center gap-2 text-cjs-rouge font-semibold text-sm">
            En savoir plus
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>
