<template>
  <div class="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-cjs-vert/10 via-white to-cjs-jaune/10">
    <!-- Back to home -->
    <RouterLink
      to="/"
      class="absolute top-8 left-8 flex items-center gap-2 text-gray-500 hover:text-cjs-vert transition-colors font-medium"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
      Retour à l'accueil
    </RouterLink>

    <div class="w-full max-w-md">
      <BaseCard class="p-8 md:p-12 shadow-2xl rounded-3xl border-none">
        <!-- Logo -->
        <div class="flex justify-center mb-8">
          <div class="w-16 h-16 bg-cjs-vert rounded-2xl flex items-center justify-center shadow-lg shadow-cjs-vert/20">
            <span class="text-white font-bold text-2xl">CJS</span>
          </div>
        </div>

        <div class="text-center mb-10">
          <h1 class="text-2xl font-extrabold text-gray-900 mb-2">Connexion</h1>
          <p class="text-gray-500">Accédez à votre espace Consortium Jeunesse Sénégal</p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <BaseInput
            label="Adresse email"
            type="email"
            v-model="values.email"
            :error="errors.email"
            placeholder="votre.email@exemple.sn"
            required
            autocomplete="email"
          >
            <template #prefix>
              <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </template>
          </BaseInput>

          <div>
            <div class="flex items-center justify-between mb-1.5">
              <label class="block text-sm font-semibold text-gray-700">Mot de passe</label>
              <a href="#" class="text-sm font-semibold text-cjs-vert hover:text-cjs-vert/80 transition-colors">
                Mot de passe oublié ?
              </a>
            </div>
            <BaseInput
              type="password"
              v-model="values.password"
              :error="errors.password"
              placeholder="••••••••"
              required
              autocomplete="current-password"
            >
              <template #prefix>
                <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </template>
            </BaseInput>
          </div>

          <div class="flex items-center">
            <input
              id="remember"
              type="checkbox"
              class="w-4 h-4 text-cjs-vert border-gray-300 rounded focus:ring-cjs-vert transition-colors"
            />
            <label for="remember" class="ml-2 block text-sm text-gray-600 font-medium select-none">
              Se souvenir de moi
            </label>
          </div>

          <BaseButton
            type="submit"
            variant="primary"
            class="w-full py-4 rounded-2xl text-base font-bold shadow-lg shadow-cjs-vert/20"
            :loading="isSubmitting"
          >
            Se connecter
          </BaseButton>

          <div class="text-center pt-4">
            <p class="text-gray-600 text-sm">
              Vous n'avez pas de compte ?
              <RouterLink to="/register" class="text-cjs-vert font-bold hover:underline ml-1">
                Inscrivez-vous
              </RouterLink>
            </p>
          </div>
        </form>

        <div class="mt-8 pt-6 border-t border-gray-100">
          <p class="text-xs text-center text-gray-400 leading-relaxed">
            Pour tester, utilisez n'importe quelle adresse email et mot de passe <br />
            (Admin : <strong>admin@cjs.sn</strong> / <strong>Admin@1234</strong>)
          </p>
        </div>
      </BaseCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { useNotificationStore } from '@/stores/notification.store'
import { useForm } from '@/composables/useForm'
import { required, isEmail, minLength } from '@/utils/validators'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseInput from '@/components/common/BaseInput.vue'
import BaseButton from '@/components/common/BaseButton.vue'

const authStore = useAuthStore()
const notificationStore = useNotificationStore()
const router = useRouter()
const route = useRoute()

onMounted(() => {
  if (route.query.reason === 'expired') {
    notificationStore.info('Votre session a expiré. Veuillez vous reconnecter.')
  }
})

const { values, errors, isSubmitting, validateAll } = useForm(
  { email: '', password: '' },
  {
    email: [required(), isEmail()],
    password: [required(), (v) => minLength(8)(v)]
  }
)

async function handleSubmit() {
  if (!validateAll()) return

  isSubmitting.value = true
  try {
    await authStore.login({
      email: values.email,
      password: values.password
    })
    notificationStore.success('Connexion réussie !')
    
    // Redirect to intended page or dashboard
    const redirect = route.query.redirect as string
    router.push(redirect || '/dashboard')
  } catch (err: any) {
    const message = err.response?.data?.message || 'Identifiants incorrects.'
    notificationStore.error(message)
  } finally {
    isSubmitting.value = false
  }
}
</script>
