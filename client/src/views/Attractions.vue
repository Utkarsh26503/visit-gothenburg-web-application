<template>
  <div class="attractions-page">
    <b-container fluid>
      <h1 class="attractions-title">Attractions</h1>
      <div class="attractions-list">
        <p v-if="attractions.length === 0">No attractions available.</p>
        <div class="attraction-boxes">
          <router-link
            v-for="attraction in attractions"
            :key="attraction._id"
            :to="{ name: 'attraction-details', params: { id: attraction._id } }"
            class="attraction-box">
            <div class="attraction-content">
              <h2 class="attraction-name">{{ attraction.attractionName }}</h2>
              <p class="attraction-rating">☆ {{ attraction.avgRating }}</p>
            </div>
          </router-link>
        </div>
      </div>
    </b-container>
  </div>
</template>

<script>
// Import the ReviewModal component

import { Api } from '@/Api'

export default {
  name: 'attractions',
  data() {
    return {
      attractions: [] // List of attractions
    }
  },
  methods: {
    getAttractions() {
      Api.get('/attractions')
        .then(response => {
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
    min-height: 100vh; /* full page coverage */
  }

  .attractions-title {
    padding-top: 10px;
    font-size: 3em;
    color: #006aa7;
    text-align: center; /* center the title */
    margin-bottom: 20px; /* space below the title */
  }

  .attractions-list {
    display: flex; /* flexbox for layout */
    flex-direction: column; /* align items in column */
    align-items: center; /* center items horizontal */
  }

  .attraction-boxes {
    display: grid; /* css grid for layout */
    grid-template-columns: repeat(3, 1fr); /* 3 columns */
    gap: 20px; /* equal spacing between boxes */
    width: 100%; /* full width of the container */
    max-width: 1200px; /* max width for the grid */
    margin: 0 auto; /* center the grid in the container */
    margin-bottom: 20px; /* space below the grid */
  }

  .attraction-box {
    background-color: #006aa7; /* blue background, same as palette */
    color: white; /* text colr */
    padding: 20px; /* padding inside box */
    text-align: center; /* center text */
    width: 100%; /* full width of box */
    height: 275px; /* fixed height for boxes */
    display: flex; /* flexbox to center content */
    flex-direction: column; /* stack content vertically */
    justify-content: center; /* center vertically */
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2); /* add shadow bcuz slay */
    transition: transform 0.2s; /* transition for hover effect */
  }

  .attraction-box:hover {
    transform: scale(1.05); /* hover effect yass */
  }

  .attraction-content {
    flex-grow: 1; /* just allows the content to grow */
  }

  .attraction-name {
    font-size: 2.1em;
    margin: 0; /* remove default margin */
  }

  .attraction-rating {
    font-size: 1.5em;
    margin: 0; /* remove default margin */
  }
</style>
