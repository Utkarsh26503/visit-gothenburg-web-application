<template>
    <div class="accountPage">
      <div class="user">
        <div class="adminLeft">
            <div class="userView leftView adminView">
                <h1 class="formHead"> Account Details </h1>
                <form class="formView" v-on:submit.prevent="patchUser">
                    <label for="username"><b>Username</b></label>
                    <input id="name" type="text" placeholder="Username" name="username" class="accountForm" v-model="username" readonly>
                    <label for="email"><b>Email</b></label>
                    <input type="email" placeholder="Email" name="email" class="accountForm" v-model="email" required>
                    <label for="password"><b>Password</b></label>
                    <input type="password" placeholder="Password" name="password" class="accountForm" v-model="password" required>
                    <button class="formButtons formRedirect accountButtons" type="submit">Update Account</button>
                </form>
                <button class="formButtons formRedirect accountButtons" v-on:click="deleteUser"> Delete Account </button>
                <button v-show="adminUser" class="formButtons formRedirect accountButtons" v-on:click="signOut"> Sign Out </button>
            </div>
        </div>
        <div class="adminRight">
            <div class="rightView userView">
                <h1 class="formHead"> Manage Users </h1>
                <div class="user-list manageUsers">
                    <div class="managementRow">
                        <button class="managementButtons" v-on:click="getUsers">Refresh List</button><button class="managementButtons" v-on:click="deleteUsers">Delete All Users</button>
                    </div>
                    <p v-if="users.length === 0">No users registered within the system.</p>
                    <button v-for="user in users" :key="user.username" class="user-container" @click="displayUser(user)"> {{ user.username }}
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'admin',
  data() {
    return {
      username: JSON.parse(localStorage.getItem('user')).username,
      email: JSON.parse(localStorage.getItem('user')).email,
      password: JSON.parse(localStorage.getItem('user')).password,
      users: [],
      adminUser: true
    }
  },
  methods: {
    getUsers() {
      Api.get('/users') // get list of all users to display
        .then(response => {
          this.users = response.data // sort the list of users
          this.users.sort((a, b) => {
            if (a.username < b.username) {
              return -1
            }
            if (a.username > b.username) {
              return 1
            }
            return 0
          })
        })
        .catch(error => {
          console.error(error)
        })
    },
    async patchUser() {
      try {
        const userData = {
          username: this.username,
          email: this.email,
          password: this.password
        }

        // Send a PATCH request to edit user information
        const response = await Api.patch(`/users/${this.username}`, userData)
        // Handle success
        if (this.username === 'Admin' && response.status === 200) { // if the user being updated is the admin (the current user)
          localStorage.setItem('user', JSON.stringify({ username: this.username, email: this.email, password: this.password, isAdmin: true })) // update the data in local storage
          alert('information updated')
        } else if (response.status === 200) {
          alert('user information updated')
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
      localStorage.removeItem('user')
      window.dispatchEvent(new CustomEvent('localStorageChange')) // send event to trigger a change in header text
      this.$router.push('/')
    },
    async deleteUser() {
      try {
        if (confirm('Are you sure you want to delete this account?')) { // confirm deletion
          const response = await Api.delete(`/users/${this.username}`)
          if (this.username === 'Admin' && response.status === 200) { // if the user deleted is the admin, remove the account from local storage and route to home page
            localStorage.removeItem('user')
            window.dispatchEvent(new CustomEvent('localStorageChange')) // send event to trigger a change in header text
            this.$router.push('/')
          } else {
            this.displayUser(JSON.parse(localStorage.getItem('user'))) // change the default displayed user back to Admin
            this.getUsers() // refresh list
          }
        }
      } catch (error) {
        // Handle error
        console.error('Error deleting user:', error)
        alert('An error occurred while deleting user. Please try again.')
      }
    },
    displayUser(user) {
      this.username = user.username
      this.email = user.email
      this.password = user.password

      if (this.username === 'Admin') {
        this.adminUser = true
      } else {
        this.adminUser = false
      }
    },
    async deleteUsers() {
      try {
        if (confirm('Are you sure you want to delete all users?')) {
          const response = await Api.delete('/users')
          if (response.status === 200) {
            localStorage.removeItem('user')
            window.dispatchEvent(new CustomEvent('localStorageChange')) // send event to trigger a change in header text
            this.$router.push('/')
          }
        }
      } catch (error) {
        // Handle error
        console.error('Error deleting users:', error)
        alert('An error occurred while deleting users. Please try again.')
      }
    }
  },
  mounted() {
    this.getUsers() // list users upon page load
  }
}
</script>

<style scoped>

@import '@/assets/userForm.css';

.accountPage{
    width: 100%;
    display: flex;
    min-height: 100vh; /* Ensure it fills the whole viewport */
    background: #F6F1E3;
}

.userView{
    padding-top: 50px;
    margin-top: 0px;
}

.accountButtons {
    width:100%;
    margin-left:0px;
    margin-top:15px;
}

.adminLeft {
    flex: 45%;
    background-color: #5CC0D9;
    height: 150vh;
    text-align: center;
    overflow-y: auto;
}

.adminRight {
    flex:55%;
    background-color: #F6F1E3;
    height: 100%;
    color: #0060A2;
    overflow-y: auto;
}

.adminView{
    width:70%;
    color: white;
}

.manageUsers{
    height: 70vh;
    overflow-y: auto;
}

.user-container {
    width: 70%;
    margin-top: 1%;
    padding:8px;
    border: none;
    border-radius: 3px;
    font-size:1em;
    font-family: arial;
    font-weight: bold;
    color: #0060A2;
    background-color:#ffffff;
}

.user-container:hover, .managementButtons:hover{ /* send colour when buttons are hovered over */
    background-color:#51afc7;
}
.user-container:active , .managementButtons:active{ /* add shadows when buttons are pressed */
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.managementButtons{
    font-size:1em;
    font-family: arial;
    font-weight: bold;
    color:white;
    background-color:#5CC0D9;
    padding:7px;
    border: none;
    border-radius: 3px;
}

.managementRow{
    display: flex;
    justify-content: space-between;
    width:70%;
    margin:auto;
    padding-bottom:7px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.276) ;
}

.user{
    width:100%;
    display: flex;
    height: 100%;
    overflow-y: auto;
}

@media screen and (max-width: 768px) {
    .user{
        display: block;
    }
    .leftView {
      padding-top: 10px;
    }
    .adminRight {
      padding-top: 10px;
    }
    .adminLeft {
      height: auto;
      padding-bottom: 25px;
    }
    .adminView{
      width: 90%;
    }
    .managementRow{
      width: 85%;
    }
    .user-container{
      width: 85%;
    }
}

</style>
