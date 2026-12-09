<script setup lang="ts">
import { ref } from 'vue'

import { useModalInstance } from '@/commons/composables/useModalInstance'
import { t } from '@/commons/i18n/i18n'

const props = defineProps<{
  onConvert: () => Promise<void>
  onView: () => void
}>()

const { reject, resolve } = useModalInstance()

const convertInProgress = ref(false)

function cancel(): void {
  reject()
}

async function convert(): Promise<void> {
  convertInProgress.value = true

  try {
    await props.onConvert()
    resolve()
  } catch {
    convertInProgress.value = false
  }
}

function view(): void {
  props.onView()
  reject()
}
</script>

<template>
  <div class="fields">
    <span class="text">{{ t('OFFICEDOCUMENTEDITOR/CONFIRM_CONVERT') }}</span>
    <span class="text" style="margin-top: 8px">{{ t('OFFICEDOCUMENTEDITOR/HINT_CONVERT') }}</span>

    <div class="buttons">
      <span v-if="!convertInProgress" class="button" @click="convert">
        {{ t('OFFICEDOCUMENTEDITOR/ACTION_CONVERT_FILE') }}
      </span>
      <span v-else class="button">
        {{ t('OFFICEDOCUMENTEDITOR/ACTION_CONVERT_FILE_IN_PROGRESS') }}
      </span>
      <span class="button" @click="view">
        {{ t('OFFICEDOCUMENTEDITOR/ACTION_VIEW_FILE') }}
      </span>
      <span class="button secondary_button" @click="cancel">
        {{ t('COREWEBCLIENT/ACTION_CANCEL') }}
      </span>
    </div>
  </div>
</template>
