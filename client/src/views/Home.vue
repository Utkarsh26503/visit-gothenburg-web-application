<template>
  <div class="homeBody">
    <b-container fluid>
      <div>
        <div class="homeText">Visit Gothenburg</div>
        <router-link :to="{ path: '/attractions' }"><button class="discoverButton">Discover The City</button></router-link>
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
.btn_message {
  margin-bottom: 1em;
}

.homeBody {
  background-image:url("@/assets/test.png");
  width: 100vw;
  height: 88vh;
  background-repeat: no-repeat;
  background-size:100% 100%;
  display: flex;
  padding: auto;
  padding-top: 28vh;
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
  padding: 10px;
  padding-left:3vw ;
  padding-right: 3vw ;
}

.discoverButton:active{
  background-color:#025286;
}

</style>
