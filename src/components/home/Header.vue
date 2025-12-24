<script setup lang="ts">
import {useDark, useToggle} from "@vueuse/core";
import zjuIcon from "@/assets/static/icons/zju.png"
import {Moon, Sunny} from "@element-plus/icons-vue";

const isDark = useDark({
  storageKey: "memorization",
  valueLight: "light",
  valueDark: "dark",
  initialValue: "dark",
});
const toggleTheme = useToggle(isDark);
</script>

<template>
  <div class="header-container">
    <div class="title-container">
      <img :src="zjuIcon" alt="zjuLogo" class="title-container"/>
      <div>学习记忆系统</div>
    </div>
    <div class="theme-container">
      <el-switch class="theme-switch" inline-prompt v-model="isDark" @change="toggleTheme"
                 :active-action-icon="Moon"
                 :inactive-action-icon="Sunny" size="large"/>
    </div>
  </div>
</template>

<style scoped lang="less">
.theme-switch {
  --el-switch-on-color: #409eff;
  --el-switch-off-color: #e5e7eb;
  --el-switch-on-border-color: #409eff;
  --el-switch-off-border-color: #e5e7eb;
  --el-switch-node-color: #ffffff;
}

html.dark .theme-switch {
  --el-switch-on-color: #989595;
  --el-switch-off-color: #374151;
  --el-switch-on-border-color: #a69f9f;
  --el-switch-off-border-color: #374151;
  --el-switch-node-color: #1f2937;
}

.header-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;

  .title-container {
    width: 200px;
    height: 100%;
    display: flex;
    justify-content: space-between;

    img {
      width: 90px;
      height: 75px;
    }

    div{
      margin-top: 30px;
    }
  }

  .theme-container {
    height: 100%;
  }
}
</style>