<template>
  <div class="accountPage">
      <div class="left">
          <div class="leftView userView">
              <h1 class="formHead"> My Page </h1>
              <form class="formView" v-on:submit.prevent="patchUser">
                  <label for="username"><b>Username</b></label>
                  <input id="name" type="text" placeholder="Username" name="username" class="accountForm" v-model="username" readonly>
                  <label for="email"><b>Email</b></label>
                  <input type="email" placeholder="Email" name="email" class="accountForm" v-model="email" required>
                  <label for="password"><b>Password</b></label>
                  <input type="password" placeholder="Password" name="password" class="accountForm" v-model="password" required>
                  <button class="formButtons accountButtons" type="submit">Update Account</button>
              </form>
              <button class="formButtons accountButtons" v-on:click="deleteUser"> Delete Account </button>
              <button class="formButtons accountButtons" v-on:click="signOut"> Sign Out </button>
          </div>
      </div>
      <div class="right">
          <div class="rightView userView">
              <h1 class="formHead"> My Reviews </h1>
              <div v-if="reviews.length > 0" id="userReviews">
                  <div v-for="review in reviews" :key="review._id" class="review-item">
                    <router-link :to="{ name: 'attraction-details', params: { id: review.attractions._id } }">
                      <div class="review-author">Attraction: {{ review.attractions.attractionName }}</div>
                    </router-link>
                    <div class="review-stars">Rating: {{ review.stars }} ★</div>
                    <div class="review-text">{{ review.text }}</div>
                  </div>
              </div>
              <div v-else>
                  <p>No reviews found.</p>
              </div>
          </div>
      </div>
  </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'user',
  data() {
    return {
      username: JSON.parse(localStorage.getItem('user')).username,
      email: JSON.parse(localStorage.getItem('user')).email,
      password: JSON.parse(localStorage.getItem('user')).password,
      reviews: [] // Initialize empty array to store user reviews
    }
  },
  methods: {
    async patchUser() {
      try {
        const userData = {
          email: this.email,
          password: this.password
        }

        // Send a PATCH request to edit user information
        const response = await Api.patch(`/users/${this.username}`, userData)
        // Handle success
        if (response.status === 200) {
          localStorage.setItem('user', JSON.stringify({ username: this.username, email: this.email, password: this.password }))
          alert('information updated')
        } else if (response.status === 400) {
          alert('That email is already in use') // edit user controller to add verification
        }
      } catch (error) {
        if (error.response.status === 400) {
          alert('That email is already in use') // edit user controller to add verification
        } else {
          // Handle error
          console.error('Error editing user:', error)
          alert('An error occurred while updating user. Please try again.')
        }
      }
    },
    signOut() {
      localStorage.removeItem('user') // clear local storage of the user

      window.dispatchEvent(new CustomEvent('localStorageChange')) // send event to trigger a change in header text

      this.$router.push('/')
    },
    async deleteUser() {
      try {
        if (confirm('Are you sure you want to delete your account?')) { // confirmation pop up
          const response = await Api.delete(`/users/${this.username}`)
          if (response.status === 200) {
            localStorage.removeItem('user')
            window.dispatchEvent(new CustomEvent('localStorageChange')) // send event to trigger a change in header text
            this.$router.push('/') // send back to the home page
          }
        }
      } catch (error) {
        // Handle error
        console.error('Error deleting user:', error)
        alert('An error occurred while deleting user. Please try again.')
      }
    },
    async getUserReviews() {
      try {
        const userId = JSON.parse(localStorage.getItem('user'))._id
        const response = await Api.get(`/users/${userId}/reviews`)
        this.reviews = response.data
      } catch (error) {
        console.error('Error fetching reviews:', error)
        alert('Error retrieving your reviews. Please try again.')
      }
    }
  },
  mounted() {
    this.getUserReviews()
  }

}
</script>

<style scoped>

@import '@/assets/userForm.css';

.userView{
  padding-top: 50px;
  margin-top: 0px;
}

.accountButtons {
  width:100%;
  margin-left:0px;
}
.user{
    width:100%;
    display: flex;
    height: 100%;
    overflow-y: auto;
}

.right{
  padding-top: 0;
}

@media screen and (max-width: 768px) {
    .user{
        display: block;
    }
    .leftView {
      padding-top: 10px;
    }
    .right {
      padding-top: 10px;
    }
    .left {
      height: auto;
      padding-bottom: 25px;
    }
}

.review-author {
  color:#006aa7;
  font-weight: bold;
}

.review-item {
  margin:5px;
  margin-bottom: 20px;
}

</style>
