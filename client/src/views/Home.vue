<template>
  <div class="homeBody">
    <b-container fluid>
      <div class="row justify-content-center align-items-center" style="height: 100vh;">
        <div class="col-12 text-center">
          <div class="homeText">Visit Gothenburg</div>
          <router-link :to="{ path: '/attractions' }">
            <button class="discoverButton">Discover The City</button>
          </router-link>
        </div>
      </div>
    </b-container>
  </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'home',
  data() {
    return {
      message: 'none',
      attractions: []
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
    getAttractions() {
      Api.get('/api/attractions')
        .then(response => {
          this.attractions = response
        }).catch(err => {
          console.error(err)
        })
    }
  }
}
</script>

<style>

body {
  overflow-x: hidden;
}

.btn_message {
  margin-bottom: 1em;
}

.homeBody {
  background-image:url("@/assets/test.png");
  width: 100vw;
  height: 100vh;
  background-repeat: no-repeat;
  background-size: cover;
  display: flex;
  padding: 0;
  overflow-y:auto;
}

.homeText{
  font-size:5em;
  font-family: georgia;
  text-shadow: 2px 2px 8px #025286 ;
  font-weight: bold;
  color:white;
  position: relative;
  align-self: center;
}

.discoverButton{
  font-size:1.2em;
  font-family: arial;
  font-weight: bold;
  color:white;
  background-color:#0060A2;
  border:none;
  border-radius: 30px;
  margin-top: 2vh;
  padding: 10px 3vw;
}

.discoverButton:active{
  background-color:#025286;
}

/* Media Queries for responsiveness */
@media (max-width: 768px) {
  .homeText {
    font-size: 3em; /* Smaller size for smaller screens */
  }

  .discoverButton {
    font-size: 1em; /* Smaller button size for smaller screens */
    padding: 8px 2vw; /* Adjusted padding */
  }
}

.discoverButton:active {
  background-color: #025286;
}

</style>
