<template>
  <div class="row q-mb-md">
    <!--全部學習年度-->
    <q-btn-dropdown
      color="black"
      :label="leranYear"
      outline
      rounded
      class="q-mx-sm"
    >
      <q-list>
        <q-item
          v-for="year in learnYears"
          :key="year"
          clickable
          v-close-popup
          @click="setLearnYear(year)"
        >
          <q-item-section>
            <q-item-label>{{ year }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-btn-dropdown>
    <!--全部上課方式-->
    <q-btn-dropdown
      color="black"
      :label="learnType"
      outline
      rounded
      class="q-mx-sm"
    >
      <q-list>
        <q-item
          v-for="learnType in learnTypes"
          :key="learnType"
          clickable
          v-close-popup
          @click="setLearnType(learnType)"
        >
          <q-item-section>
            <q-item-label>{{ learnType }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-btn-dropdown>
    <!--全部分類-->
    <q-btn-dropdown
      color="black"
      :label="courseType"
      outline
      rounded
      class="q-mx-sm"
    >
      <q-list>
        <q-item
          v-for="courseType in courseTypes"
          :key="courseType"
          clickable
          v-close-popup
          @click="setCourseType(courseType)"
        >
          <q-item-section>
            <q-item-label>{{ courseType }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-btn-dropdown>
  </div>
  <div class="col">
    <div class="row justify-between q-mb-md">
      <div
        style="height: 300px; width: 470px"
        class="q-mr-sm bg-white shadow-1 rounded-borders"
      >
        <p class="text-weight-bold q-pl-lg q-pt-sm text-h6 q-mb-auto">完訓率</p>
        <div id="chart" style="width: 400px; height: 250px"></div>
      </div>
      <div
        style="height: 300px; width: 470px"
        class="bg-white shadow-1 rounded-borders"
      >
        <p class="text-weight-bold q-pl-lg q-pt-sm text-h6 q-mb-auto">
          課程學習狀態
        </p>
        <div id="chart2" style="width: 400px; height: 250px"></div>
      </div>
    </div>
    <div style="min-height: 300px" class="bg-white shadow-1 rounded-borders">
      <p class="text-weight-bold q-pl-lg q-pt-sm text-h6">課程學習數據</p>
      <div class="q-pa-md">
        <q-table :rows="rows" :columns="columns" row-key="name" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import * as echarts from 'echarts';

const leranYear = ref<string>('全部學習年度');
const learnYears = ref<string[]>(['全部學習年度', '2024']);
function setLearnYear(year: string) {
  leranYear.value = year; // 設置選擇的值
}

const learnType = ref<string>('全部上課方式');
const learnTypes = ref<string[]>(['全部上課方式', '線上課程', '教室課程']);
function setLearnType(type: string) {
  learnType.value = type; // 設置選擇的值
}
const courseType = ref<string>('全部分類');
const courseTypes = ref<string[]>([
  '全部分類',
  '資訊安全',
  'AI人工智慧應用',
  '職場技能',
  '未分類',
]);
function setCourseType(type: string) {
  courseType.value = type; // 設置選擇的值
}

const columns = ref([
  {
    name: 'course_name',
    label: '課程名稱',
    field: 'course_name',
    sortable: true,
    align: 'left' as const,
  },
  {
    name: 'status',
    label: '學習狀態',
    field: 'status',
    sortable: true,
    align: 'left' as const,
  },
  {
    name: 'className',
    label: '班級名稱',
    field: 'className',
    sortable: true,
    align: 'left' as const,
  },
  {
    name: 'classCode',
    label: '班級代碼',
    field: 'classCode',
    align: 'left' as const,
  },
  {
    name: 'course_source',
    label: '課程來源',
    field: 'course_source',
    align: 'left' as const,
  },
  {
    name: 'duration',
    label: '閱讀時間',
    field: 'duration',
    align: 'left' as const,
  },
  {
    name: 'grade',
    label: '測驗總成績',
    field: 'grade',
    align: 'left' as const,
  },
  {
    name: 'pass_duration',
    label: '通過期限',
    field: 'pass_duration',
    align: 'left' as const,
  },
  {
    name: 'pass_date',
    label: '通過日期',
    field: 'pass_date',
    align: 'left' as const,
  },
  {
    name: 'course_type',
    label: '課程類型',
    field: 'course_type',
    align: 'left' as const,
  },
]);

const rows = [
  {
    course_name: '課程 1 - 大數據分析',
    status: '已完成',
    className: '梯次 3',
    classCode: 'IS439',
    course_source: '自行報名',
    duration: '01:55:48',
    grade: '46',
    pass_duration: '-',
    pass_date: '2024-06-21',
    course_type: '線上課程',
  },
  {
    course_name: '課程 2 - 數位行銷',
    status: '已完成',
    className: '梯次 4',
    classCode: 'IS134',
    course_source: '單位指派',
    duration: '13:19:57',
    grade: '37',
    pass_duration: '-',
    pass_date: '2024-04-20',
    course_type: '自建課程',
  },
  {
    course_name: '課程 3 - 數位行銷',
    status: '未開始',
    className: '梯次 3',
    classCode: 'IS110',
    course_source: '單位指派',
    duration: '14:36:41',
    grade: '84',
    pass_duration: '-',
    pass_date: '-',
    course_type: '外部課程',
  },
  {
    course_name: '課程 4 - 人工智慧',
    status: '已完成',
    className: '梯次 3',
    classCode: 'IS979',
    course_source: '自行報名',
    duration: '00:05:54',
    grade: '65',
    pass_duration: '2個月',
    pass_date: '2024-07-27',
    course_type: '自建課程',
  },
  {
    course_name: '課程 5 - 大數據分析',
    status: '未開始',
    className: '梯次 4',
    classCode: 'IS933',
    course_source: '單位指派',
    duration: '16:39:49',
    grade: '19',
    pass_duration: '-',
    pass_date: '-',
    course_type: '外部課程',
  },
];

onMounted(() => {
  const chart = echarts.init(document.getElementById('chart'));
  chart.setOption({
    tooltip: {
      trigger: 'item',
    },
    legend: {
      orient: 'vertical', // 垂直排列
      left: 'right', // 放在右側
      top: 'middle', // 垂直居中
    },
    series: [
      {
        name: 'Access From',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2,
        },
        label: {
          show: false,
          position: 'center',
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
            fontWeight: 'bold',
          },
        },
        labelLine: {
          show: false,
        },
        data: [
          { value: 20, name: '已完課' },
          { value: 80, name: '未完課' },
        ],
      },
    ],
  });

  const chart2 = echarts.init(document.getElementById('chart2'));
  chart2.setOption({
    tooltip: {
      trigger: 'item',
    },
    legend: {
      orient: 'vertical', // 垂直排列
      left: 'right', // 放在右側
      top: 'middle', // 垂直居中
    },
    series: [
      {
        name: 'Access From',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2,
        },
        label: {
          show: false,
          position: 'center',
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 20,
            fontWeight: 'bold',
          },
        },
        labelLine: {
          show: false,
        },
        data: [
          { value: 20, name: '通過(含免修)' },
          { value: 30, name: '學習中' },
          { value: 40, name: '未開始' },
          { value: 50, name: '未通過' },
          { value: 60, name: '待處理' },
          { value: 15, name: '簽核中' },
        ],
      },
    ],
  });
});
</script>
