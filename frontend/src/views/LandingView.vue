<template>
  <main class="flex flex-col min-h-screen">
    <HeroSection />
    <FeaturesSection />
    <AboutSection />
    <CTASection />
  </main>
</template>

<script setup lang="ts">
import HeroSection from '@/components/landing/HeroSection.vue'
import FeaturesSection from '@/components/landing/FeaturesSection.vue'
import AboutSection from '@/components/landing/AboutSection.vue'
import CTASection from '@/components/landing/CTASection.vue'
</script>
