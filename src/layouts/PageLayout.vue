<template>
  <q-layout class="justify-center">
    <div class="q-mt-sm bg-white">
      <template v-if="$slots['action-button']">
        <slot name="action-button"></slot>
        <div class="q-mt-md">
          <slot name="main-content"></slot>
        </div>
      </template>
      <template v-else>
        <div class="q-mt-lg">
          <slot name="main-content"></slot>
        </div>
      </template>
    </div>
  </q-layout>
</template>
