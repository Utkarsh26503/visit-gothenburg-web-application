<template>
  <div class="attraction-details-page">
    <div class="image-container">
      <!-- empty div for potential image -->
    </div>
    <div class="text-container">
      <h1 class="attraction-title">{{ attraction.attractionName }}</h1>
      <p class="location">{{ attraction.location }}</p>
      <p class="rating">☆ {{ avgRating }}</p>
      <p class="description">{{ attraction.description }}</p>
      <button class="write-review-button" @click="showReviewModal">WRITE REVIEW</button>
    </div>

    <!-- Reviews Section -->
    <div class="reviews-section">
      <h2>Reviews:</h2>
      <div v-if="reviews.length">
        <div v-for="(review, index) in reviews" :key="index" class="review-item">
          <p class="review-stars">Rating: {{ review.stars }} ★</p>
          <p class="review-text">{{ review.text }}</p>
        </div>
      </div>
      <div v-else>
        <p>No reviews yet.</p>
      </div>
    </div>

    <!-- Review Modal -->
    <ReviewModal
      v-if="isReviewModalVisible"
      :isVisible="isReviewModalVisible"
      :attractionName="attraction.attractionName"
      :attractionId="attraction._id"
      @close-modal="closeReviewModal"
      @submit-review="handleReviewSubmit"
    />
  </div>
</template>

<script>
import { Api } from '@/Api'
import ReviewModal from '@/components/ReviewModal.vue'

export default {
  name: 'AttractionDetails',
  components: {
    ReviewModal
  },
  data() {
    return {
      attraction: {}, // Attraction details
      reviews: [], // Array to store reviews
      avgRating: 0, // Store the average rating
      isReviewModalVisible: false // Modal visibility state
    }
  },
  methods: {
    getAttractionDetails() {
      const attractionId = this.$route.params.id // Get attraction ID from route
      Api.get(`/attractions/${attractionId}`)
        .then(response => {
          this.attraction = response.data // Store the fetched attraction details
        })
        .catch(err => {
          console.error(err)
        })
    },
    getReviews() {
      const attractionId = this.$route.params.id
      console.log('Fetching reviews for attraction:', attractionId) // Add this line to check the attractionId
      Api.get(`/attractions/${attractionId}/reviews`)
        .then(response => {
          this.reviews = response.data // Store reviews
        })
        .catch(err => {
          console.error('Error fetching reviews:', err) // Log the error
        })
    },

    showReviewModal() {
      // Show the review modal
      this.isReviewModalVisible = true
    },
    closeReviewModal() {
      // Close the modal
      this.isReviewModalVisible = false
    },
    handleReviewSubmit(reviewData) {
      // After submitting a new review, refresh the reviews and update the average rating
      this.getReviews()
    }
  },
  mounted() {
    this.getAttractionDetails() // Fetch attraction details when the component is mounted
    this.getReviews() // Fetch reviews when the component is mounted
  }
}
</script>

<style>
.attraction-details-page {
  display: flex; /* use flexbox to align items side by side */
  padding: 20px;
  height: 100vh; /* full page coverage */
  background-color: #f6f1e3; /* set background color */
}

.image-container {
  flex: 1; /* takes half the page */
  background-color: #e0e0e0; /* placeholder background color */
  height: 100%; /* height */
}

.text-container {
  flex: 1; /* takes half the page */
  display: flex;
  flex-direction: column;
  justify-content: left; /* aligns text vertically in the center */
  padding: 20px; /* add padding for spacing */
}

.attraction-title {
  font-size: 4em;
  margin-bottom: 5px; /* space below the title */
  color: #006aa7;
  font-weight: 500;
  text-align: left;
}

.rating, .location, .description {
  margin: 5px 0; /* space between text elements */
  color: #006aa7;
  text-align: left;
  font-size: 1.2em;
}

.write-review-button {
  margin-top: 20px; /* space above the button */
  padding: 10px 20px; /* padding for button */
  background-color: #60cbe4;
  color: #f6f1e3;
  border: none;
  border-radius: 35px; /* rounded corners */
  cursor: pointer; /* pointer on hover */
  font-weight: bold;
  width: 275px;
  height: 60px;
  font-size: 1.5em;
}

.write-review-button:hover {
  background-color: #0056b3; /* darker shade on hover */
}

.reviews-section {
  margin-top: 30px;
}

.review-item {
  border-bottom: 1px solid #e0e0e0;
  padding: 10px 0;
}

.review-stars {
  color: #ffc107;
  font-weight: bold;
}

.review-text {
  margin-top: 5px;
  color: #333;
}

</style>
