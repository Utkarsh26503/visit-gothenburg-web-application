<template>
  <div v-if="isVisible" class="overlay">
    <div class="review-modal">
      <h2 class="modal-title">Poseidon</h2>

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
export default {
  props: {
    isVisible: {
      type: Boolean,
      required: true
    }
  },
  data() {
    return {
      rating: 0,
      reviewText: ''
    }
  },
  methods: {
    setRating(stars) {
      this.rating = stars
    },
    cancelReview() {
      this.$emit('close-modal') // Emit event to close the modal
    },
    postReview() {
      if (this.reviewText.trim()) {
        this.$emit('submit-review', {
          rating: this.rating,
          reviewText: this.reviewText
        })
        this.cancelReview()
      } else {
        alert('Please write a review before posting.')
      }
    }
  }
}
</script>

<style>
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

.stars span {
  font-size: 30px;
  cursor: pointer;
  color: #ddd;
}

.stars .active-star {
  color: #ffc107;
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
