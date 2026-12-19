<template>
  <q-footer class="q-pa-sm bg-white text-black text-center absolute-bottom">
    <div
      class="row justify-between q-mx-auto items-center"
      style="width: 800px"
    >
      <div class="q-mr-lg">
        © 2024 終身學習平台 Demo｜作品集展示用，資料皆為虛構
      </div>
      <div class="row items-center">
        <q-icon name="language" size="2em" />
        <q-select
          v-model="locale"
          :options="localeOptions"
          borderless
          transition-show="flip-up"
          transition-hide="flip-down"
          emit-value
          map-options
          options-dense
          dense
          style="min-width: 50px"
          class="q-mx-md"
          @update:model-value="changeLocale"
        />
      </div>
    </div>
  </q-footer>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';

const { locale } = useI18n({ useScope: 'global' });
locale.value = localStorage.getItem('locale') || 'zh-TW';
const localeOptions = ref([
  { value: 'zh-TW', label: '繁體中文' },
  { value: 'zh-CN', label: '简体中文' },
  { value: 'en-US', label: 'English' },
  { value: 'vi-VN', label: 'Tiếng Việt' },
  { value: 'th-TH', label: 'ไทย' },
]);
const changeLocale = (newLocale: string) => {
  locale.value = newLocale;
  localStorage.setItem('locale', newLocale);
};
</script>
