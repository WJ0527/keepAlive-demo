<template>
  <div class="main">
    <router-view v-slot="{ Component }">
      <keep-alive v-if="keepAlive">
        <component :is="Component" />
      </keep-alive>
      <component v-else :is="Component" />
    </router-view>
  </div>
</template>

<script>
export default {
  name: 'RouteView',
  data() {
    return {}
  },
  computed: {
    keepAlive() {
      return this.$route.meta.keepAlive !== false
    }
  }
}
</script>
