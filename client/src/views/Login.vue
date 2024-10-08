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
                </form>
            </div>
            <div class="right">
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
    getMessage() {
      Api.get('/')
        .then(response => {
          this.message = response.data.message
        })
        .catch(error => {
          this.message = error
        })
    },
    getUser() {
      const username = this.username
      Api.get(`/users/${username}`)
        .then(response => {
          const user = response.data // Store the fetched user
          if (user.password === this.password) {
            const userData = JSON.stringify(user)
            localStorage.setItem('user', userData)
            this.$router.push('/')
          } else {
            alert('incorrect login information')
          }
        })
        .catch(error => {
          if (error.response.status === 404) {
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
