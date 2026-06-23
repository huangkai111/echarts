<template>
  <div class="contain">
    <el-card class="box-card">
      <div id="touristGrowth" style="width: 100%; height: 400px;"></div>
    </el-card>
    <el-card class="box-card">
      <div id="ageDistribution" style="width: 100%; height: 400px;"></div>
    </el-card>
    <el-card class="box-card">
      <div id="sourceDistribution" style="width: 100%; height: 300px;"></div>
    </el-card>
    <el-card class="box-card">
      <div id="visitorType" style="width: 100%; height: 300px;"></div>
    </el-card>
  </div>
</template>
<script setup>
import * as echarts from 'echarts';
import { onMounted } from 'vue';
onMounted(() => {
  const touristChart = echarts.init(document.getElementById('touristGrowth'));
  touristChart.setOption({
    title: { text: '游客数量增长分析 (2019-2023)', left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['游客数量', '同比增长率'], right: 10 },
    grid: { top: '15%', bottom: '15%' },
    xAxis: {
      type: 'category',
      data: ['2019', '2020', '2021', '2022', '2023'],
      name: '年份',
      axisLine: { lineStyle: { color: '#4caf50' } }
    },
    yAxis: [
      {
        type: 'value',
        name: '游客量(万人)',
        min: 0,
        axisLine: { lineStyle: { color: '#4caf50' } }
      },
      {
        type: 'value',
        name: '增长率(%)',
        min: -50,
        max: 100,
        axisLine: { lineStyle: { color: '#ff9800' } }
      }
    ],
    series: [
      {
        name: '游客数量',
        type: 'bar',
        data: [142, 86.5, 156.3, 210.5, 285.2],
        itemStyle: { color: '#4caf50' }
      },
      {
        name: '同比增长率',
        type: 'line',
        yAxisIndex: 1,
        data: [0, -39.4, 80.7, 34.7, 35.5], 
        itemStyle: { color: '#ff9800' }
      }
    ]
  });
  const ageChart = echarts.init(document.getElementById('ageDistribution'));
  ageChart.setOption({
    title: { text: '游客年龄分布 (2023年)', left: 'center' },
    tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
    legend: { orient: 'vertical', right: 10, top: 'center' },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['40%', '50%'],
      data: [
        { value: 28, name: '18-25岁' },
        { value: 35, name: '26-35岁' },
        { value: 22, name: '36-45岁' },
        { value: 12, name: '46-60岁' },
        { value: 3, name: '60岁以上' }
      ],
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: { formatter: '{b}: {d}%' }
    }]
  });
  const sourceChart = echarts.init(document.getElementById('sourceDistribution'));
  sourceChart.setOption({
    title: { text: '游客来源地分布 (2023年)', left: 'center' },
    tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
    series: [{
      type: 'pie',
      radius: '55%',
      center: ['50%', '50%'],
      roseType: 'radius',
      data: [
        { value: 35, name: '江西省内' },
        { value: 25, name: '湖南' },
        { value: 18, name: '广东' },
        { value: 12, name: '浙江' },
        { value: 6, name: '上海' },
        { value: 4, name: '其他地区' }
      ],
      itemStyle: {
        borderRadius: 8,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: { formatter: '{b}: {d}%' }
    }]
  });
  const typeChart = echarts.init(document.getElementById('visitorType'));
  typeChart.setOption({
    title: { text: '游客类型分析 (2023年)', left: 'center' },
    tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
    series: [{
      type: 'pie',
      radius: ['30%', '60%'],
      center: ['50%', '50%'],
      data: [
        { value: 45, name: '自由行' },
        { value: 30, name: '旅行社组团' },
        { value: 15, name: '企业团建' },
        { value: 10, name: '学生团体' }
      ],
      label: { formatter: '{b}: {d}%' }
    }]
  });
  const charts = [touristChart, ageChart, sourceChart, typeChart];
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