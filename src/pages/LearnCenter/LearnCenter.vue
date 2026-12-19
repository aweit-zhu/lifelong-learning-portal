<template>
  <PageLayout>
    <template v-slot:main-content>
      <div style="min-height: 200px; overflow-y" class="bg-grey-4">
        <TabPanelPage :tabs="tabs"></TabPanelPage>
      </div>
    </template>
  </PageLayout>
</template>

<script setup lang="ts">
import PageLayout from 'src/layouts/PageLayout.vue';
import TabPanelPage from 'src/components/business/TabPanelPage.vue';
import MyCourse from 'src/pages/LearnCenter/MyCourse.vue';
import { ref } from 'vue';
import { Tab } from 'src/components/models';
const tabs = ref<Tab[]>([
  {
    name: 'my-course',
    label: '我的課程',
    isActive: true,
    tabPanel: MyCourse,
  },
]);
</script>
