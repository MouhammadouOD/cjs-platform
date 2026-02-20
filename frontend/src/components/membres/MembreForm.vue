<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <BaseInput
        label="Prénom*"
        v-model="values.prenom"
        :error="errors.prenom"
        placeholder="Amadou"
        required
      />
      <BaseInput
        label="Nom*"
        v-model="values.nom"
        :error="errors.nom"
        placeholder="Diop"
        required
      />
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <BaseInput
        label="Email*"
        type="email"
        v-model="values.email"
        :error="errors.email"
        placeholder="votre.email@exemple.sn"
        required
      />
      <BaseInput
        label="Téléphone"
        v-model="values.telephone"
        :error="errors.telephone"
        placeholder="+221 77 123 45 67"
      />
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <BaseInput
        label="Ville"
        v-model="values.ville"
        :error="errors.ville"
        placeholder="Dakar"
      />
      <div class="space-y-1.5">
        <label class="block text-sm font-semibold text-gray-700">Statut*</label>
        <select 
          v-model="values.statut"
          class="w-full h-11 px-4 bg-white border border-gray-300 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-cjs-vert/20 focus:border-cjs-vert transition-all appearance-none"
        >
          <option value="actif">Actif</option>
          <option value="inactif">Inactif</option>
        </select>
        <p v-if="errors.statut" class="text-xs text-cjs-rouge mt-1 font-medium">{{ errors.statut }}</p>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
      <BaseInput
        label="Date de naissance"
        type="date"
        v-model="values.date_naissance"
        :error="errors.date_naissance"
      />
    </div>

    <div class="space-y-1.5">
       <label class="block text-sm font-semibold text-gray-700">Adresse</label>
       <textarea 
         v-model="values.adresse"
         placeholder="Rue 10, Dakar Plateau"
         class="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-cjs-vert/20 focus:border-cjs-vert transition-all resize-none h-24"
       ></textarea>
    </div>

    <!-- Competences -->
    <div class="space-y-3">
       <label class="block text-sm font-semibold text-gray-700">Compétences</label>
       <div class="flex items-center gap-2">
          <BaseInput
            v-model="newCompetence"
            placeholder="Ex: Laravel, Vue.js, Management..."
            class="flex-1"
            @keyup.enter="addCompetence"
          />
          <button 
            type="button" 
            @click="addCompetence"
            class="h-11 px-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors"
          >
            Ajouter
          </button>
       </div>
       <div class="flex flex-wrap gap-2 pt-1">
          <span 
            v-for="c in values.competences" :key="c"
            data-testid="comp-badge"
            class="px-3 py-1 bg-cjs-vert/10 text-cjs-vert rounded-lg text-xs font-bold flex items-center gap-2"
          >
            {{ c }}
            <button type="button" @click="removeCompetence(c)" class="hover:text-cjs-rouge">
               <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" /></svg>
            </button>
          </span>
          <p v-if="values.competences.length === 0" class="text-xs text-gray-400 italic">Aucune compétence ajoutée.</p>
       </div>
    </div>

    <div class="flex items-center justify-end gap-3 pt-6 border-t border-gray-100">
       <BaseButton type="button" variant="ghost" @click="$emit('cancel')">
          Annuler
       </BaseButton>
       <BaseButton type="submit" variant="primary" :loading="loading" class="px-8 font-bold rounded-xl">
          {{ mode === 'edit' ? 'Mettre à jour' : 'Enregistrer' }}
       </BaseButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useForm } from '@/composables/useForm'
import { required, isEmail, isSenegalPhone } from '@/utils/validators'
import BaseInput from '@/components/common/BaseInput.vue'
import BaseButton from '@/components/common/BaseButton.vue'
import type { Membre, MembreFormPayload } from '@/types/membre.types'

const props = defineProps<{
  membre?: Membre | null
  loading?: boolean
}>()

const emit = defineEmits<{
  (e: 'submit', data: MembreFormPayload): void
  (e: 'cancel'): void
}>()

const mode = props.membre ? 'edit' : 'create'
const newCompetence = ref('')

const { values, errors, validateAll } = useForm<MembreFormPayload>(
  {
    nom: props.membre?.nom ?? '',
    prenom: props.membre?.prenom ?? '',
    email: props.membre?.email ?? '',
    telephone: props.membre?.telephone ?? '',
    ville: props.membre?.ville ?? '',
    adresse: props.membre?.adresse ?? '',
    date_naissance: props.membre?.date_naissance ?? '',
    statut: props.membre?.statut ?? 'actif',
    competences: props.membre?.competences ? [...props.membre.competences] : []
  },
  {
    nom: [required()],
    prenom: [required()],
    email: [required(), isEmail()],
    statut: [required()],
    telephone: [isSenegalPhone()]
  }
)

function addCompetence() {
  const val = newCompetence.value.trim()
  if (val && !values.competences.includes(val)) {
    values.competences.push(val)
    newCompetence.value = ''
  }
}

function removeCompetence(c: string) {
  values.competences = values.competences.filter(item => item !== c)
}

function handleSubmit() {
  if (validateAll()) {
    emit('submit', { ...values })
  }
}
</script>
