<template>
  <div class="contain">
    <el-card class="box-card">
      <div id="dailyOrders" style="width: 100%; height: 400px;"></div>
    </el-card>
    <el-card class="box-card">
      <div id="orderStatus" style="width: 100%; height: 400px;"></div>
    </el-card>
    <el-card class="box-card">
      <div id="channelDistribution" style="width: 100%; height: 300px;"></div>
    </el-card>
    <el-card class="box-card">
      <div id="paymentMethods" style="width: 100%; height: 300px;"></div>
    </el-card>
  </div>
</template>
<script setup>
import * as echarts from 'echarts';
import { onMounted } from 'vue';
onMounted(() => {
  const dailyChart = echarts.init(document.getElementById('dailyOrders'));
  dailyChart.setOption({
    title: { text: '黄金周单日订单量 (2023年国庆)', left: 'center' },
    tooltip: { trigger: 'axis' },
    grid: { top: '15%', bottom: '15%' },
    xAxis: {
      type: 'category',
      data: ['10/1', '10/2', '10/3', '10/4', '10/5', '10/6', '10/7'],
      name: '日期',
      axisLine: { lineStyle: { color: '#4caf50' } }
    },
    yAxis: {
      type: 'value',
      name: '订单量(千单)',
      axisLine: { lineStyle: { color: '#4caf50' } }
    },
    series: [{
      name: '订单量',
      type: 'line',
      smooth: true,
      data: [15.2, 18.6, 22.4, 24.8, 21.3, 17.5, 12.8],
      areaStyle: { color: 'rgba(76, 175, 80, 0.3)' },
      lineStyle: { width: 4, color: '#4caf50' },
      symbolSize: 8
    }]
  });
  const statusChart = echarts.init(document.getElementById('orderStatus'));
  statusChart.setOption({
    title: { text: '订单状态分布 (2023年)', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['已完成', '已退款', '待使用'], right: 10 },
    grid: { top: '15%', bottom: '15%' },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      axisLine: { lineStyle: { color: '#4caf50' } }
    },
    yAxis: {
      type: 'value',
      name: '订单量(万单)',
      axisLine: { lineStyle: { color: '#4caf50' } }
    },
    series: [
      {
        name: '已完成',
        type: 'bar',
        stack: 'total',
        data: [5.8, 7.2, 10.5, 16.3, 20.8, 18.7, 24.6, 29.1, 26.3, 28.7, 19.2, 11.5],
        itemStyle: { color: '#4caf50' }
      },
      {
        name: '已退款',
        type: 'bar',
        stack: 'total',
        data: [0.3, 0.4, 0.6, 0.8, 1.2, 1.0, 1.3, 1.5, 1.2, 1.4, 0.9, 0.5],
        itemStyle: { color: '#f44336' }
      },
      {
        name: '待使用',
        type: 'bar',
        stack: 'total',
        data: [0.8, 1.1, 1.5, 2.2, 2.8, 2.5, 3.2, 3.8, 3.3, 3.6, 2.5, 1.3],
        itemStyle: { color: '#ff9800' }
      }
    ]
  });
  const channelChart = echarts.init(document.getElementById('channelDistribution'));
  channelChart.setOption({
    title: { text: '销售渠道分布 (2023年)', left: 'center' },
    tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
    series: [{
      type: 'pie',
      radius: '55%',
      center: ['50%', '50%'],
      roseType: 'radius',
      data: [
        { value: 45, name: '官方小程序' },
        { value: 25, name: 'OTA平台' },
        { value: 15, name: '旅行社' },
        { value: 10, name: '现场购票' },
        { value: 5, name: '其他渠道' }
      ],
      itemStyle: {
        borderRadius: 8,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: { formatter: '{b}: {d}%' }
    }]
  });
  const paymentChart = echarts.init(document.getElementById('paymentMethods'));
  paymentChart.setOption({
    title: { text: '支付方式分布 (2023年)', left: 'center' },
    tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
    series: [{
      type: 'pie',
      radius: ['30%', '60%'],
      center: ['50%', '50%'],
      data: [
        { value: 52, name: '微信支付' },
        { value: 30, name: '支付宝' },
        { value: 12, name: '银联云闪付' },
        { value: 6, name: '现金' }
      ],
      label: { formatter: '{b}: {d}%' }
    }]
  });
  const charts = [dailyChart, statusChart, channelChart, paymentChart];
  window.addEventListener('resize', () => charts.forEach(chart => chart.resize()));
});
</script>
<style scoped>
.contain {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
.box-card {
  flex: 1;
  min-width: 500px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s;
}
.box-card:hover {
  transform: translateY(-5px);
}
</style>