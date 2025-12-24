<script setup lang="ts">
import Header from "@/components/home/Header.vue";
import LeftNav from "@/components/home/LeftNav.vue";
import Footer from "@/components/home/Footer.vue";
</script>

<template>
  <div class="home-view-container ">
    <div class="header-container">
      <Header/>
    </div>
    <div class="content-container">
      <div class="leftNav-container">
        <LeftNav/>
      </div>
      <div class="context-container">
        <div class="router-container">
          <RouterView/>
        </div>
        <div class="footer-container">
          <Footer/>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.home-view-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: start;

  .header-container {
    height: 10%;
    width: 100%;
  }

  .content-container {
    width: 100%;
    height: 90%;
    display: flex;
    flex-direction: row;
    justify-content: start;

    .leftNav-container {
      width: 200px;
      height: 100%;
    }

    .context-container {
      width: calc(100% - 200px);
      height: 100%;

      .router-container {
        width: 100%;
        height: calc(100% - 70px);
      }

      .footer-container {
        width: 100%;
        height: 70px;
      }
    }
  }
}
</style>