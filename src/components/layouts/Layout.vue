<template>
  <div>
    <Navbar />
    <AppMain />
  </div>
</template>

<script>
import Navbar from './Navbar.vue'
import AppMain from './AppMain.vue'

export default {
  name: 'Layout',
  components: { Navbar, AppMain }
}
</script>
