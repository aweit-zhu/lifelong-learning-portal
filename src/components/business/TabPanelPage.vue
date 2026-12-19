<template>
  <div class="q-gutter-y-md q-mx-auto">
    <div style="width: 100%" class="bg-white q-pt-lg">
      <div class="q-mx-auto" style="width: 1000px">
        <q-tabs
          v-model="tab"
          dense
          class="text-grey"
          active-color="primary"
          indicator-color="primary"
          narrow-indicator
          align="left"
        >
          <q-tab
            v-for="tab in tabs"
            :key="tab.name"
            :name="tab.name"
            :label="tab.label"
          />
        </q-tabs>
      </div>
    </div>
    <div class="q-mx-auto" style="width: 1000px">
      <q-tab-panels v-model="tab">
        <q-tab-panel
          v-for="tab in tabs"
          :key="tab.name"
          :name="tab.name"
          class="bg-grey-4"
        >
          <component :is="tab.tabPanel" />
        </q-tab-panel>
      </q-tab-panels>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { Tab } from '../models';

const tab = ref<string>('');
const props = defineProps<{
  tabs: Tab[];
}>();
onMounted(() => {
  const activeTab = props.tabs.find((t) => t.isActive);
  if (activeTab) {
    tab.value = activeTab.name;
  }
});
</script>
