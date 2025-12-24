<script setup lang="ts">
const footerSettingRef = ref<string>("此系统由水星gg住地球(zengxiangruiit@yeah.net)提供技术支持")
</script>

<template>
  <div class="footer-container">{{ footerSettingRef}}</div>
</template>

<style scoped lang="less">
.footer-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 20px;
}
</style>