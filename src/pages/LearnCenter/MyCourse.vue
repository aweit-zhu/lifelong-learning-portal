<template>
  <div class="row q-mb-lg">
    <q-btn
      rounded
      :color="btnColor(1)"
      class="q-mx-sm"
      size="md"
      @click="() => btnClick(1)"
      >全部課程</q-btn
    >
    <q-btn
      rounded
      :color="btnColor(2)"
      class="q-mx-sm"
      size="md"
      @click="() => btnClick(2)"
      >指派課程</q-btn
    >
    <q-btn
      rounded
      :color="btnColor(3)"
      class="q-mx-sm"
      size="md"
      @click="() => btnClick(3)"
      >已報名課程</q-btn
    >
  </div>
  <div class="row">
    <CourseCardWithPagination
      :courses="courses"
      :width="'220px'"
      @changePage="changePage"
      :currentPage="currentPage"
      :perPageSize="perPageSize"
      :totalPages="totalPages"
    />
  </div>
</template>
<script setup lang="ts">
import CourseCardWithPagination from 'src/components/business/CourseCardWithPagination.vue';
import { Course } from 'src/model/course';
import { computed, ref } from 'vue';

const curBtnIndex = ref<number>(1);

const coursesMap = ref<Record<number, Course[]>>();

coursesMap.value = {
  1: [
    {
      id: 1,
      title: '數位行銷到智慧體驗之個案及演練',
      subTitle: '約2 小時',
      learnPeriod: '無期間',
      finishedRate: 100,
    },
    {
      id: 2,
      title: 'Excel 資料分析實務：樞紐分析與圖表',
      subTitle: '約2 小時',
      learnPeriod: '無期間',
      finishedRate: 100,
    },
    {
      id: 3,
      title: '職場簡報設計：讓數據說故事',
      subTitle: '約2 小時',
      learnPeriod: '無期間',
      finishedRate: 100,
    },
    {
      id: 4,
      title: 'Python 程式入門：從零開始自動化',
      subTitle: '約2 小時',
      learnPeriod: '無期間',
      finishedRate: 100,
    },
    {
      id: 1,
      title: '專案管理基礎與敏捷開發',
      subTitle: '約2 小時',
      learnPeriod: '無期間',
      finishedRate: 100,
    },
    {
      id: 2,
      title: '商業英文書信寫作',
      subTitle: '約2 小時',
      learnPeriod: '無期間',
      finishedRate: 100,
    },
    {
      id: 3,
      title: '生成式 AI 工具在工作上的應用',
      subTitle: '約2 小時',
      learnPeriod: '無期間',
      finishedRate: 100,
    },
    {
      id: 4,
      title: '個人理財與退休規劃',
      subTitle: '約2 小時',
      learnPeriod: '無期間',
      finishedRate: 100,
    },
  ],
  2: [
    {
      id: 1,
      title: '基礎攝影與手機影像後製',
      subTitle: '約2 小時',
      learnPeriod: '無期間',
      finishedRate: 100,
    },
  ],
  3: [
    {
      id: 1,
      title: '餐飲創業：從市場調查到展店',
      subTitle: '約2 小時',
      learnPeriod: '無期間',
      finishedRate: 100,
    },
    {
      id: 3,
      title: '資訊安全意識：辨識釣魚郵件',
      subTitle: '約2 小時',
      learnPeriod: '無期間',
      finishedRate: 100,
    },
    {
      id: 4,
      title: '長照服務概論與照顧技巧',
      subTitle: '約2 小時',
      learnPeriod: '無期間',
      finishedRate: 100,
    },
  ],
};

function btnClick(btnIndex: number) {
  curBtnIndex.value = btnIndex;
}

function btnColor(btnIndex: number) {
  return btnIndex === curBtnIndex.value ? 'secondary' : 'grey-6';
}

// 資料分頁處理 START
interface Pagination {
  perPageSize: number;
  currentPage: number;
}
function changePage(page: Pagination) {
  perPageSize.value = page.perPageSize;
  currentPage.value = page.currentPage;
}
const currentPage = ref<number>(1);
const perPageSize = ref<number>(5);
const totalPages = computed(() => {
  const currentCourses = coursesMap.value
    ? coursesMap.value[curBtnIndex.value]
    : [];
  return Math.ceil(currentCourses.length / perPageSize.value);
});
const courses = computed(() => {
  const currentCourses = coursesMap.value
    ? coursesMap.value[curBtnIndex.value]
    : [];
  const startIndex = (currentPage.value - 1) * perPageSize.value;
  const endIndex = startIndex + perPageSize.value;
  return currentCourses.slice(startIndex, endIndex);
});
// 資料分頁處理 END
</script>
