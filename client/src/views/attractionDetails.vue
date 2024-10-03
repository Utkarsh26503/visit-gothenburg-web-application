<template>
  <div class="attraction-details-page">
    <div class="image-container">
      <!-- empty div for potential image -->
    </div>
    <div class="text-container">
      <h1 class="attraction-title">{{ attraction.attractionName }}</h1>
      <p class="location">{{ attraction.location }}</p>
      <p class="rating">☆ {{ attraction.avgRating }}</p>
      <p class="description">{{ attraction.description }}</p>
      <button class="write-review-button">WRITE REVIEW</button>
    </div>
  </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'AttractionDetails',
  data() {
    return {
      attraction: {} // initialize as an empty object
    }
  },
  methods: {
    getAttractionDetails() {
      const attractionId = this.$route.params.id // get the id from route
      Api.get(`/attractions/${attractionId}`)
        .then(response => {
          this.attraction = response.data // store the fetched attraction details
        })
        .catch(err => {
          console.error(err)
        })
    }
  },
  mounted() {
    this.getAttractionDetails() // fetch attraction details when the component is mounted
  }
}
</script>

<style>
.attraction-details-page {
  display: flex; /* use flexbox to align items side by side */
  padding: 20px;
  height: 100vh; /* full page coverage */
  background-color: #f6f1e3; /* set background color */
}

.image-container {
  flex: 1; /* takes half the page */
  background-color: #e0e0e0; /* placeholder background color */
  height: 100%; /* height */
}

.text-container {
  flex: 1; /* takes half the page */
  display: flex;
  flex-direction: column;
  justify-content: left; /* aligns text vertically in the center */
  padding: 20px; /* add padding for spacing */
}

.attraction-title {
  font-size: 4em;
  margin-bottom: 5px; /* space below the title */
  color: #006aa7;
  font-weight: 500;
  text-align: left;
}

.rating, .location, .description {
  margin: 5px 0; /* space between text elements */
  color: #006aa7;
  text-align: left;
  font-size: 1.2em;
}

.write-review-button {
  margin-top: 20px; /* space above the button */
  padding: 10px 20px; /* padding for button */
  background-color: #60cbe4;
  color: #f6f1e3;
  border: none;
  border-radius: 35px; /* rounded corners */
  cursor: pointer; /* pointer on hover */
  font-weight: bold;
  width: 275px;
  height: 60px;
  font-size: 1.5em;
}

.write-review-button:hover {
  background-color: #0056b3; /* darker shade on hover */
}
</style>
