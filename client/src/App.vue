<template>
  <div id="app">
    <GlobalHeader id="header"/>
    <!-- Render the content of the current page view -->
    <router-view id="routerView"/>
  </div>
</template>

<script>
import GlobalHeader from './views/fixedHeader.vue'

export default {
  data() {
    return {

    }
  },
  components: {
    GlobalHeader
  },
  mounted() {}
}
</script>
<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-y: hidden;
}

</style>
