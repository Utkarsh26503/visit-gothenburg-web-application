<template>
  <div id="app">
    <GlobalHeader id="header"/>
    <div v-if="isBackendError" class="error-message">
      Backend is currently unreachable. Please try again later.
    </div>
    <!-- Render the content of the current page view -->
    <router-view id="routerView"/>
  </div>
</template>

<script>
import { isBackendError } from './Api'
import GlobalHeader from './views/fixedHeader.vue'

export default {
  data() {
    return {
      isBackendError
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

.error-message {
  color: red;
  background-color: #ffe6e6;
  padding: 10px;
  border: 1px solid red;
  margin-bottom: 10px;
}
</style>
