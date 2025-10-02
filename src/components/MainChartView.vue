<script setup lang="ts">
// We'll add logic here in the next step
</script>

<template>
  <div class="chart-view-container">
    <div class="header">
      <h2>RELIANCE</h2>
      <p>Reliance Industries Ltd.</p>
    </div>
    <div class="chart-placeholder">
      <p>Chart will be rendered here.</p>
    </div>
  </div>
</template>

<style scoped>
.chart-view-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background-color: #1e1e1e;
  color: #fff;
  padding: 24px;
}

.header h2 {
  margin: 0;
  font-size: 24px;
}

.header p {
  margin: 4px 0 0 0;
  color: #a0a0a0;
  font-size: 14px;
}

.chart-placeholder {
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 24px;
  background-color: #2a2a2a;
  border-radius: 8px;
  border: 1px dashed #444;
}
</style>
