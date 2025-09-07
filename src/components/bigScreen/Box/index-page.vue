<template>
  <div class="box">
    <slot></slot>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';
const props = defineProps({
  width: {
    type: [Number, String],
    default: 737 / 2,
  },
  height: {
    type: [Number, String],
    default: 298,
  },
});
</script>
<style lang="scss" scoped>
.box {
  @include boxWidth(v-bind('props.width'));
  @include boxhHeight(v-bind('props.height'));
  @include MarginBottom(10);
  @include FontSize(14);
  @include Padding(20, 0, 0, 27);
  box-sizing: border-box;
  overflow: hidden;
}
</style>
