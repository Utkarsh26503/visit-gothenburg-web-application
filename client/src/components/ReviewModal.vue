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
          <button @click="postReview" class="post-button">Post Review</button>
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
    }
  },
  data() {
    return {
      rating: 0, // To store the selected star rating
      reviewText: '', // To store the user's review text
      userId: null, // Dynamically retrieved user ID
      users: [], // To store the fetched users list
      selectedUserId: null // For the selected user if selecting a user is necessary
    }
  },
  mounted() {
    this.getUsers() // Fetch the users when the component is mounted
  },
  methods: {
    setRating(stars) {
      this.rating = stars // Set the star rating based on user clicks
    },
    cancelReview() {
      // Emit event to close the modal and reset data
      this.$emit('close-modal')
      this.resetForm()
    },
    postReview() {
      // Ensure review text is provided and a rating is selected
      if (this.reviewText.trim() && this.rating > 0) {
        // Assign userIdToUse - use selectedUserId if set, otherwise default to the first user in the users array
        const userIdToUse = this.selectedUserId || (this.users.length ? this.users[0]._id : null)

        if (!userIdToUse) {
          console.error('No user ID available.')
          // eslint-disable-next-line semi
          return;
        }

        const requestData = {
          text: this.reviewText, // Review content
          stars: this.rating, // Review rating
          attractions: this.attractionId // Attraction ID
        }

        // Post the review using the API, with the userId in the URL (authorID)
        Api.post(`/users/${userIdToUse}/reviews`, requestData)
          .then((response) => {
            console.log('Review posted successfully:', response.data)
            // Emit the submit-review event with the response data if needed
            this.$emit('submit-review', response.data)
            // Reset and close the modal
            this.cancelReview()
          })
          .catch((error) => {
            console.error('Error posting review:', error)
            alert('Error posting the review, please try again.')
          })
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
      // API call to fetch the list of users
      Api.get('/users')
        .then(response => {
          this.users = response.data // Store the fetched users in the users array
          console.log(this.users) // Print the users array to the console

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
  }
}
</script>

  <style scoped>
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
