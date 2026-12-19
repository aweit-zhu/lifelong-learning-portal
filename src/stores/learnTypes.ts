import { defineStore } from 'pinia';
import { LearnType } from 'src/model/learnType';

export const useLearnTypesStore = defineStore('learnTypes', {
  state: () => ({
    learnTypes: [] as LearnType[],
  }),
  getters: {
    // 獲取所有類別的標題
    allTitles: (state): string[] => state.learnTypes.map((type) => type.title),
    // 根據 ID 查找類別
    findById:
      (state) =>
      (id: string): LearnType | undefined =>
        state.learnTypes.find((type) => type.id === id),
  },
  actions: {
    // 添加新類別
    addLearnType(newType: LearnType) {
      this.learnTypes.push(newType);
    },
    // 更新類別
    updateLearnType(id: string, updatedData: Partial<LearnType>) {
      const type = this.learnTypes.find((type) => type.id === id);
      if (type) {
        Object.assign(type, updatedData);
      }
    },
    // 刪除類別
    deleteLearnType(id: string) {
      this.learnTypes = this.learnTypes.filter((type) => type.id !== id);
    },
  },
});
