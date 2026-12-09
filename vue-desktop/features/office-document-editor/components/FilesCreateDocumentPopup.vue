<script setup lang="ts">
import { onMounted, ref } from 'vue'

import { useModalInstance } from '@/commons/composables/useModalInstance'
import { t } from '@/commons/i18n/i18n'

const props = defineProps<{
  initialName?: string
  validateName: (name: string) => string
}>()

const { resolve, reject } = useModalInstance()

const name = ref(props.initialName ?? '')
const error = ref('')
const nameInputRef = ref<HTMLInputElement | null>(null)

onMounted(() => {
  nameInputRef.value?.focus()
})

function onNameInput(): void {
  error.value = ''
}

function cancel(): void {
  reject()
}

function save(): void {
  const validationError = props.validateName(name.value)

  if (validationError !== '') {
    error.value = validationError
    return
  }

  resolve(name.value.trim())
}
</script>

<template>
  <div class="fields">
    <div class="fieldset">
      <div class="row">
        <span class="label">{{ t('OFFICEDOCUMENTEDITOR/LABEL_FILENAME') }}</span>
        <input
          ref="nameInputRef"
          v-model="name"
          class="value input"
          spellcheck="false"
          type="text"
          maxlength="200"
          :class="{ error: error !== '' }"
          @input="onNameInput"
          @keydown.enter.prevent="save"
        />
        <div
          v-if="error !== ''"
          style="color: red; margin-top: 10px; margin-left: 150px"
        >
          {{ error }}
        </div>
      </div>
    </div>

    <div class="buttons">
      <span class="button" @click="save">{{ t('COREWEBCLIENT/ACTION_CREATE') }}</span>
      <span class="button secondary_button" @click="cancel">
        {{ t('COREWEBCLIENT/ACTION_CANCEL') }}
      </span>
    </div>
  </div>
</template>
