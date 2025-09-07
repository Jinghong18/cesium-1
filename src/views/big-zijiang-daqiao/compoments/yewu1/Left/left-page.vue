<template>
  <div class="left-container">
    <lease-title :rightbox="false">
      综合统计概览
      <template v-slot:slot-bottom>Personnel accounted</template>
    </lease-title>
    <div class="row-content">
      <div class="traffic-data">
        <div class="row">
          <div class="traffic-item">
            <icon-box height="34" width="34">
              <img src="@/assets/bigScreen/home/icon_things@2x.png" />
            </icon-box>
            <div class="traffic-content">
              <div class="label">设备总数</div>
              <div class="value">
                385
                <div class="suffix">个</div>
              </div>
            </div>
          </div>
          <div class="traffic-item">
            <icon-box height="41" width="41">
              <img src="@/assets/bigScreen/home/icon_health@2x.png" />
            </icon-box>
            <div class="traffic-content">
              <div class="label">正常设备</div>
              <div class="value">
                261
                <div class="suffix">个</div>
              </div>
            </div>
          </div>

          <div class="traffic-item">
            <icon-box height="34" width="34">
              <img src="@/assets/bigScreen/home/icon_alarm@2x.png" />
            </icon-box>
            <div class="traffic-content">
              <div class="label">离线设备</div>
              <div class="value">
                68
                <div class="suffix">个</div>
              </div>
            </div>
          </div>
          <div class="traffic-item">
            <icon-box height="34" width="34">
              <img src="@/assets/bigScreen/home/icon_accident@2x.png" />
            </icon-box>
            <div class="traffic-content">
              <div class="label">预警设备</div>
              <div class="value">
                56
                <div class="suffix">个</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="row-content">
      <box height="220" width="360">
        <sub-title title-text="设备故障率"></sub-title>
        <v3-echarts :options="option7" :height="180" />
      </box>
      <box height="220" width="360">
        <sub-title title-text="变形监测"></sub-title>
        <v3-echarts :options="option8" :height="180" />
      </box>
    </div>
    <lease-title class="lease-title" :rightbox="false">
      关键指标对比
      <template v-slot:slot-bottom>Traffic analysis</template>
    </lease-title>
    <div class="row-content">
      <box height="230" width="730">
        <v3-echarts :options="option11()" :height="180" />
      </box>
    </div>
    <lease-title icon="nenghaoqushi" :rightbox="false">
      趋势与异常分析
      <template v-slot:slot-bottom>Consumption trend</template>
    </lease-title>
    <div class="row-content">
      <box height="230" width="360">
        <sub-title title-text="位移监测"></sub-title>
        <v3-echarts :options="option4" :height="180" />
      </box>
      <box height="230" width="360">
        <sub-title title-text="温度变化"></sub-title>
        <v3-echarts :options="option9()" :height="180" />
      </box>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue';
import LeaseTitle from '@/components/bigScreen/Lease_title/index-page.vue';
import V3Echarts from '@/components/bigScreen/V3Echarts/index-page.vue';
import {
  option6,
  option1,
  option,
  option3,
  option4,
  option7,
  option8,
  option9,
  option10,
  option11,
  option12,
  option13,
} from './chartOpt/index.js';

import IconBox from '@/components/bigScreen/IconBox/index-page.vue';

import Box from '@/components/bigScreen/Box/index-page.vue';
import SubTitle from '@/components/bigScreen/SubTitle/SubTitle.vue';

export default defineComponent({
  components: {
    LeaseTitle,
    V3Echarts,
    IconBox,
    Box,
    SubTitle,
  },
  setup() {
    const handleHeadBarClick = (item) => {
      item;
    };
    const handleClose = () => { };

    return {
      option6,
      option1,
      option,
      option3,
      option4,
      option7,
      option8,
      option9,
      option10,
      option11,
      option12,
      option13,
      handleHeadBarClick,
      handleClose,
    };
  },
});
</script>

<style lang="scss" scoped>
.left-container {
  .row-content {
    display: flex;

    .traffic-data {
      @include Padding(16, 0, 0, 0);
      width: 100%;

      .row {
        display: flex;

        .traffic-item {
          display: flex;
          @include MarginRight(29);
          flex: 1;

          &:last-child {
            margin-right: 0;
          }

          .traffic-content {
            display: flex;
            flex-direction: column;
            @include MarginLeft(11);

            .label {
              @include FontSize(14);
              color: #ffffff;
              @include MarginBottom(5);
            }

            .value {
              @include FontSize(26);
              color: #ffce7f;
              display: flex;
              font-family: Tencent, serif;

              .suffix {
                @include FontSize(16);
                justify-self: flex-end;
                align-self: flex-end;
                color: #93c0ec;
                @include MarginLeft(12.7);
                font-family: Oppo, serif;
              }
            }
          }
        }

        .traffic-item:first-child {
          @include MarginBottom(25);
        }
      }
    }

    .table-box {
      width: 100%;
      @include wHeight(145);
      display: flex;
      flex-direction: column;
      @include FontSize(14);
      box-sizing: border-box;
      @include Padding(0, 11, 0, 0);
      @include MarginBottom(30);
      @include MarginTop(17);

      .table-head {
        @include wHeight(28);
        display: flex;
        background: #0a3f78;
        @include LineHeight(28);
        //border-bottom: 1px solid rgba(0, 0, 0, 0.1);

        .head-item {
          //flex: 1;
          text-align: center;

          &:first-child {
            @include Width(115);
          }

          &:nth-child(2) {
            @include Width(91);
          }

          &:nth-child(3) {
            @include Width(61);
          }

          &:nth-child(4) {
            @include Width(31);
          }
        }
      }

      .table-body {
        flex: 1;
        overflow-y: hidden;
        //@include wHeight(252);
        @include FontSize(13);

        .row {
          display: flex;
          width: 100%;
          @include Padding(6.5, 0, 6.5, 0);
          box-sizing: border-box;

          .col {
            //flex: 1;
            text-align: center;
            @include FontSize(12);

            &:first-child {
              @include Width(115);
            }

            &:nth-child(2) {
              @include Width(91);
            }

            &:nth-child(3) {
              @include Width(61);
            }

            &:nth-child(4) {
              @include Width(31);
            }
          }

          &:nth-child(even) {
            // background: #ffffff20;
            // color: burlywood;
            background: #233247;
          }
        }

        .error {
          //background: rgba(255, 130, 82, 0.1);
        }
      }
    }
  }

  .introduce-box {
    @include Padding(10, 40, 10, 30);

    .text-box {
      @include Padding(10, 10, 10, 10);
      background: rgba(0, 0, 0, 0.123);
      text-indent: 2em;
      border-radius: 10px;
      display: flex;
      flex-direction: column;

      .row {
        //&:first-child
      }
    }
  }

  .table-box {
    width: 100%;
    @include hHeight(280);
    display: flex;
    flex-direction: column;
    @include FontSize(14);
    box-sizing: border-box;
    @include Padding(25, 40, 0, 40);

    .table-head {
      height: 2em;
      display: flex;
      background: #ffffff30;
      line-height: 2em;
      border-bottom: 1px solid rgba(0, 0, 0, 0.1);

      .head-item {
        flex: 1;
        text-align: center;
      }
    }

    .table-body {
      flex: 1;
      overflow-y: hidden;
      //@include wHeight(252);

      .row {
        display: flex;
        width: 100%;
        @include Padding(10, 0, 10, 0);
        box-sizing: border-box;

        .col {
          flex: 1;
          text-align: center;
        }

        &:nth-child(even) {
          background: #ffffff20;
          // color: burlywood;
        }
      }
    }
  }

  .lease-title {
    @include MarginTop(20);
  }
}

.dialog-img {
  @include Width(calc(620 / 5));
  object-fit: cover;
  display: inline-block;
}

.dialog-content {
  display: flex;
  @include Padding(0, 10, 0, 10);
  @include FontSize(14);
  justify-content: space-between;
  flex-wrap: wrap;
  flex-direction: column;
  box-sizing: border-box;

  div {
    //min-width: 60%;
    //max-width: 60%;
    @include wHeight(30);
    @include LineHeight(30);
    color: #ffffff;
    @include LetterSpacing(0.88);
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);

    &:nth-child(odd) {
      //@include MarginRight(30);
    }

    &:last-child {
      width: 100% !important;
      display: flex;

      div {
        width: 50%;
      }
    }
  }
}

.camera-info {
  width: 100%;
  height: 100%;

  video {
    width: 100%;
    @include hHeight(180);
    object-fit: fill;
  }
}

.dialog-bottom {
  @include Padding(5, 10, 10, 10);
  @include FontSize(14);
  display: flex;
  width: 100%;
  justify-content: space-around;
  color: #ffffff;
  @include LetterSpacing(0.88);
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);

  >div {
    // border: 1px #fff solid;
    @include Width(140);
    @include wHeight(35);
    @include LineHeight(35);
    @include BorderRadius(5);
    cursor: pointer;
    transition: 0.5s all;
    text-align: center;
    background: linear-gradient(221deg, #b1b1b1bf 0%, #102a30 45%, #b1b1b1bf 100%);
    opacity: 1;

    &:hover {
      opacity: 0.8;
    }
  }
}

.inspection-info {
  display: flex;
  @include Padding(0, 10, 0, 10);
  align-items: center;

  width: 100%;
  height: 100%;
  box-sizing: border-box;

  .avatar {
    @include Width(36 * 3.2);
    @include wHeight(48 * 3.5);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .info-box {
    @include FontSize(14);
    @include Padding(0, 0, 0, 15);
    box-sizing: border-box;

    .row {
      display: flex;
      @include LineHeight(30);

      .label {
        width: 6em;
      }

      .value {
        flex: 1;
      }
    }
  }
}
</style>
