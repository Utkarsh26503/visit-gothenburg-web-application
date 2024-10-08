<template>
  <div class="attractions-page">
    <b-container fluid>
      <div class="header-container">
        <button id="del-all-button" @click="deleteAllAttractions"> Delete All Attractions </button>
        <h1 class="attractions-title">Attractions</h1>
      </div>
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
      attractions: [], // List of attractions
      isModalVisible: false, // Control the visibility of the review modal
      selectedAttraction: '', // Hold the selected attraction name for the review modal
      selectedAttractionId: '', // Hold the selected attraction ID
      userId: '' // Store the logged-in user's ID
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
    },

    // Delete all attractions
    deleteAllAttractions() {
      Api.delete('/attractions')
        .then(() => {
          this.attractions = [] // Clear the local list of attractions
          console.log('All attractions have been deleted')
        })
        .catch(err => {
          console.error('Error deleting attractions:', err)
        })
    },

    showReviewModal(attraction) {
      this.selectedAttraction = attraction.attractionName // Set the selected attraction name
      this.selectedAttractionId = attraction._id // Set the selected attraction ID
      this.isModalVisible = true // Show the review modal
    },
    closeReviewModal() {
      this.isModalVisible = false // Close the review modal
      this.selectedAttraction = '' // Reset the selected attraction
      this.selectedAttractionId = '' // Reset the selected attraction ID
    },
    submitReview(reviewData) {
      console.log('Review Submitted:', reviewData)
    },
    addReviewToAttraction(reviewData) {
      // Find the selected attraction in the local attractions list
      const attraction = this.attractions.find(attr => attr._id === this.selectedAttractionId)

      if (attraction) {
        // Add the new review to the attraction's reviews array
        if (!attraction.reviews) {
          attraction.reviews = []
        }
        attraction.reviews.push(reviewData)

        // Optionally, update the average rating locally (if avgRating is used)
        const totalStars = attraction.reviews.reduce((sum, review) => sum + review.stars, 0)
        attraction.avgRating = totalStars / attraction.reviews.length

        console.log('Attraction updated with new review:', attraction)
      } else {
        console.error('Attraction not found in the local state.')
      }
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

  .header-container {
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    padding: 10px;
  }

  .attractions-title {
    font-size: 3em;
    color: #006aa7;
    text-align: center; /* center the title */
  }

  #del-all-button {
    position: absolute;
    left: 0;
    background-color: #b12f2f;
    color: #f6f1e3; /* text color */
    border: none;
    padding: 10px;
    margin-left: 20px;
    border-radius: 10px;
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
