<template>
  <q-page class="col items-center justify-evenly">
    <div class="bg-white">
      <div class="q-pt-lg text-h4 text-weight-bold text-center">
        今天 ,
        <span class="text-primary">我想學習...</span>
      </div>
      <div class="q-pa-md">
        <q-carousel
          v-model="slide"
          transition-prev="slide-right"
          transition-next="slide-left"
          swipeable
          animated
          control-color="amber"
          navigation
          padding
          arrows
          height="400px"
          class=""
        >
          <q-carousel-slide :name="1" class="column no-wrap">
            <div
              class="row fit justify-start items-center q-gutter-xs q-col-gutter no-wrap"
            >
              <q-img
                class="rounded-borders col-6 full-height cursor-pointer"
                src="https://cdn.quasar.dev/img/mountains.jpg"
              />
              <q-img
                class="rounded-borders col-6 full-height cursor-pointer"
                src="https://cdn.quasar.dev/img/parallax1.jpg"
              />
            </div>
          </q-carousel-slide>
          <q-carousel-slide :name="2" class="column no-wrap">
            <div
              class="row fit justify-start items-center q-gutter-xs q-col-gutter no-wrap"
            >
              <q-img
                class="rounded-borders col-6 full-height cursor-pointer"
                src="https://cdn.quasar.dev/img/parallax2.jpg"
              />
              <q-img
                class="rounded-borders col-6 full-height cursor-pointer"
                src="https://cdn.quasar.dev/img/quasar.jpg"
              />
            </div>
          </q-carousel-slide>
          <q-carousel-slide :name="3" class="column no-wrap">
            <div
              class="row fit justify-start items-center q-gutter-xs q-col-gutter no-wrap"
            >
              <q-img
                class="rounded-borders col-6 full-height cursor-pointer"
                src="https://cdn.quasar.dev/img/cat.jpg"
              />
              <q-img
                class="rounded-borders col-6 full-height cursor-pointer"
                src="https://cdn.quasar.dev/img/linux-avatar.png"
              />
            </div>
          </q-carousel-slide>
          <q-carousel-slide :name="4" class="column no-wrap">
            <div
              class="row fit justify-start items-center q-gutter-xs q-col-gutter no-wrap"
            >
              <q-img
                class="rounded-borders col-6 full-height cursor-pointer"
                src="https://cdn.quasar.dev/img/material.png"
              />
              <q-img
                class="rounded-borders col-6 full-height cursor-pointer"
                src="https://cdn.quasar.dev/img/donuts.png"
              />
            </div>
          </q-carousel-slide>
        </q-carousel>
      </div>
    </div>
    <div style="height: 400px">
      <div class="q-py-md q-pl-lg text-h6 text-weight-bold text-left">
        熱門推薦
      </div>
      <div class="row justify-center">
        <CourseCard
          v-for="course in pickCourses(0, gridCols)"
          :key="course.id"
          :course="course"
        />
      </div>
    </div>
    <div style="height: 400px">
      <div class="q-py-md q-pl-lg text-h6 text-weight-bold text-left">
        精選課程
      </div>
      <div class="row justify-center">
        <CourseCard
          v-for="course in pickCourses(5, gridCols)"
          :key="course.id"
          :course="course"
        />
      </div>
    </div>
    <div style="height: 400px">
      <div class="q-py-md q-pl-lg text-h6 text-weight-bold text-left">
        您可能喜歡
      </div>
      <div class="row justify-center">
        <CourseCard
          v-for="course in pickCourses(10, gridCols)"
          :key="course.id"
          :course="course"
        />
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { Screen } from 'quasar';
import CourseCard from 'src/components/business/CourseCard.vue';
import { pickCourses } from 'src/mock/courses';

const slide = ref<number>(1);

const gridCols = ref(4); // 預設為小螢幕的列數

// 動態更新列數
const updateGridCols = () => {
  gridCols.value = Screen.gt.md ? 6 : 4; // 判斷是否大於中型螢幕
};

// 初始化時執行
updateGridCols();

// 監聽螢幕寬度變化
watch(
  () => Screen.width, // 監聽 Screen 的寬度
  updateGridCols
);
</script>
