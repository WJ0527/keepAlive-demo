<template>
  <div class="page page3">
    <h1>Page3</h1>
    <p>这是 Page3 页面</p>
    <p>计数器: {{ count }}</p>
    <button @click="count++">+1</button>
  </div>
</template>

<script>
export default {
  name: 'Page3',
  data() {
    return {
      count: 0
    }
  },
  created() {
    console.log(`${this.$.uid} page3 created: ${new Date()}`)
  },
  unmounted() {
    console.log(`${this.$.uid} page3 unmounted: ${new Date()}`)
  },
}
</script>

<style scoped>
.page3 {
  padding: 20px;
  background: green;
  margin: 20px;
  border-radius: 8px;
}
</style>
