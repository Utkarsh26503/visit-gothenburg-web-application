<template>
  <b-navbar class="vgHeader">
    <!-- brand (Logo) -->
    <b-navbar-brand href="/">
      <img src="@/assets/logo.png" alt="site logo" class="vgLogo" />
    </b-navbar-brand>

    <!-- navbar items (links and buttons) -->
    <div class="nav-items">
      <router-link :to="{ path: '/attractions' }" class="header-options">ATTRACTIONS</router-link>
      <button v-on:pointermove="manageAccount()" v-on:click="accountRedirect()" class="header-options" id="account">
        {{ accountView }}
      </button>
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
  mounted() {
    this.manageAccount()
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
/* make navbar take full width and be responsive */
.vgHeader {
  width: 100%;
  background-color: #F6F1E3;
  box-shadow: 0px 0px 5px black;
  padding: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: auto; /* Adaptive height */
}

/* logo styling */
.vgLogo {
  width: 15vh; /* set an adaptive size */
  height: auto;
  max-width: 100%;
}

/* container for the links and buttons */
.nav-items {
  display: flex;
  align-items: center;
}

/* styling for navbar links */
.header-options {
  margin-left: 25px;
  color: #0060A2;
  font-size: 1.2em;
  font-family: Arial, sans-serif;
  font-weight: bold;
  background-color: transparent;
  border: none;
  height: auto;
  padding: 10px;
  text-decoration: none;
}

/* responsiveness: making elements smaller on phone screens n such */
@media (max-width: 992px) {
  .vgLogo {
    width: 10vh; /* 'large' */
  }
  .header-options {
    font-size: 1.1em;
    margin-left: 15px;
  }
}

@media (max-width: 768px) {
  .vgLogo {
    width: 8vh; /* medium */
  }
  .header-options {
    font-size: 1em;
    margin-left: 10px;
  }
}

@media (max-width: 576px) {
  .vgLogo {
    width: 6vh; /* small */
  }
  .header-options {
    font-size: 0.9em;
    margin-left: 8px;
  }
}
</style>
