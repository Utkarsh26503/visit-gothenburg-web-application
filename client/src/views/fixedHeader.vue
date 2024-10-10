<template>
    <b-navbar class="vgHeader">
        <b-navbar-brand class="logo" href="/">
            <img src="@/assets/logo.png" alt="site logo" class="vgLogo" />
        </b-navbar-brand>
        <div>
            <router-link :to="{ path: '/attractions' }"> <button class="header-options"> ATTRACTIONS </button></router-link>
            <button v-on:pointermove="manageAccount()" v-on:click="accountRedirect()" class="header-options" id="account"> {{ accountView }}</button>
        </div>
    </b-navbar>
</template>

<script>

export default {
  name: 'login',
  data() {
    return {
      accountView: 'LOG IN'
    }
  },
  methods: {
    manageAccount() {
      if (localStorage.getItem('user') !== null) {
        this.accountView = 'MY PAGE'
      } else {
        this.accountView = 'LOG IN'
      }
    },
    accountRedirect() {
      if (localStorage.getItem('user') !== null) {
        if (JSON.parse(localStorage.getItem('user')).isAdmin) {
          this.$router.push('/admin')
        } else {
          this.$router.push('/user')
        }
      } else {
        this.$router.push('/login')
      }
    }
  }
}

</script>

<style>

.navbar-brand > img {
   width: 18vh;
}

.vgHeader {
   height: 12vh;
   background-color: #F6F1E3;
   box-shadow: 0px 0px 5px black;
}

.header-options{
    margin-left: 25px;
    height: 5em;
    border: none;
    color: #0060A2;
    font-size:1.3em;
    font-family:Verdana, Geneva, Tahoma, sans-serif ;
    font-weight: bold;
    background-color: transparent;
}

</style>
