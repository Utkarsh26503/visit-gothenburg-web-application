<template>
  <div class="attractions-page">
    <b-container fluid>
      <h1 class="display-5 fw-bold">Attractions</h1>
      <p class="col-xl-9"> {{ attractions }} </p>
    </b-container>
  </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'attractions',
  data() {
    return {
      attractions: []
    }
  },
  methods: {
    getAttractions() {
      Api.get('/attractions')
        .then(response => {
          this.attractions = response
        }).catch(err => {
          console.error(err)
        })
    }
  },
  mounted() {
    this.getAttractions() // Automatically fetch attractions when the component is mounted
  }
}
</script>

<style>
  .attractions-page {
    background-color: #f6f1e3;
    min-height: 100vh; /* Ensure full page coverage */
  }

  body, html {
    margin: 0;
    padding: 0;
    height: 100%; /* Ensure the body and html take up full height */
  }
</style>
