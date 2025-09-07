<template>
  <div id="overall">
    <Left_box class="leftshow">
      <LeftView />
    </Left_box>
    <Right_box class="rightshow">
      <RightView />
    </Right_box>
  </div>
</template>

<script setup>
import LeftView from './Left/left-page.vue';
import RightView from './Right/right-page.vue';
import Left_box from '@/components/bigScreen/left_box.vue';
import Right_box from '@/components/bigScreen/right_box.vue';
</script>
<style lang="scss" scoped>
@keyframes fidein {
  0% {
    background: #000000;
    position: absolute;
  }

  50% {
    background: #00000070;
  }

  100% {
    background: #00000000;
    position: static;
  }
}

#overall {
  width: 100%;
  height: 100%;
  //   background: #000000;
  //   transition: all 2s;
  // animation: fidein 4s ease-in-out forwards;
}


// lxl 出场动画
.leftshow {
  animation: leftshow 2s;
}

.rightshow {
  animation: rightshow 2s;

}

@keyframes leftshow {
  from {
    left: -300px;
  }

  to {
    left: 0px;
  }
}

@keyframes rightshow {
  from {
    right: -300px;
  }

  to {
    right: 0px;
  }
}

:deep(.right_box) {
  @include Width(600);
}
</style>
