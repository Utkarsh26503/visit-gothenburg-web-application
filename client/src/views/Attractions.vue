<template>
    <div>
      <b-container fluid>
        <h1 class="display-5 fw-bold">Attractions page</h1>
        <p class="fs-4">Welcome to your DIT342 Frontend Vue.js App</p>
        <b-button class="btn_message" variant="primary" v-on:click="getAttractions()" >Get Attractions</b-button>
        <p class="col-xl-9">Attractions:<br/>
        {{ attractions }} </p>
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
  }
}
</script>

  <style>
  .btn_message {
    margin-bottom: 1em;
  }
  </style>
