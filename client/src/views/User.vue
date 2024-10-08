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
      password: JSON.parse(localStorage.getItem('user')).password
    }
  },
  methods: {
    async postUser() {
      try {
        const userData = {
          email: this.email,
          password: this.password
        }

        // Send a PATCH request to edit a user
        const username = this.username
        const response = await Api.patch(`/users/${username}`, userData)
        // Handle success
        if (response.status === 201) {
          localStorage.setItem('user', userData)
          this.$router.push('/')
        }
      } catch (error) {
        if (error.response.status === 400) {
          alert('Email already in use') // edit user controller to add verification
        } else {
          // Handle error
          console.error('Error editing user:', error)
          alert('An error occurred while creating user. Please try again.')
        }
      }
    },
    signOut() {
      localStorage.removeItem('user')
      this.$router.push('/')
    },
    deleteUser() {
      const username = this.username
      Api.delete(`/users/${username}`)
        .then(response => {
          if (confirm('Are you sure you want to delete your account?')) {
            if (response.status === 201) {
              localStorage.removeItem('user')
              this.$router.push('/')
            }
          }
        })
        .catch(error => {
          // Handle error
          console.error('Error deleting user:', error)
          alert('An error occurred while deleting user. Please try again.')
        })
    }
  }
}
</script>

<style>

@import '@/assets/userForm.css';

.userView{
    padding-top: 50px;
    margin-top: 0px;
}

.accountButtons {
    width:100%;
    margin-left:0px;
}

</style>
