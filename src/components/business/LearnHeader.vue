<template>
  <q-header class="bg-white text-black">
    <q-toolbar class="q-pa-md justify-center">
      <q-img
        :loading-show-delay="1000"
        :src="imgUrl"
        spinner-color="white"
        style="max-width: 180px"
        @click="() => router.push('/')"
        class="cursor-pointer"
      />

      <!--學習中心-->
      <div
        @mouseover="() => showLearnType(false)"
        class="cursor-pointer q-ml-md q-mr-sm menu-item"
        @click="() => router.push('/learnCenter')"
      >
        <!-- <q-icon name="local_library" size="40px" class="q-ml-md text-grey-5" /> -->
        <span class="text-no-wrap">{{ t('learnCenter') }}</span>
      </div>
      <!--報名課程-->
      <div
        @mouseover="() => showLearnType(true)"
        class="cursor-pointer q-mx-sm menu-item"
        @click="() => learnCourseClick('ALL')"
      >
        <!-- <q-icon name="category" size="40px" class="q-ml-md text-grey-5" /> -->
        <span class="text-no-wrap">{{ t('learnCourse') }}</span>
      </div>
      <!--個人中心-->
      <div
        @mouseover="() => showLearnType(false)"
        class="cursor-pointer q-mx-sm menu-item"
        @click="() => router.push('/personalCenter')"
      >
        <!-- <q-icon name="analytics" size="40px" class="q-ml-md text-grey-5" /> -->
        <span class="text-no-wrap">{{ t('personCsnter') }}</span>
      </div>
      <!--搜索課程-->
      <q-input
        rounded
        outlined
        v-model="searchLearnType"
        :dense="true"
        class="q-mx-md"
        style="width: 220px"
      >
        <template v-slot:append>
          <q-avatar>
            <img src="https://cdn.quasar.dev/logo-v2/svg/logo.svg" />
          </q-avatar>
        </template>
      </q-input>
      <!--通知-->
      <q-icon
        class="q-mx-md"
        name="notifications"
        size="30px"
        color="primary"
      />
      <!--個人用戶-->
      <q-btn flat>
        <q-avatar color="primary" text-color="white">
          <!-- <img src="https://cdn.quasar.dev/img/avatar2.jpg" /> -->
          示
        </q-avatar>
        <span class="q-mx-md">示範學員</span>
        <q-menu anchor="bottom middle" self="top middle">
          <q-list style="min-width: 150px">
            <q-item clickable v-close-popup>
              <q-item-section>個人資料</q-item-section>
            </q-item>
            <q-separator />
            <q-item clickable v-close-popup>
              <q-item-section>登出</q-item-section>
            </q-item>
          </q-list>
        </q-menu>
      </q-btn>
    </q-toolbar>
    <!--課程分類-->
    <div
      class="learnType-div shadow-1"
      :class="learnTypeVisible ? 'learnType-div-visible' : ''"
      @mouseleave="() => showLearnType(false)"
    >
      <div class="bg-white fixed" style="height: 200px; width: 100%">
        <div class="row justify-center">
          <q-card
            v-for="(parent, index) in learnTypes"
            :key="parent.id"
            class="learnType-parent q-mx-md q-mt-md cursor-pointer relative-position"
            :class="{ 'learnType-parent-active': index === activeIndex }"
            @mouseover="() => (activeIndex = index)"
            @click="() => learnCourseClick(parent.id)"
          >
            <q-img :src="parent.image" style="border-radius: 1em">
              <div class="card-overlay"></div>
            </q-img>
            <div
              class="absolute"
              style="
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                z-index: 10;
              "
            >
              <div class="row items-center no-wrap text-white">
                <q-icon :name="parent.icon ?? 'description'" size="sm" />
                <span class="text-h6 text-weight-bold text-no-wrap q-ml-sm">{{
                  parent.title
                }}</span>
              </div>
            </div>
          </q-card>
        </div>
        <div class="row justify-center q-ml-lg q-mt-lg">
          <q-chip
            v-for="child in learnTypes[activeIndex]?.children"
            :key="child.id"
            color="white"
            text-color="black"
            :icon="child.icon ?? 'bookmark'"
            class="q-mx-md learnType-child"
            clickable
            @click="() => learnCourseClick(learnTypes[activeIndex].id)"
          >
            {{ child.title }}
          </q-chip>
        </div>
      </div>
    </div>
  </q-header>
</template>

<script setup lang="ts">
import { LearnType } from 'src/model/learnType';
import { ref } from 'vue';
import portalLogo from 'src/assets/portal-logo.svg';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
const imgUrl = ref<string>(portalLogo);
const learnTypeVisible = ref<boolean>(false);
const activeIndex = ref<number>(0);
const searchLearnType = ref<string>('');
const router = useRouter();
const emit = defineEmits(['showLearnType']);

function showLearnType(visible: boolean) {
  learnTypeVisible.value = visible;
  emit('showLearnType', visible);
}

function learnCourseClick(learnCourseId: string) {
  router.push({
    name: 'learnCourse',
    params: { id: learnCourseId },
  });
  showLearnType(false);
}

defineProps<{
  learnTypes: LearnType[];
}>();
</script>

<style scoped>
.learnType-div {
  transition-duration: 1s;
  position: relative;
  z-index: 1;
  transform: translate(0, -300px);
  opacity: 0;
}
.learnType-div-visible {
  transform: translate(0, 0px);
  z-index: 12;
  opacity: 100;
}

.learnType-parent {
  width: 100%;
  max-width: 140px;
  border-radius: 1em;
}
.learnType-parent .card-overlay {
  height: 100%;
  width: 100%;
  background-color: #737373a1;
}

.learnType-parent:hover .card-overlay,
.learnType-parent-active .card-overlay {
  height: 100%;
  width: 100%;
  background-color: #019fde;
}

.learnType-child {
  border: 1px solid black;
  transition: transform 0.3s ease, background-color 0.3s ease;
}

.learnType-child:hover {
  background-color: #019fde !important;
  transform: scale(1.1);
}

.menu-item > * {
  font-weight: bold;
}

.menu-item:hover > * {
  color: #019fde !important;
  font-weight: bold;
}
</style>
