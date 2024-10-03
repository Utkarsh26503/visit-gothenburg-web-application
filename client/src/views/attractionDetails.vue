<template>
    <div class="attraction-details-page">
      <b-container fluid>
        <h1 class="attraction-title">{{ attraction.attractionName }}</h1>
        <p><strong>Location:</strong> {{ attraction.location }}</p>
        <p><strong>Description:</strong> {{ attraction.description }}</p>
        <p><strong>Average Rating:</strong> ☆ {{ attraction.avgRating }}</p>
      </b-container>
    </div>
  </template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'AttractionDetails',
  data() {
    return {
      attraction: {} // initialize as an empty object
    }
  },
  methods: {
    getAttractionDetails() {
      const attractionId = this.$route.params.id // get the ID from route
      Api.get(`/attractions/${attractionId}`)
        .then(response => {
          this.attraction = response.data // store the fetched attraction details
        })
        .catch(err => {
          console.error(err)
        })
    }
  },
  mounted() {
    this.getAttractionDetails() // fetch attraction details when the component is mounted
  }
}
</script>

<style>
    /* empty for now lol */
</style>
