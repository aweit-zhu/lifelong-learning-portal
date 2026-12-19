export interface Todo {
  id: number;
  content: string;
}

export interface Meta {
  totalCount: number;
}

export interface Tab {
  name: string;
  label: string;
  isActive?: boolean;
  tabPanel: Component;
}
import { Component } from 'vue';
