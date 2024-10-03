<template>
  <div>
    <b-container fluid>
      <h1 class="display-5 fw-bold">Attractions page</h1>
      <p class="fs-4">Welcome to your DIT342 Frontend Vue.js App</p>
      <b-button class="btn_message" variant="primary" v-on:click="getAttractions()">Get Attractions</b-button>

      <div class="col-xl-9">
        <p>Attractions:<br/></p>
        <div v-for="attraction in attractions" :key="attraction._id" class="attraction-item">
          <h3>{{ attraction.attractionName }}</h3>
          <p>{{ attraction.description }}</p>

          <!-- Button to Open the Review Modal -->
          <b-button variant="success" @click="showReviewModal(attraction)">Write a Review</b-button>
        </div>
      </div>

      <!-- Review Modal Component -->
      <ReviewModal v-if="isModalVisible"
                   :isVisible="isModalVisible"
                   :attractionName="selectedAttraction"
                   :attractionId="selectedAttractionId"
                   @close-modal="closeReviewModal"
                   @submit-review="submitReview"
                   @link-review-attraction="addReviewToAttraction"> <!-- Handle dynamic review linking -->
      </ReviewModal>
    </b-container>
  </div>
</template>

<script>
// Import the ReviewModal component
import ReviewModal from '@/components/ReviewModal.vue'
import { Api } from '@/Api'

export default {
  name: 'attractions',
  components: {
    ReviewModal
  },
  data() {
    return {
      attractions: [], // List of attractions
      isModalVisible: false, // Control the visibility of the review modal
      selectedAttraction: '', // Hold the selected attraction name for the review modal
      selectedAttractionId: '', // Hold the selected attraction ID
      userId: '' // Store the logged-in user's ID
    }
  },
  mounted() {
    // this.getUserId() // Fetch the logged-in user's ID when the component is mounted
  },
  methods: {
    getAttractions() {
      Api.get('/attractions')
        .then(response => {
          this.attractions = response.data // Assuming the response has a data field
        })
        .catch(err => {
          console.error(err)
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
  }
}
</script>

<style scoped>
.btn_message {
  margin-bottom: 1em;
}

.attraction-item {
  margin-bottom: 10px;
}
</style>
