<template>
    <div v-if="isVisible" class="overlay">
      <div class="comment-modal">
        <h2 class="modal-title">Reply to Review</h2>

        <!-- Reply Input -->
        <textarea
          v-model="commentText"
          placeholder="Write your reply here! Max 150 words."
          maxlength="150"
        ></textarea>

        <!-- Buttons -->
        <div class="buttons">
          <button @click="cancelComment" class="cancel-button">Cancel</button>
          <button @click="submitComment" class="post-button">Post Reply</button>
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
    reviewId: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      commentText: '',
      users: [],
      userId: null
    }
  },
  mounted() {
    this.getUsers()
  },
  methods: {
    getUsers() {
      // Fetch the list of users
      Api.get('/users')
        .then(response => {
          this.users = response.data

          // Automatically select the first user as the default
          if (this.users.length) {
            this.userId = this.users[0]._id // Set userId to the first user's ID
          }
        })
        .catch(error => {
          console.log('Error fetching users:', error)
        })
    },
    cancelComment() {
      this.$emit('close-modal')
      this.commentText = ''
    },
    submitComment() {
      if (this.commentText.trim() && this.userId) {
        const requestData = {
          reply: this.commentText,
          author: this.userId
        }

        Api.post(`/reviews/${this.reviewId}/comments`, requestData)
          .then(response => {
            this.$emit('submit-comment', response.data)
            this.cancelComment()
          })
          .catch(error => {
            console.error('Error posting comment:', error)
            alert('Error posting the comment, please try again.')
          })
      } else {
        alert('Please write a reply before posting.')
      }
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
    z-index: 9999;
  }

  .comment-modal {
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
