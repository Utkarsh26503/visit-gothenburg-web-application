<template>
  <div class="attraction-details-page">
    <!-- Attraction Details Section -->
    <div class="details-section">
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
    </div>

    <!-- Reviews Section -->
    <div class="reviews-section">
      <h2>Reviews</h2>
      <div v-if="reviews.length">
        <div v-for="(review, index) in reviews" :key="index" class="review-item">
          <div class="review-author">Author: {{ review.author.username }}</div>
          <div class="review-stars">Rating: {{ review.stars }} ★</div>
          <div class="review-text">{{ review.text }}</div>

          <!-- Edit Button for each review -->
          <button @click="openEditModal(review)">Edit</button>
        </div>
      </div>
      <div v-else>
        <p>No reviews yet.</p>
      </div>
    </div>

    <!-- Review Modal for Adding New Reviews -->
    <ReviewModal
      v-if="isReviewModalVisible"
      :isVisible="isReviewModalVisible"
      :attractionName="attraction.attractionName"
      :attractionId="attraction._id"
      @close-modal="closeReviewModal"
      @submit-review="handleReviewSubmit"
    />

    <!-- Review Modal for Editing Existing Reviews -->
    <ReviewModal
      v-if="isEditModalVisible"
      :isVisible="isEditModalVisible"
      :attractionName="attraction.attractionName"
      :review="currentReview"
      @close-modal="closeEditModal"
      @submit-review="handleEditSubmit"
    />
  </div>
</template>

<script>
import { Api } from '@/Api'
import ReviewModal from '@/component/ReviewModal.vue'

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
      isReviewModalVisible: false, // Modal visibility for adding reviews
      isEditModalVisible: false, // Modal visibility for editing reviews
      currentReview: null // To store the review currently being edited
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
      console.log('Fetching reviews for attraction:', attractionId)
      Api.get(`/attractions/${attractionId}/reviews`)
        .then(response => {
          this.reviews = response.data // Store reviews
          // Calculate the average rating
          if (this.reviews.length > 0) {
            const totalStars = this.reviews.reduce((sum, review) => sum + review.stars, 0)
            this.avgRating = (totalStars / this.reviews.length).toFixed(1) // Average rating to one decimal place
          } else {
            this.avgRating = 0 // No reviews yet
          }
        })
        .catch(err => {
          console.error('Error fetching reviews:', err)
        })
    },
    showReviewModal() {
      this.isReviewModalVisible = true
    },
    closeReviewModal() {
      this.isReviewModalVisible = false
    },
    handleReviewSubmit(reviewData) {
      this.getReviews() // Refresh the reviews after submission
    },

    // Open the modal for editing a review
    openEditModal(review) {
      this.currentReview = { ...review } // Copy the review to avoid direct mutations
      this.isEditModalVisible = true // Show the edit modal
    },
    closeEditModal() {
      this.isEditModalVisible = false
      this.currentReview = null // Reset the current review
    },
    handleEditSubmit(updatedReviewData) {
      // Send a PUT request to update the review
      Api.put(`/reviews/${this.currentReview._id}`, updatedReviewData)
        .then(() => {
          this.getReviews() // Refresh the reviews list after editing
          this.closeEditModal() // Close the edit modal
        })
        .catch(error => {
          console.error('Error updating review:', error)
        })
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
  padding: 20px;
  background-color: #f6f1e3;
}

/* Attraction Details Section */
.details-section {
  display: flex;
  flex-direction: row;
  width: 100%;
  height: auto;
  background-color: #f6f1e3; /* Background color */
  padding: 20px 0;
}

.image-container {
  flex: 1; /* takes half the page */
  background-color: #e0e0e0; /* placeholder background color */
  height: 450px; /* test height XXXXXXXXXX*/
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
  padding: 20px;
}

.review-item {
  background-color: #ffffff;
  border-radius: 15px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 15px;
  margin-bottom: 20px;
}

.review-stars {
  color: #ffc107;
  font-weight: bold;
  margin-bottom: 5px;
}

.review-text {
  margin-top: 5px;
  color: #333;
}

/* Adjust overall page styles */
.attraction-details-page h2 {
  font-size: 2em;
  color: #006aa7;
  margin-bottom: 20px;
}

</style>
