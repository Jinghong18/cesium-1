<template>
  <Hearder></Hearder>
  <div class="container-integrate">
    <YeWu></YeWu>
    <TopBtn @clicks="topBtnbtnClick" :list="headBarList"></TopBtn>
    <BottomBtn @btnClick="BottomBtnbtnClick"></BottomBtn>
    <div id="cesiumContainer"></div>
    <div id="video" v-if="videShow">
      <div class="result-header">
        <div class="result-header-title">桥南监控视频</div>
        <div
          class="result-header-close"
          @click="
            () => {
              videShow = false;
            }
          "
        >
        </div>
      </div>
      <video src="@/assets/car.mp4" muted autoplay loop></video>
    </div>
    <div id="result">
      <div class="result-header">
        <div class="result-header-title">{{ infoData.name || "title" }}</div>
        <div class="result-header-close" @click="hideLayerCesium()">x</div>
      </div>

      <div class="result-content">
        <div class="result-content-item">
          <div class="result-content-item-lable">名称</div>
          <div class="result-content-item-value">GNSS</div>
        </div>
        <div class="result-content-item">
          <div class="result-content-item-lable">状态</div>
          <div class="result-content-item-value">
            {{ infoData.state ? "正常" : "离线" }}
          </div>
        </div>
      </div>

      <div class="result-jiantou"></div>
    </div>
  </div>
</template>
<script setup>
import Hearder from "./compoments/heard-page.vue";

import { onMounted, reactive, ref } from "vue";
import { Math as CesiumMath } from "cesium";
import YeWu from "./compoments/yewu1/yewu1-page.vue";
import TopBtn from "./compoments/top-btn.vue";
import BottomBtn from "./compoments/bottom-btn.vue";
import {
  initCesium,
  flyToCesium,
  eventCesiumThree,
  showLayerCesium,
  hideLayerCesium,
  initThree,
  getDBModelThree,
  createShuiCesium,
  createRtuModalThree,
  opacityModalThree,
  carQiaoThree,
  // getPolygonCesium,
  loop,
} from "./js/threeCesium";
const videShow = ref(false);

let minWGS84 = [112.3311738912685, 28.587769472943446];
let maxWGS84 = [112.33052874169472, 28.591728186526666];
// 头部地图动画
const headBarList = [
  {
    title: "桥梁外观图",
    isActive: false,
  },
  {
    title: "桥梁内观图",
    isActive: false,
  },
  {
    title: "模拟驾驶",
    isActive: false,
  },
];
const infoData = reactive({
  name: "",
  state: null,
});

/**
 * 1.加载模型
 * 2.加载水流
 */
function createThreeObject() {
  // 桥模型
  getDBModelThree(
    "/modal/qiao.glb",
    { x: 30, y: 40, z: 60 },
    { x: 0, y: 0, z: -6 },
    { x: CesiumMath.PI / 2, y: 0.19, z: 0 },
    { name: "qiaoliang", type: "桥" }
  );
  // 摄像头
  getDBModelThree(
    "/modal/yiqi.glb",
    { x: 50, y: 50, z: 50 },
    { x: -19, y: 120, z: 5 },
    { x: CesiumMath.PI / 2, y: 10, z: 0 },
    { name: "NanVideo", type: "摄像头" }
  );
  // 水流特性
  createShuiCesium(null);
  // 布点rtu
  createRtuModalThree(null);
}
/**
 * 底部按钮命令
 * @param {number} key
 */
const BottomBtnbtnClick = (key) => {
  let longitude, latitude, height, heading, pitch, roll;

  switch (key) {
    case 1:
      longitude = 112.3311390595944;
      latitude = 28.588372840267393;
      height = 10.474976237635795;
      heading = 351.0232801574282;
      pitch = -5.448892056852936;
      roll = 359.99999158205026;
      break;
    case 3:
      longitude = 112.3303711080248;
      latitude = 28.591978292999837;
      height = 8.189233969694023;
      heading = 171.59399298672997;
      pitch = -9.295908340369703;
      roll = 359.9999800695893;
      break;

    default:
      longitude = 112.33167104772974;
      latitude = 28.588858293688784;
      height = 24.224431974687455;
      heading = 322.3490898739463;
      pitch = -11.100227591662751;
      roll = 359.99998784862044;
      break;
  }
  flyToCesium(longitude, latitude, height, heading, pitch, roll);
};
/**
 * 头部按钮命令
 */
const topBtnbtnClick = (key) => {
  switch (key.title) {
    case "桥梁外观图":
      opacityModalThree(1, "桥");
      break;
    case "桥梁内观图":
      opacityModalThree(0, "桥");
      break;
    case "模拟驾驶":
      flyToCesium(
        112.3313409104523,
        28.58750573259659,
        16.14703816651296,
        351.8068119870002,
        -6.530712892681008,
        0.00003077972276766711,
        2
      );
      setTimeout(() => {
        carQiaoThree();
      }, 2090);
      // BottomBtnbtnClick(1)
      // 小汽车动画
      break;
    default:
      break;
  }
};
/**
 * 点击事件函数 回调函数
 * threeData 模型数据
 * longitude 经度
 * latitude 纬度
 */
const eventMap = (data) => {
  const { longitude, latitude, threeData } = data;
  if (threeData && longitude && longitude) {
    const { data: tdata } = threeData;
    switch (tdata.type) {
      case "rtu":
        infoData.name = tdata.name;
        infoData.state = tdata.state;
        showLayerCesium([longitude, latitude], 0, [116, -60], "result");
        break;
      case "摄像头":
        videShow.value = true;
        break;
      default:
        break;
    }
  }
};
onMounted(() => {
  // 初始化地图
  initCesium("cesiumContainer");
  // 遮罩层
  // getPolygonCesium();
  // 初始化3d场景
  initThree(minWGS84, maxWGS84);
  // 导入模型，水流
  createThreeObject();
  // 点击事件
  eventCesiumThree(eventMap);
  // 渲染
  loop();
  // 默认视角2
  BottomBtnbtnClick(2);
});
</script>

<style>
* {
  margin: 0;
  padding: 0;
}

#cesiumContainer,
.container-integrate {
  position: fixed;
  top: 0px;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

#cesiumContainer > canvas {
  position: absolute;
  top: 0;
  left: 0;
  /* 设置鼠标事件穿透 */
  pointer-events: none;
}

.side {
  position: absolute;
  top: 0px;
  left: 0px;
  background: #1847698c;
  padding: 20px;
  line-height: 40px;
  height: 300px;
}

#infoBox {
  position: fixed;
  width: 150px;
  height: 80px;
  background-color: rgba(0, 0, 0, 0.226);
  border: 1px solid rgb(90, 90, 90);
}

#title {
  font-weight: 800;
}

.btnBox {
  position: fixed;
  top: 0px;
}

.listBox {
  position: fixed;
  top: 30px;
}

#result {
  width: 200px;
  background-color: #000e359c;
  border: none;
  border-bottom: 1px solid rgb(0, 225, 255);
}

#video {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  background-color: #fff;
  border: 1px solid rgb(252, 252, 252);
  z-index: 999;
}

.result-header {
  background-color: #00284e;
  display: flex;
  justify-content: space-between;
  padding: 4px 6px;
}

.result-header-title,
.result-header-close {
  color: #fff;
  cursor: pointer;
}

.result-content {
  padding: 6px 8px;
  margin-bottom: 20px;
}

.result-content-item {
  display: flex;
  justify-content: space-between;
  background: rgba(0, 0, 0, 0.397);
  padding: 10px;
  font-size: 14px;
  margin-bottom: 8px;
  color: #fff;
}

.result-jiantou {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: -11px;
  width: 0;
  height: 0;
  border-top: 10px solid transparent;
  border-bottom: 10px solid transparent;
  border-right: 10px solid blue;
}
</style>
