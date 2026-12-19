<!--課程列表(分頁功能)-->
<template>
  <div class="col">
    <div class="row justify-end q-pr-lg q-mb-md">
      <q-pagination
        v-model="currentPage"
        :max="totalPages"
        input
        @update:model-value="changePage"
      />
      <!-- 每頁筆數選擇 -->
      <q-select
        v-model="perPageSize"
        :options="[5, 10, 20]"
        label="每頁顯示"
        outlined
        dense
        class="q-ml-md"
        @update:model-value="changePage"
        style="width: 100px"
      />
    </div>
    <div class="row">
      <CourseCard
        v-for="course in courses"
        :key="course.id"
        :course="course"
        :style="{ width: width }"
        class="q-mb-sm"
      >
      </CourseCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Course } from 'src/model/course';
import CourseCard from './CourseCard.vue';
import { ref } from 'vue';

const props = defineProps<{
  width: string;
  courses: Course[];
  currentPage: number;
  totalPages: number;
  perPageSize?: number;
}>();

const emit = defineEmits(['changePage']);
const currentPage = ref<number>(props.currentPage ?? 1);
const perPageSize = ref<number>(props.perPageSize ?? 5);

function changePage() {
  emit('changePage', {
    perPageSize: perPageSize.value,
    currentPage: currentPage.value,
  });
}
</script>
