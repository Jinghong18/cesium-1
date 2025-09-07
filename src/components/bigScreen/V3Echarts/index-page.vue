<template>
  <div class="container" :id="container" ref="chartRef"></div>
</template>

<script setup>
import { markRaw, onMounted, onUnmounted, reactive, ref, watch, defineProps, nextTick } from 'vue';
import * as charts from 'echarts';

const props = defineProps({
  options: {
    type: Object,
    require: true,
  },
  width: {
    type: Number,
    require: false,
  },
  height: {
    type: Number,
    default: 200,
  },
  top: {
    type: Number,
    default: 0,
  },
  isFirst: {
    type: Boolean,
    default: false,
  },
  container: {
    type: String,
    default: 'container',
  },
});
const chartRef = ref();
const Aecharts = reactive({ value: '' });


const Resize = () => {
  const dom = window.getComputedStyle(chartRef.value);
  Aecharts.value.resize({
    width: dom.width,
    height: dom.height,
  });
};

const changeEcharts = (options) => {
  if (!Aecharts.value) return;
  Aecharts.value.setOption(options);
  if (props.isFirst) {
    let index = 0;
    Aecharts.value.dispatchAction({
      type: 'highlight',
      seriesIndex: 0,
      dataIndex: 0,
    });
    Aecharts.value.on('mouseover', (e) => {
      if (e.dataIndex !== index) {
        Aecharts.value.dispatchAction({
          type: 'downplay',
          seriesIndex: 0,
          dataIndex: index,
        });
      } else {
        Aecharts.value.dispatchAction({
          type: 'highlight',
          seriesIndex: 0,
          dataIndex: e.dataIndex,
        });
      }
    });
    Aecharts.value.on('mouseout', (e) => {
      index = e.dataIndex;
      Aecharts.value.dispatchAction({
        type: 'highlight',
        seriesIndex: 0,
        dataIndex: e.dataIndex,
      });
    });
  }



};

watch(
  () => props.options,
  newval => {
    if (newval) {
      console.log(props)
      // debugger
      changeEcharts(newval);
    }
  },
  {
    deep: true,
    immediate: true,
  },
);

watch(
  () => chartRef.value,
  val => {
    if (val) {

      if (chartRef.value) {
        Aecharts.value = markRaw(charts.init(chartRef.value));
        changeEcharts(props.options);

      }
    }
  },
  { immediate: true },
);

onMounted(() => {
  nextTick(() => {
    const dom = window.getComputedStyle(chartRef.value);
    Aecharts.value.resize({
      width: dom.width,
      height: dom.height,
    });
  });

  window.addEventListener('resize', Resize);
});
onUnmounted(() => {
  window.removeEventListener('resize', Resize);
});
</script>

<style lang="scss" scoped>
.container {
  @include boxWidth(v-bind("props.width"));

  @include boxhHeight(v-bind("props.height"));

  @include boxMarginTop(v-bind("props.top"));
  //   background: #000;
  @include BorderRadius(8);
}
</style>
