<template>
  <q-layout view="hHh Lpr fFf">
    <!--Header-->
    <LearnHeader
      :learnTypes="learnTypes"
      @showLearnType="
        (visible) => {
          showLearnType = visible;
        }
      "
    ></LearnHeader>
    <!--頁面渲染-->
    <q-page-container class="bg-grey-4">
      <router-view />
    </q-page-container>
    <!--頁尾-->
    <LearnFooter />
  </q-layout>
  <!-- 遮罩背景 -->
  <transition name="fade">
    <div v-if="showLearnType" class="overlay"></div>
  </transition>
</template>

<script setup lang="ts">
import LearnFooter from 'src/components/business/LearnFooter.vue';
import LearnHeader from 'src/components/business/LearnHeader.vue';
import { LearnType } from 'src/model/learnType';
import { useLearnTypesStore } from 'src/stores/learnTypes';
import { onMounted, ref } from 'vue';

const showLearnType = ref<boolean>(false);
const learnTypes = ref<LearnType[]>([]);

const learnTypesStore = useLearnTypesStore();

const initializeData = () => {
  const initialData: LearnType[] = [
    {
      id: '001',
      title: '資訊安全',
      link: '#',
      icon: 'security',
      children: [
        {
          id: '00101',
          title: '全部',
        },
        {
          id: '00102',
          title: '法規',
          icon: 'gavel',
        },
        {
          id: '00103',
          title: '核心教育',
          icon: 'security',
        },
      ],
    },
    {
      id: '002',
      title: 'AI人工智慧',
      link: '#',
      icon: 'psychology',
      children: [
        {
          id: '00201',
          title: '全部',
        },
        {
          id: '00202',
          title: '專業知能',
          icon: 'psychology',
        },
        {
          id: '00203',
          title: 'AI應用',
          icon: 'psychology',
        },
      ],
    },
    {
      id: '003',
      title: '職場技能',
      link: '#',
      icon: 'movie_filter',
      children: [
        {
          id: '00301',
          title: '全部',
        },
        {
          id: '00302',
          title: '職場應用',
          icon: 'movie_filter',
        },
      ],
    },
  ];
  learnTypesStore.learnTypes = initialData;
};

onMounted(() => {
  initializeData();
  learnTypes.value = learnTypesStore.learnTypes;
});
</script>

<style scoped>
/* 遮罩背景樣式 */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5); /* 半透明黑色 */
  z-index: 10; /* 確保在最上層 */
  pointer-events: auto;
}
</style>
