<template>
  <div class="common-layout">
    <el-container>
      <el-header>
        <el-icon>
          <MagicStick />
        </el-icon>
        武功山旅游数据可视化系统
      </el-header>
      <el-container>
        <el-aside width="200px">
          <el-menu class="el-menu-vertical-demo" :default-openeds="openeds" :default-active="activeIndex">
            <el-sub-menu index="1">
              <template #title>
                <el-icon>
                  <User />
                </el-icon>
                <span>游客分析</span>
              </template>
              <router-link to="/tourist">
                <el-menu-item index="1-1">
                  游客数据分析
                </el-menu-item>
              </router-link>
            </el-sub-menu>
            <el-sub-menu index="2">
              <template #title>
                <el-icon>
                  <Tickets />
                </el-icon>
                <span>票务分析</span>
              </template>
              <router-link to="/ticket">
                <el-menu-item index="2-1">
                  票务销售分析
                </el-menu-item>
              </router-link>
              <router-link to="/order"> 
                <el-menu-item index="2-2">
                  订单分析
                </el-menu-item>
              </router-link>
            </el-sub-menu>
          </el-menu>
        </el-aside>
        <el-main>
          <router-view></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<script setup>
import { User, Tickets, MagicStick } from '@element-plus/icons-vue'
import { ref } from 'vue'
const openeds = ref(['1', '2']);
const activeIndex = ref('1-1')
</script>
<style scoped>
.el-container {
  margin: 0;
  height: 100vh;
  .el-header {
    background: linear-gradient(90deg, #1b5e20, #388e3c);
    color: white;
    line-height: 60px;
    font-size: 22px;
    font-weight: bold;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  }
  .el-aside {
    background-color: #f5f7fa;
    box-shadow: 2px 0 6px rgba(0, 0, 0, 0.1);
    .el-menu {
      height: 100%;
      border-right: none;
    }
  }
  .el-main {
    background-color: #f0f2f5;
    padding: 20px;
  }
}
</style>