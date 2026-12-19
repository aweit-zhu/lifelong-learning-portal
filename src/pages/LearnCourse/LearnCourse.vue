<template>
  <PageLayout>
    <template v-slot:action-button>
      <div
        style="height: 80px; width: 1000px"
        class="bg-white row items-center q-mx-auto"
      >
        <div class="col">
          <div class="q-my-sm q-pl-md text-weight-bold">
            {{ title }}
          </div>
          <div class="row justify-start items-center" style="width: 50%">
            <q-btn
              v-for="learnType in learnTypes"
              :key="learnType.id"
              class="shadow-1 q-mx-md text-weight-bold"
              push
              outline
              color="primary"
              :label="learnType.title"
            />
          </div>
        </div>
      </div>
    </template>
    <template v-slot:main-content>
      <div style="min-height: 200px" class="bg-grey-4 row justify-center">
        下半部分
      </div>
    </template>
  </PageLayout>
</template>

<script setup lang="ts">
import PageLayout from 'src/layouts/PageLayout.vue';
import { LearnType } from 'src/model/learnType';
import { useLearnTypesStore } from 'src/stores/learnTypes';
import { onMounted, ref } from 'vue';
import { onBeforeRouteUpdate, useRoute } from 'vue-router';

const title = ref<string>('全部課程');
const learnTypes = ref<LearnType[] | undefined>();
const route = useRoute();

async function refresh(id: string) {
  const learnTypesStore = await useLearnTypesStore();
  if (id === 'ALL') {
    title.value = '全部課程';
    learnTypes.value = learnTypesStore.learnTypes;
    return;
  }

  const learnType = learnTypesStore.findById(id as string);
  if (learnType) {
    title.value = learnType?.title ?? '';
    learnTypes.value = learnType?.children ?? [];
  }
}

onMounted(() => {
  const id = route.params.id as string;
  if (id) {
    refresh(id);
  }
});

onBeforeRouteUpdate((to, from, next) => {
  const newId = to.params.id as string;
  if (newId) {
    refresh(newId);
  }
  next();
});
</script>
