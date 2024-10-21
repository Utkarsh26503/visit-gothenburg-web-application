<template>
    <div class="accountPage">
            <div class="left">
                <form class="leftView" v-on:submit.prevent="getUser">
                    <h1 class="formHead"> Login to Your Account</h1>
                    <label for="username"><b>Username</b></label>
                    <input type="text" v-model="username" placeholder="Username" name="username" class="accountForm" required>
                    <label for="password"><b>Password</b></label>
                    <input type="password" v-model="password" placeholder="Password" name="password" class="accountForm" required>
                    <button class="formButtons" type="submit">Log In</button>
                    <router-link :to="{path: '/signup' }"><button class="formButtons responsiveRedirect">Sign Up</button></router-link>
                </form>
            </div>
            <div class="right accountRight">
                <div class="rightView">
                    <h1 class="formHead">New Here?</h1>
                    <router-link :to="{path: '/signup' }"><button class="formButtons formRedirect">Sign Up</button></router-link>
                </div>
            </div>
    </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'login',
  data() {
    return {
      message: 'none'
    }
  },
  methods: {
    getUser() {
      const username = this.username
      Api.get(`/users/${username}`)
        .then(response => {
          const user = response.data // Store the fetched user
          if (user.password === this.password) {
            const userData = JSON.stringify(user)
            localStorage.setItem('user', userData) // store user data in local storage to be accessed anytime

            window.dispatchEvent(new CustomEvent('localStorageChange')) // send event to trigger a change in header text

            this.$router.push('/')
          } else {
            alert('incorrect login information')
          }
        })
        .catch(error => {
          if (error.response.status === 404) { // specifically show this error alert if the username was wrong
            alert('incorrect login information')
          } else {
            console.error(error)
            alert('An error occurred while logging in. Please try again.')
          }
        })
    }
  }
}
</script>

<style>

@import '@/assets/userForm.css';

</style>
