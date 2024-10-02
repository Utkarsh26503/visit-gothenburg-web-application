<template>
  <div>
    <b-container fluid>
      <h1 class="display-5 fw-bold">Attractions page</h1>
      <p class="fs-4">Welcome to your DIT342 Frontend Vue.js App</p>
      <b-button class="btn_message" variant="primary" v-on:click="getAttractions()">Get Attractions</b-button>

      <div class="col-xl-9">
        <p>Attractions:<br/></p>
        <div v-for="attraction in attractions" :key="attraction._id" class="attraction-item">
          {{ attraction.attractionName }}
          <!-- Button to Open the Review Modal -->
          <b-button variant="success" @click="showReviewModal(attraction.attractionName)">Write a Review</b-button>
        </div>
      </div>

      <!-- Review Modal Component -->
      <ReviewModal v-if="isModalVisible"
                   :isVisible="isModalVisible"
                   :attractionName="selectedAttraction"
                   @close-modal="closeReviewModal"
                   @submit-review="submitReview">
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
      selectedAttraction: '' // Hold the selected attraction name for the review modal
    }
  },
  methods: {
    getAttractions() {
      Api.get('/attractions')
        .then(response => {
          this.attractions = response.data // Assuming the response has a data field
        }).catch(err => {
          console.error(err)
        })
    },
    showReviewModal(attractionName) {
      this.selectedAttraction = attractionName // Set the selected attraction name
      this.isModalVisible = true // Show the review modal
    },
    closeReviewModal() {
      this.isModalVisible = false // Close the review modal
      this.selectedAttraction = '' // Reset the selected attraction
    },
    submitReview(reviewData) {
      // Handle the review submission, for example posting to an API
      console.log('Review Submitted:', reviewData)

      // Example of how to post the review data to the server
      const postData = {
        attractionName: this.selectedAttraction,
        rating: reviewData.rating,
        reviewText: reviewData.reviewText,
        author: 'userIdHere' // Replace with actual user ID (dynamically fetched for logged-in user)
      }

      Api.post('/api/reviews', postData)
        .then(response => {
          console.log('Review posted successfully:', response.data)
          this.closeReviewModal() // Close the modal after successful submission
        })
        .catch(error => {
          console.error('Error posting review:', error)
        })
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
