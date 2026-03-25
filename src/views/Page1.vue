<template>
  <div class="page page1">
    <h1>Page1</h1>
    <p>这是 Page1 页面</p>
    <p>计数器: {{ count }}</p>
    <button @click="count++">+1</button>
  </div>
</template>

<script>
export default {
  name: 'Page1',
  data() {
    return {
      count: 0
    }
  },
  created() {
    console.log(`${this.$.uid} page1 created: ${new Date()}`)
  },
  unmounted() {
    console.log(`${this.$.uid} page1 unmounted: ${new Date()}`)
  },
}
</script>

<style scoped>
.page1 {
  padding: 20px;
  background: #e8f5e9;
  margin: 20px;
  border-radius: 8px;
}
</style>
