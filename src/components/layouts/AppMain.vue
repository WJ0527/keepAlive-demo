<template>
  <div
    class="dap-page-main"
  >
    <router-view v-slot="{ Component }">
      <keep-alive v-if="keepAlive">
        <component :is="Component" :key="key" />
      </keep-alive>
      <component v-else :is="Component" :key="key" />
    </router-view>
  </div>
</template>

<script>
export default {
  name: 'AppMain',
  computed: {
    key() {
      return this.$route.path
    },
    keepAlive() {
      return this.$route.meta.keepAlive !== false
    }
  }
}
</script>
