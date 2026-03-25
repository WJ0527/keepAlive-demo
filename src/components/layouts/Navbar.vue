<template>
  <nav style="padding: 12px; background: #f5f5f5; border-bottom: 1px solid #ddd; display: flex; gap: 16px;">
    <router-link to="/page1">Page1</router-link>
    <router-link to="/page2">Page2</router-link>
    <router-link to="/page2/page3">Page3</router-link>
    <span style="color: #999; margin-left: auto;">当前路由: {{ $route.path }}</span>
  </nav>
</template>

<script>
export default {
  name: 'Navbar'
}
</script>
