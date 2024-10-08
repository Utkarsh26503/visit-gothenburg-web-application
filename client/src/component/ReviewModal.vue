<template>
  <div v-if="isVisible" class="overlay">
    <div class="review-modal">
      <!-- Dynamic attraction name as modal title -->
      <h2 class="modal-title">{{ attractionName }}</h2>

      <!-- Star Rating -->
      <div class="stars">
        <span @click="setRating(1)" :class="{ 'active-star': rating >= 1 }">★</span>
        <span @click="setRating(2)" :class="{ 'active-star': rating >= 2 }">★</span>
        <span @click="setRating(3)" :class="{ 'active-star': rating >= 3 }">★</span>
        <span @click="setRating(4)" :class="{ 'active-star': rating >= 4 }">★</span>
        <span @click="setRating(5)" :class="{ 'active-star': rating >= 5 }">★</span>
      </div>

      <!-- Review Input -->
      <textarea
        v-model="reviewText"
        placeholder="Share your opinion here! Max 150 words."
        maxlength="150"
      ></textarea>

      <!-- Buttons -->
      <div class="buttons">
        <button @click="cancelReview" class="cancel-button">Cancel</button>
        <button @click="submitReview" class="post-button">{{ isEditing ? 'Update Review' : 'Post Review' }}</button>
      </div>
    </div>
  </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  props: {
    isVisible: {
      type: Boolean,
      required: true
    },
    attractionName: {
      type: String,
      required: true // The name of the selected attraction will be passed as a prop
    },
    attractionId: {
      type: String, // Ensure the attraction ID is passed from the parent component
      required: true
    },
    review: {
      type: Object,
      default: null // The review object if editing; null if creating a new review
    }
  },
  data() {
    return {
      rating: 0, // To store the selected star rating
      reviewText: '', // To store the user's review text
      isEditing: false // Determines if we're editing an existing review
    }
  },
  mounted() {
    this.initializeReview() // Initialize the review (set fields for editing if applicable)
    this.getUsers() // Fetch the users when the component is mounted
  },
  methods: {
    initializeReview() {
      if (this.review) {
        // If editing, pre-fill the fields with existing review data
        this.rating = this.review.stars
        this.reviewText = this.review.text
        this.isEditing = true
      } else {
        // If creating a new review, reset fields
        this.rating = 0
        this.reviewText = ''
        this.isEditing = false
      }
    },
    setRating(stars) {
      this.rating = stars // Set the star rating based on user clicks
    },
    cancelReview() {
      // Emit event to close the modal and reset data
      this.$emit('close-modal')
      this.resetForm()
    },
    submitReview() {
      // Ensure review text is provided and a rating is selected
      if (this.reviewText.trim() && this.rating > 0) {
        const requestData = {
          text: this.reviewText, // Review content
          stars: this.rating, // Review rating
          attractions: this.attractionId // Attraction ID
        }

        if (this.isEditing && this.review) {
          // If editing, send a PUT request to update the review
          Api.put(`/reviews/${this.review._id}`, requestData)
            .then((response) => {
              console.log('Review updated successfully:', response.data)
              this.$emit('submit-review', response.data) // Emit the event with updated review data
              this.cancelReview() // Reset and close the modal
            })
            .catch((error) => {
              console.error('Error updating review:', error)
              alert('Error updating the review, please try again.')
            })
        } else {
          // If creating a new review, send a POST request
          Api.post(`/users/${this.userId}/reviews`, requestData)
            .then((response) => {
              console.log('Review posted successfully:', response.data)
              this.$emit('submit-review', response.data) // Emit the event with new review data
              this.cancelReview() // Reset and close the modal
            })
            .catch((error) => {
              console.error('Error posting review:', error)
              alert('Error posting the review, please try again.')
            })
        }
      } else {
        alert('Please provide a star rating and write a review before posting.')
      }
    },
    resetForm() {
      // Reset the modal fields
      this.rating = 0
      this.reviewText = ''
    },
    getUsers() {
      // API call to fetch the list of users (optional based on your use case)
      Api.get('/users')
        .then(response => {
          this.users = response.data // Store the fetched users in the users array

          // Set userId to the first user's ID if no user is selected
          if (this.users.length && !this.selectedUserId) {
            this.userId = this.users[0]._id
          }
        })
        .catch(error => {
          this.users = []
          console.log('Error fetching users:', error)
        })
    }
  },
  watch: {
    review(newReview) {
      // Watch for changes in the review prop and re-initialize the form if necessary
      this.initializeReview()
    }
  }
}
</script>

<style scoped>
/* Styles remain unchanged */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* Ensures the overlay is on top */
}

.review-modal {
  background-color: #fff;
  padding: 20px;
  width: 300px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
}

.modal-title {
  font-size: 24px;
  font-weight: bold;
}

.stars {
  margin: 15px 0;
}

.stars span {
  font-size: 30px;
  cursor: pointer;
  color: #ddd;
}

.stars .active-star {
  color: #ffc107; /* Gold color for active stars */
}

textarea {
  width: 100%;
  height: 80px;
  margin-top: 10px;
  padding: 10px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.buttons {
  margin-top: 15px;
  display: flex;
  justify-content: space-between;
}

.cancel-button {
  background-color: transparent;
  border: 1px solid #ccc;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.post-button {
  background-color: #00bcd4;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}
</style>
