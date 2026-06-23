<template>
  <div class="contain">
    <el-card class="box-card">
      <div id="annualTickets" style="width: 100%; height: 300px;"></div>
      <el-card class="data-card">
        <div class="text">实际年度票务收入：1.28亿元</div>
        <div class="text">目标年度收入：1.5亿元</div>
      </el-card>
    </el-card>
    <el-card class="box-card">
      <div id="monthlyTickets" style="width: 100%; height: 400px;"></div>
    </el-card>
    <el-card class="box-card">
      <div id="ticketType" style="width: 100%; height: 300px;"></div>
    </el-card>
    <el-card class="box-card">
      <div id="regionAnalysis" style="width: 100%; height: 300px;"></div>
    </el-card>
  </div>
</template>
<script setup>
import * as echarts from 'echarts';
import { onMounted } from 'vue';
onMounted(() => {
  const annualChart = echarts.init(document.getElementById('annualTickets'));
  annualChart.setOption({
    title: { text: '年度票务收入达成率', left: 'center' },
    tooltip: { formatter: '{b} : {c}%' },
    series: [{
      name: '达成率',
      type: 'gauge',
      radius: '90%',
      detail: { formatter: '{value}%', fontSize: 20 },
      data: [{ value: 85.3, name: '完成率' }],
      axisLine: { lineStyle: { width: 20, color: [[0.3, '#ff6e76'], [0.7, '#fddd60'], [1, '#4caf50']] } }
    }]
  });
  const monthlyChart = echarts.init(document.getElementById('monthlyTickets'));
  monthlyChart.setOption({
    title: { text: '月度票务销售分析 (2023年)', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['成人票', '学生票', '优惠票'], right: 10 },
    grid: { top: '15%', bottom: '15%' },
    xAxis: {
      type: 'category',
      data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      axisLine: { lineStyle: { color: '#4caf50' } }
    },
    yAxis: {
      type: 'value',
      name: '票数(万张)',
      axisLine: { lineStyle: { color: '#4caf50' } }
    },
    series: [
      {
        name: '成人票',
        type: 'bar',
        stack: 'total',
        data: [4.2, 5.8, 8.1, 12.5, 15.6, 14.3, 18.9, 22.4, 19.8, 23.1, 15.6, 9.2],
        itemStyle: { color: '#4caf50' }
      },
      {
        name: '学生票',
        type: 'bar',
        stack: 'total',
        data: [1.2, 1.8, 2.5, 3.8, 4.5, 3.9, 5.1, 6.8, 5.9, 6.2, 4.1, 2.3],
        itemStyle: { color: '#2196f3' }
      },
      {
        name: '优惠票',
        type: 'bar',
        stack: 'total',
        data: [0.8, 1.2, 1.6, 2.5, 3.1, 2.8, 3.5, 4.2, 3.8, 4.1, 2.8, 1.5],
        itemStyle: { color: '#ff9800' }
      }
    ]
  });
  const typeChart = echarts.init(document.getElementById('ticketType'));
  typeChart.setOption({
    title: { text: '票种销售分布 (2023年)', left: 'center' },
    tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
    series: [{
      type: 'pie',
      radius: '55%',
      center: ['50%', '50%'],
      data: [
        { value: 65, name: '单日票' },
        { value: 20, name: '两日票' },
        { value: 10, name: '索道套票' },
        { value: 5, name: '年卡' }
      ],
      itemStyle: {
        borderRadius: 8,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: { formatter: '{b}: {d}%' }
    }]
  });
  const regionChart = echarts.init(document.getElementById('regionAnalysis'));
  regionChart.setOption({
    title: { text: '区域销售分析 (2023年)', left: 'center' },
    radar: {
      indicator: [
        { name: '金顶景区', max: 100 },
        { name: '羊狮幕景区', max: 100 },
        { name: '武功峡景区', max: 100 },
        { name: '发云界景区', max: 100 },
        { name: '九龙山景区', max: 100 }
      ]
    },
    series: [{
      type: 'radar',
      data: [{
        value: [95, 70, 65, 60, 45],
        name: '票务销售',
        areaStyle: { color: 'rgba(76, 175, 80, 0.3)' }
      }]
    }]
  });
  const charts = [annualChart, monthlyChart, typeChart, regionChart];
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
.data-card {
  margin-top: 15px;
  background: #f5f7fa;
  
  .text {
    font-size: 16px;
    text-align: center;
    font-weight: bold;
    color: #1b5e20;
    padding: 8px 0;
  }
}
</style>