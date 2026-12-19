<template>
  <q-card class="my-card shadow-2 cursor-pointer q-mx-sm">
    <!-- <q-video src="https://www.youtube.com/embed/k3_tw44QsZQ?rel=0" /> -->
    <img
      class="learn-img"
      :src="
        course.imgUrl ??
        `https://picsum.photos/seed/course-${course.id}/600/400`
      "
      height="150px"
    />
    <q-card-section>
      <div class="text-h6">{{ course.title }}</div>
      <div class="text-subtitle2">{{ course.subTitle }}</div>
    </q-card-section>
    <q-card-section class="q-pt-none absolute bottom-0">
      {{ course.learnPeriod }} - {{ course.finishedRate ?? 0 }} %
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { Course } from 'src/model/course';

defineProps<{
  course: Course;
}>();

</script>
<style lang="sass" scoped>
.my-card
  width: 100%
  max-width: 280px
  height: 300px
  overflow: hidden
</style>

<style scoped>
.learn-img {
  transition: transform 0.3s; /* 添加平滑過渡 */
}
.learn-img:hover {
  transform: scaleX(1.2);
}
</style>
