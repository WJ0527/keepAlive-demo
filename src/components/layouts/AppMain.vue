<template>
  <div
    class="dap-page-main"
  >
     <BetterRouterView
      v-slot="{ Component }"
      :cache-by="cacheBy"
      exact
    >
      <KeepAlive>
        <component :is="Component" :key="key" />
      </KeepAlive>
    </BetterRouterView>
  </div>
</template>

<script>
import { BetterRouterView } from 'vue-router-better-view'
export default {
  name: 'AppMain',
  components: {BetterRouterView},
  computed: {
    key() {
      return this.$route.path
    },
    keepAlive() {
      return this.$route.meta.keepAlive !== false
    }
  },
  methods: {
    cacheBy(route) {
      if (route.meta.keepAlive !== false) {
        return route.fullPath
      }
    }
  }
}
</script>
