<template>
  <div class="attraction-details-page">
    <!-- Attraction Details Section -->
    <div class="details-section">
      <div class="image-container">
        <img src="@/assets/VGCollage.png" alt="Attraction Collage" class="attraction-image" />
      </div>
      <div class="text-container">
        <h1 class="attraction-title">{{ attraction.attractionName }}</h1>
        <p class="location">{{ 'Location: ' + attraction.location }}</p>
        <p class="rating"> {{ 'Average Rating: ☆ '+ avgRating }}</p>
        <p class="description">{{ 'Description: '+ attraction.description }}</p>
        <button class="write-review-button" @click="showReviewModal">WRITE REVIEW</button>

        <!-- Conditionally render the delete and edit button only for admin -->
        <button
          class="delete-attraction-button" v-if="isAdmin" @click="deleteAttraction"> DELETE ATTRACTION </button>
        <button class="edit-attraction-button" v-if="isAdmin" @click="updateView"> EDIT ATTRACTION </button>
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

          <!-- Buttons for each review -->
          <div class="review-buttons">
            <!-- Edit Button for each review -->
            <button @click="openEditModal(review)" class="edit-button">✏️ Edit</button>

            <!-- Reply Button -->
            <button @click="openCommentModal(review._id)" class="reply-button">💬 Reply</button>

            <!-- Show/Hide Comments Button -->
            <button @click="toggleComments(review._id)" class="show-comments-button">
              {{ review.showComments ? 'Hide Comments' : '👁️ Show Comments' }}
            </button>
          </div>

          <!-- Comments Section -->
          <div class="comments-section" v-if="review.showComments && review.comments && review.comments.length">
            <h3>Comments:</h3>
            <div v-for="(comment, commentIndex) in review.comments" :key="commentIndex" class="comment-item">
              <div class="comment-header">
                <p class="comment-author">{{ comment.author.username }}</p>
              </div>
              <p class="comment-text">{{ comment.reply }}</p>
            </div>
          </div>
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

    <!-- Comment Modal for Replying to Reviews -->
    <CommentModal
      v-if="isCommentModalVisible"
      :isVisible="isCommentModalVisible"
      :reviewId="currentReviewId"
      @close-modal="closeCommentModal"
      @submit-comment="handleCommentSubmit"
    />

    <!-- Update Modal for updating attraction information -->
    <b-modal v-model="showUpdateModal" title="Update this Attraction" hide-footer>
      <form @submit.prevent="updateAttraction">
        <div class="form-group">
          <label for="name">Attraction Name</label>
          <input type="text" v-model="updateName" id="name" required class="form-control" />
        </div>
        <div class="form-group">
          <label for="description">Description</label>
          <textarea v-model="updateDescription" id="description" required class="form-control"></textarea>
        </div>
        <div class="form-group">
          <label for="location">Location</label>
          <input type="text" v-model="updateLocation" id="location" required class="form-control" />
        </div>
        <div class="form-group">
          <button type="submit" class="btn btn-primary" @click="updateAttraction">Update Attraction</button>
          <button type="button" class="btn btn-secondary" @click="showUpdateModal = false">Cancel</button>
        </div>
      </form>
    </b-modal>

  </div>
</template>

<script>
import { Api } from '@/Api'
import ReviewModal from '@/component/ReviewModal.vue'
import CommentModal from '@/component/CommentModal.vue'

export default {
  name: 'AttractionDetails',
  components: {
    ReviewModal,
    CommentModal
  },
  data() {
    return {
      attraction: {}, // Attraction details
      reviews: [], // Array to store reviews
      avgRating: 0, // Store the average rating
      isReviewModalVisible: false, // Modal visibility for adding reviews
      isEditModalVisible: false, // Modal visibility for editing reviews
      isCommentModalVisible: false, // Modal visibility for adding comments
      currentReview: null, // To store the review currently being edited
      currentReviewId: null, // To store the review ID for which a comment is being added
      isAdmin: false, // To check if the user is an admin
      showUpdateModal: false // Controls the visibility of the create modal
    }
  },
  methods: {
    getAttractionDetails() {
      const attractionId = this.$route.params.id
      Api.get(`/attractions/${attractionId}`)
        .then(response => {
          this.attraction = response.data
        })
        .catch(err => {
          console.error('Error fetching attraction details:', err)
        })
    },

    getReviews() {
      const attractionId = this.$route.params.id
      Api.get(`/attractions/${attractionId}/reviews`)
        .then(response => {
          this.reviews = response.data
          if (this.reviews.length > 0) {
            const totalStars = this.reviews.reduce((sum, review) => sum + review.stars, 0)
            this.avgRating = (totalStars / this.reviews.length).toFixed(1)
          } else {
            this.avgRating = 0
          }
        })
        .catch(err => {
          console.error('Error fetching reviews:', err)
        })
    },

    checkIfAdmin() {
      const user = JSON.parse(localStorage.getItem('user')) // Check if the user is Admin
      if (user && user.username === 'Admin') {
        this.isAdmin = true
      }
    },

    async deleteAttraction() {
      const attractionId = this.$route.params.id
      try {
        const confirmed = confirm('Are you sure you want to delete this attraction?')
        if (confirmed) {
          await Api.delete(`/attractions/${attractionId}`)
          alert('Attraction successfully deleted.')
          this.$router.push('/Attractions') // Redirect to attractions page
        }
      } catch (error) {
        console.error('Error deleting attraction:', error)
        alert('An error occurred while deleting the attraction.')
      }
    },

    fetchComments(reviewId) {
      console.log('Fetching comments for review ID:', reviewId)

      Api.get(`/reviews/${reviewId}/comments`)
        .then(response => {
          console.log('Comments fetched from API:', response.data)

          const reviewIndex = this.reviews.findIndex(review => review._id === reviewId)
          console.log('Review Index:', reviewIndex)

          if (reviewIndex !== -1) {
            if (Array.isArray(response.data)) {
              const updatedReview = { ...this.reviews[reviewIndex], comments: response.data }
              this.reviews.splice(reviewIndex, 1, updatedReview)
              console.log('Comments added to review using splice:', updatedReview)
            } else {
              console.error('Error: response.data is not an array:', response.data)
            }
          } else {
            console.error('Error: Review not found with ID:', reviewId)
          }
        })
        .catch(error => {
          console.error('Error fetching comments:', error)
        })
    },

    toggleComments(reviewId) {
      const reviewIndex = this.reviews.findIndex(review => review._id === reviewId)
      if (reviewIndex !== -1) {
        const review = this.reviews[reviewIndex]
        if (!review.showComments && (!review.comments || review.comments.length === 0)) {
          // Fetch comments only if they're not already loaded and visible
          this.fetchComments(reviewId)
        }
        // Toggle the visibility of comments
        review.showComments = !review.showComments
        this.$set(this.reviews, reviewIndex, review) // Ensure reactivity
      }
    },

    showReviewModal() {
      this.isReviewModalVisible = true
    },

    closeReviewModal() {
      this.isReviewModalVisible = false
    },

    handleReviewSubmit(reviewData) {
      this.getReviews()
      this.closeReviewModal()
    },

    openEditModal(review) {
      this.currentReview = { ...review } // Copy the review to avoid direct mutations
      this.isEditModalVisible = true // Show the edit modal
    },

    closeEditModal() {
      this.isEditModalVisible = false
      this.currentReview = null // Reset the current review
    },

    handleEditSubmit(updatedReviewData) {
      Api.put(`/reviews/${this.currentReview._id}`, updatedReviewData)
        .then(() => {
          this.getReviews() // Refresh the reviews list after editing
          this.closeEditModal() // Close the edit modal
        })
        .catch(error => {
          console.error('Error updating review:', error)
        })
    },

    openCommentModal(reviewId) {
      this.currentReviewId = reviewId
      this.isCommentModalVisible = true
    },

    closeCommentModal() {
      this.isCommentModalVisible = false
    },

    handleCommentSubmit(commentData) {
      const reviewIndex = this.reviews.findIndex(r => r._id === this.currentReviewId)
      if (reviewIndex !== -1) {
        const review = this.reviews[reviewIndex]
        if (!review.comments) {
          review.comments = []
        }
        review.comments.push(commentData)
        this.reviews = [...this.reviews]
      }
      this.closeCommentModal()
    },
    updateView() { // set the default values for the update modal
      this.showUpdateModal = true
      this.updateName = this.attraction.attractionName
      this.updateLocation = this.attraction.location
      this.updateDescription = this.attraction.description
    },

    updateAttraction() {
      const attractionId = this.$route.params.id

      // make the current attraction values readable
      const attraction = JSON.stringify(this.attraction)
      const attractionText = JSON.parse(attraction)

      // parse the new values so they may be compared
      const name = JSON.parse(JSON.stringify(this.updateName))
      const place = JSON.parse(JSON.stringify(this.updateLocation))
      const desc = JSON.parse(JSON.stringify(this.updateDescription))

      if (name === attractionText.attractionName && place === attractionText.location && !(desc === attractionText.description)) { // run patch if attempting to only update the description
        Api.patch(`/attractions/${attractionId}`, { description: this.updateDescription }).then(() => {
          this.showUpdateModal = false // Hide the modal
          this.getAttractionDetails() // display updated attraction details
        }).catch(err => {
          console.error('Error updating description:', err)
        })
      } else { // else run put to update everything
        Api.put(`/attractions/${attractionId}`, { // send all attraction information through to ensure all fields are full
          attractionName: this.updateName,
          location: this.updateLocation,
          description: this.updateDescription,
          avgRating: this.avgRating,
          reviews: this.reviews
        })
          .then(() => {
            this.showUpdateModal = false // Hide the modal
            this.getAttractionDetails() // display updated attraction details
          })
          .catch(err => {
            console.error('Error updating attraction:', err)
          })
      }
    }
  },

  mounted() {
    this.getAttractionDetails()
    this.getReviews()
    this.checkIfAdmin() // Check if the user is Admin
  }
}
</script>

<style>

body {
  overflow-x: hidden;
}

.attraction-details-page {
  padding: 20px;
  background-color: #f6f1e3;
  overflow-y:auto;
  height: 100%;
}

.details-section {
  display: flex;
  flex-direction: row;
  width: 100%;
  height: auto;
  background-color: #f6f1e3;
  padding: 20px 0;
}

.image-container {
  flex: 1;
  height: 450px;
  background-color: none;
}

.attraction-image {
  max-width: 100%;
  height: auto;
  border-radius: 10px;
  object-fit: cover;
}

.text-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: left;
  padding: 20px;
}

.attraction-title {
  font-size: 4em;
  margin-bottom: 5px;
  color: #006aa7;
  font-weight: 500;
  text-align: left;
}

.rating, .location, .description {
  margin: 5px 0;
  color: #006aa7;
  text-align: left;
  font-size: 1.2em;
}

.write-review-button {
  margin-top: 20px;
  padding: 10px 20px;
  background-color: #60cbe4;
  color: #f6f1e3;
  border: none;
  border-radius: 35px;
  cursor: pointer;
  font-weight: bold;
  width: 275px;
  height: 60px;
  font-size: 1.5em;
}

.delete-attraction-button {
  margin-top: 20px;
  padding: 10px 20px;
  background-color: #b12f2f;
  color: #f6f1e3;
  border: none;
  border-radius: 35px;
  cursor: pointer;
  font-weight: bold;
  width: 275px;
  height: 60px;
  font-size: 1.3em;
}

.write-review-button:hover {
  background-color: #0056b3;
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

.review-buttons {
  margin-top: 10px;
  display: flex;
  gap: 10px;
}

.edit-button {
  background-color: #f0f0f0;
  border: 1px solid #ccc;
  border-radius: 20px;
  padding: 8px 16px;
  font-size: 1em;
  cursor: pointer;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}

.edit-button:hover {
  background-color: #e6e6e6;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.reply-button {
  background-color: #e7f3ff;
  border: 1px solid #007bff;
  border-radius: 20px;
  padding: 8px 16px;
  font-size: 1em;
  cursor: pointer;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}

.reply-button:hover {
  background-color: #cce5ff;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.comments-section {
  margin-top: 15px;
  padding: 10px 15px;
  background-color: #f9f9f9;
  border-radius: 10px;
}

.comment-item {
  padding: 10px 0;
  border-bottom: 1px solid #e0e0e0;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.comment-author {
  font-weight: bold;
  color: #006aa7;
  font-size: 1.1em;
}

.comment-text {
  margin-top: 5px;
  color: #333;
}

.attraction-details-page h2 {
  font-size: 2em;
  color: #006aa7;
  margin-bottom: 20px;
}

.show-comments-button {
  background-color: #e7f3ff;
  border: 1px solid #007bff;
  border-radius: 20px;
  padding: 8px 16px;
  font-size: 1em;
  cursor: pointer;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}

.show-comments-button:hover {
  background-color: #cce5ff;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.edit-attraction-button {
  margin-top: 10px;
  padding: 10px 20px;
  background-color: #65b12f;
  color: #f6f1e3;
  border: none;
  border-radius: 35px;
  cursor: pointer;
  font-weight: bold;
  width: 275px;
  height: 60px;
  font-size: 1.3em;
}

/* Responsive layout for smaller screens */
@media (max-width: 767.98px) {
  .details-section {
    flex-direction: column;
    align-items: center;
  }

  .image-container {
    width: 100%;
    min-height: 400px;
    display: block;
    margin-bottom: 20px;
  }
}
</style>
