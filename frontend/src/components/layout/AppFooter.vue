<template>
  <footer class="bg-[#1a2332] text-white pt-16 pb-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <!-- Brand -->
        <div class="col-span-1 md:col-span-1">
          <RouterLink to="/" class="flex items-center gap-2 mb-6 text-white group">
            <div class="w-9 h-9 bg-cjs-vert rounded-lg flex items-center justify-center group-hover:bg-cjs-vert/90 transition-colors">
              <span class="text-white font-bold text-sm">CJS</span>
            </div>
            <span class="font-bold text-white text-lg">
              Consortium Jeunesse Sénégal
            </span>
          </RouterLink>
          <p class="text-gray-400 text-sm leading-relaxed mb-6">
            Une initiative dédiée à l'épanouissement et au développement des compétences des jeunes sénégalais. Ensemble pour l'avenir.
          </p>
          <div class="flex gap-4">
            <!-- Social placeholders -->
            <a href="#" class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-cjs-vert transition-colors">
              <span class="sr-only">Facebook</span>
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z" /></svg>
            </a>
            <a href="#" class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-cjs-vert transition-colors">
              <span class="sr-only">Twitter</span>
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" /></svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="font-bold text-white text-base mb-6">Liens rapides</h3>
          <ul class="space-y-4">
            <li><a href="#fonctionnalites" class="text-gray-400 hover:text-white transition-colors text-sm">Fonctionnalités</a></li>
            <li><a href="#a-propos" class="text-gray-400 hover:text-white transition-colors text-sm">À propos</a></li>
            <li><RouterLink to="/login" class="text-gray-400 hover:text-white transition-colors text-sm">Connexion</RouterLink></li>
            <li><RouterLink to="/register" class="text-gray-400 hover:text-white transition-colors text-sm">Inscription</RouterLink></li>
          </ul>
        </div>

        <!-- Resources -->
        <div>
          <h3 class="font-bold text-white text-base mb-6">Ressources</h3>
          <ul class="space-y-4">
            <li><a href="#" class="text-gray-400 hover:text-white transition-colors text-sm">Documentation</a></li>
            <li><a href="#" class="text-gray-400 hover:text-white transition-colors text-sm">Support</a></li>
            <li><a href="#" class="text-gray-400 hover:text-white transition-colors text-sm">Blog</a></li>
            <li><a href="#" class="text-gray-400 hover:text-white transition-colors text-sm">Politique de confidentialité</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="font-bold text-white text-base mb-6">Contact</h3>
          <ul class="space-y-4">
            <li class="flex items-start gap-3">
              <svg class="w-5 h-5 text-cjs-jaune shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span class="text-gray-400 text-sm">Dakar, Sénégal</span>
            </li>
            <li class="flex items-start gap-3">
              <svg class="w-5 h-5 text-cjs-jaune shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <span class="text-gray-400 text-sm">contact@cjs.sn</span>
            </li>
            <li class="flex items-start gap-3">
              <svg class="w-5 h-5 text-cjs-jaune shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              <span class="text-gray-400 text-sm">+221 33 123 45 67</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Copyright -->
      <div class="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-gray-400 text-xs">
          &copy; 2026 Consortium Jeunesse Sénégal. Tous droits réservés.
        </p>
        <div class="flex items-center gap-2">
          <div class="w-3 h-1 bg-cjs-vert" />
          <div class="w-3 h-1 bg-cjs-jaune" />
          <div class="w-3 h-1 bg-cjs-rouge" />
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
