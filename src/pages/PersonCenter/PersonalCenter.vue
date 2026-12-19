<template>
  <PageLayout>
    <template v-slot:action-button>
      <div
        style="height: 80px; width: 1000px"
        class="bg-white row items-center q-mx-auto"
      >
        <div class="row justify-start items-center" style="width: 50%">
          <q-btn
            class="shadow-1 q-mx-md text-weight-bold"
            push
            outline
            color="primary"
            label="學習紀錄"
            @click="() => actionClick(1)"
            icon="local_library"
          />
          <q-btn
            class="shadow-1 q-mx-md text-weight-bold"
            push
            outline
            color="primary"
            label="申請及簽核"
            icon="checklist"
            @click="() => actionClick(2)"
          />
          <q-btn
            class="shadow-1 q-mx-md text-weight-bold"
            push
            outline
            color="primary"
            label="我的證書"
            icon="feed"
            @click="() => actionClick(3)"
          />
        </div>
      </div>
    </template>
    <template v-slot:main-content>
      <div style="min-height: 200px" class="bg-grey-4">
        <TabPanelPage :tabs="tabs1" v-if="currentAction == 1"></TabPanelPage>
        <TabPanelPage :tabs="tabs2" v-if="currentAction == 2"></TabPanelPage>
        <TabPanelPage :tabs="tabs3" v-if="currentAction == 3"></TabPanelPage>
      </div>
    </template>
  </PageLayout>
</template>

<script setup lang="ts">
import { Tab } from 'src/components/models';
import { ref } from 'vue';
import PageLayout from 'src/layouts/PageLayout.vue';
import TabPanelPage from 'src/components/business/TabPanelPage.vue';
import MyApply from './MyApply.vue';
import MyApproval from './MyApproval.vue';
import LearnRecord from './LearnRecord.vue';
import MyCertificate from './MyCertificate.vue';
const currentAction = ref<number>(1);

function actionClick(action: number) {
  currentAction.value = action;
}

const tabs1 = ref<Tab[]>([
  {
    name: 'my-apply',
    label: '我的學習',
    isActive: true,
    tabPanel: LearnRecord,
  },
]);

const tabs2 = ref<Tab[]>([
  {
    name: 'my-apply',
    label: '我的申請',
    isActive: true,
    tabPanel: MyApply,
  },
  {
    name: 'my-approval',
    label: '我的簽核',
    isActive: true,
    tabPanel: MyApproval,
  },
]);

const tabs3 = ref<Tab[]>([
  {
    name: 'my-apply',
    label: '我的證書',
    isActive: true,
    tabPanel: MyCertificate,
  },
]);
</script>
