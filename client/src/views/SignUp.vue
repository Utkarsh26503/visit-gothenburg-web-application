<template>
    <div class="accountPage">
            <div class="left">
                <form class="leftView" v-on:submit.prevent="postUser">
                    <h1 class="formHead"> Create Your Account</h1>
                    <label for="username"><b>Username</b></label>
                    <input id="name" type="text" v-model="username" placeholder="Username" name="username" class="accountForm" required>
                    <label for="email"><b>Email</b></label>
                    <input type="email" v-model="email" placeholder="Email" name="email" class="accountForm" required>
                    <label for="password"><b>Password</b></label>
                    <input type="password" v-model="password" placeholder="Password" name="password" class="accountForm" required>
                    <button class="formButtons" type="submit">Sign Up</button>
                    <router-link :to="{path: '/login' }"><button class="formButtons responsiveRedirect">Log In</button></router-link>
                </form>
            </div>
            <div class="right accountRight">
                <div class="rightView">
                    <h1 class="formHead">Have An Account?</h1>
                    <router-link :to="{path: '/login' }"><button class="formButtons formRedirect">Log In</button></router-link>
                </div>
            </div>
    </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'signup',
  data() {
    return {
      message: 'none'
    }
  },
  methods: {
    async postUser() {
      try {
        const userData = {
          username: this.username,
          email: this.email,
          password: this.password
        }

        // Send a POST request to add a user
        const response = await Api.post('/users', userData)
        // Handle success
        if (response.status === 201) {
          userData._id = response.data._id
          localStorage.setItem('user', JSON.stringify(userData))
          window.dispatchEvent(new CustomEvent('localStorageChange')) // send event to trigger a change in header text
          this.$router.push('/')
        } if (response.status === 400) {
          alert('That username is taken')
        } else if (response.status === 409) {
          alert('That email is already in use')
        }
      } catch (error) {
        if (error.response.status === 400) {
          alert('That username is taken')
        } else if (error.response.status === 409) {
          alert('That email is already in use')
        } else {
          // Handle error
          console.error('Error adding user:', error)
          alert('An error occurred while creating user. Please try again.')
        }
      }
    }
  }
}
</script>

<style>

@import '@/assets/userForm.css';

</style>
