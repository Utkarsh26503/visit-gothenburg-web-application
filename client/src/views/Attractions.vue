<template>
  <div>
    <b-container fluid>
      <h1 class="display-5 fw-bold">Attractions page</h1>
      <p class="fs-4">Welcome to your DIT342 Frontend Vue.js App</p>
      <b-button class="btn_message" variant="primary" v-on:click="getAttractions()">Get Attractions</b-button>
      <p class="col-xl-9">Attractions:<br/>
        {{ attractions }}
      </p>

      <!-- Button to Open the Review Modal -->
      <b-button variant="success" @click="showReviewModal">Write a Review</b-button>

      <!-- Review Modal Component -->
      <ReviewModal v-if="isModalVisible"
                   :isVisible="isModalVisible"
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
      attractions: [],
      isModalVisible: false // Control the visibility of the review modal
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
    },
    showReviewModal() {
      this.isModalVisible = true // Show the review modal
    },
    closeReviewModal() {
      this.isModalVisible = false // Close the review modal
    },
    submitReview(reviewData) {
      // Handle the review submission (You can extend this to store the review)
      console.log('Review Submitted:', reviewData)
    }
  }
}
</script>

<style>
.btn_message {
  margin-bottom: 1em;
}
</style>
