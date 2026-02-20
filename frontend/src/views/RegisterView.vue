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

    <div class="w-full max-w-2xl">
      <BaseCard class="p-8 md:p-12 shadow-2xl rounded-3xl border-none">
        <!-- Logo -->
        <div class="flex justify-center mb-8">
          <div class="w-16 h-16 bg-cjs-vert rounded-2xl flex items-center justify-center shadow-lg shadow-cjs-vert/20">
            <span class="text-white font-bold text-2xl">CJS</span>
          </div>
        </div>

        <div class="text-center mb-10">
          <h1 class="text-2xl font-extrabold text-gray-900 mb-2">Inscription</h1>
          <p class="text-gray-500">Rejoignez le Consortium Jeunesse Sénégal</p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <BaseInput
              label="Prénom"
              v-model="values.prenom"
              :error="errors.prenom"
              placeholder="Amadou"
              required
              autocomplete="given-name"
            />
            <BaseInput
              label="Nom"
              v-model="values.name"
              :error="errors.name"
              placeholder="Diop"
              required
              autocomplete="family-name"
            />
          </div>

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

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <BaseInput
              label="Mot de passe"
              :type="showPassword ? 'text' : 'password'"
              v-model="values.password"
              :error="errors.password"
              placeholder="••••••••"
              required
              autocomplete="new-password"
            >
              <template #prefix>
                <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </template>
              <template #suffix>
                <button type="button" @click="showPassword = !showPassword" class="p-1 rounded hover:bg-gray-100 text-gray-500 transition-colors">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path v-if="showPassword" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path v-if="showPassword" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.882 9.882L3 3m11.12 11.12L21 21" />
                  </svg>
                </button>
              </template>
            </BaseInput>
            <BaseInput
              label="Confirmer le mot de passe"
              :type="showPassword ? 'text' : 'password'"
              v-model="values.password_confirmation"
              :error="errors.password_confirmation"
              placeholder="••••••••"
              required
              autocomplete="new-password"
            />
          </div>

          <div class="flex items-center">
            <input
              id="terms"
              type="checkbox"
              v-model="values.terms"
              class="w-4 h-4 text-cjs-vert border-gray-300 rounded focus:ring-cjs-vert transition-colors"
            />
            <label for="terms" class="ml-2 block text-sm text-gray-600 font-medium select-none">
              J'accepte les <a href="#" class="text-cjs-vert hover:underline">conditions d'utilisation</a> et la <a href="#" class="text-cjs-vert hover:underline">politique de confidentialité</a>
            </label>
          </div>

          <BaseButton
            type="submit"
            variant="primary"
            class="w-full py-4 rounded-2xl text-base font-bold shadow-lg shadow-cjs-vert/20"
            :loading="isSubmitting"
          >
            S'inscrire
          </BaseButton>

          <div class="text-center pt-4">
            <p class="text-gray-600 text-sm font-medium">
              Vous avez déjà un compte ?
              <RouterLink to="/login" class="text-cjs-vert font-bold hover:underline ml-1">
                Connectez-vous
              </RouterLink>
            </p>
          </div>
        </form>
      </BaseCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { useNotificationStore } from '@/stores/notification.store'
import { useForm } from '@/composables/useForm'
import { required, isEmail, minLength, matches, hasUppercase, hasNumber, hasSymbol } from '@/utils/validators'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseInput from '@/components/common/BaseInput.vue'
import BaseButton from '@/components/common/BaseButton.vue'

const authStore = useAuthStore()
const notificationStore = useNotificationStore()
const router = useRouter()
const showPassword = ref(false)

const { values, errors, isSubmitting, validateAll } = useForm(
  {
    prenom: '',
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    terms: false
  },
  {
    prenom: [required()],
    name: [required()],
    email: [required(), isEmail()],
    password: [
      required(),
      minLength(8),
      hasUppercase(),
      hasNumber(),
      hasSymbol()
    ],
    password_confirmation: [
      required(),
      (v) => matches(() => values.password)(v)
    ],
    terms: [(v) => v ? null : 'Vous devez accepter les conditions.']
  }
)

async function handleSubmit() {
  if (!validateAll()) return

  isSubmitting.value = true
  try {
    await authStore.register({
      prenom: values.prenom,
      name: values.name,
      email: values.email,
      password: values.password,
      password_confirmation: values.password_confirmation
    })
    notificationStore.success('Votre compte a été créé avec succès !')
    router.push('/dashboard')
  } catch (err: any) {
    const message = err.response?.data?.message || "Une erreur est survenue lors de l'inscription."
    notificationStore.error(message)
  } finally {
    isSubmitting.value = false
  }
}
</script>
