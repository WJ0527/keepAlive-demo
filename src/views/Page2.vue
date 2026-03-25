<template>
  <div class="page page2">
    <h1>Page2</h1>
    <p>这是 Page2 页面</p>
    <p>计数器: {{ count }}</p>
    <button @click="count++">+1</button>
  </div>
</template>

<script>
export default {
  name: 'Page2',
  data() {
    return {
      count: 0
    }
  },
  created() {
    console.log(`${this.$.uid} page2 created: ${new Date()}`)
  },
  unmounted() {
    console.log(`${this.$.uid} page2 unmounted: ${new Date()}`)
  },
}
</script>

<style scoped>
.page2 {
  padding: 20px;
  background: #e3f2fd;
  margin: 20px;
  border-radius: 8px;
}
</style>
