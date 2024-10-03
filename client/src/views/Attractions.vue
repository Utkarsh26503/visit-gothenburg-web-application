<template>
  <div class="attractions-page">
    <b-container fluid>
      <h1 class="attractions-title">Attractions</h1>
      <div class="attractions-list">
        <p v-if="attractions.length === 0">No attractions available.</p>
        <ul>
          <li v-for="attraction in attractions" :key="attraction._id">
            {{ attraction.attractionName }} - ☆ {{ attraction.avgRating }}
          </li>
        </ul>
      </div>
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
          // Assuming the response data is in response.data
          this.attractions = response.data // Store the data array
        })
        .catch(err => {
          console.error(err)
        })
    }
  },
  mounted() {
    this.getAttractions() // Fetch attractions when the component is mounted
  }
}
</script>

<style>
  .attractions-page {
    background-color: #f6f1e3;
    min-height: 100vh; /* Ensure full page coverage */
  }

  .attractions-list {
    margin-top: 20px;
  }

  .attractions-title {
    padding-top: 10px;
    font-size: 3em; /* Increase font size */
    color: #006aa7;
    text-align: center; /* Center the title */
    margin-bottom: 20px; /* Space below the title */
  }

  ul {
    list-style-type: none; /* Remove bullet points */
    padding: 0; /* Remove padding */
  }

  li {
    margin: 10px 0; /* Space between items */
    font-size: 1.2em; /* Increase font size for better visibility */
  }
</style>
