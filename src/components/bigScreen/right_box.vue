<template>
  <transition appear name="custom-classes-transition"
    enter-active-class="animate__animated animate__faster  animate__fadeInRight "
    leave-active-class="animate__animated animate__faster animate__fadeOutRight ">
    <div v-if="true" class="right_box">
      <div class="content">
        <slot></slot>
      </div>
    </div>
  </transition>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.right_box {
  position: absolute;
  // width: 350px;
  @include Width(800);

  // height: calc(100% - 60px);
  // @include hHeightCalc(65);
  height: 100%;

  // background: rgba(18, 123, 131, 0.911);
  // top: 30px;
  @include Top(0);
  @include Right(0);

  z-index: 10;
  background: url('~@/assets/bigScreen/one/右侧面板-黑透@2x.png') no-repeat center/cover;
  @include Padding(110, 51, 40, 20);
  box-sizing: border-box;

  //pointer-events: none;
  .content {
    width: 100%;
    height: 100%;
    // border: 1px solid rgba(255, 255, 255, 0.527);
  }
}
</style>
