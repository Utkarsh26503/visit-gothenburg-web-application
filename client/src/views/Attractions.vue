<template>
  <div class="attractions-page">
    <b-container fluid>
      <div class="header-container row">
        <!-- Title in the center -->
        <div class="col-12 d-flex justify-content-center mb-2 mb-md-3">
          <h1 class="attractions-title">Attractions</h1>
        </div>

        <!-- Buttons aligned under the title -->
        <div class="col-12 d-flex justify-content-between">
          <button
            v-if="isAdmin"
            id="del-all-button"
            @click="deleteAllAttractions"> Delete All Attractions
          </button>

          <button
            v-if="isAdmin"
            id="create-attraction-button"
            @click="showCreateModal = true"> Create New Attraction
          </button>
        </div>
      </div>

      <!-- list attractions -->
      <div class="attractions-list row">
        <p v-if="attractions.length === 0">No attractions available.</p>
        <div
            v-for="attraction in attractions"
            :key="attraction._id"
            class="col-12 col-sm-6 col-lg-4 mb-4 d-flex justify-content-center">
            <router-link
            :to="{ name: 'attraction-details', params: { id: attraction._id } }"
            class="attraction-box">
            <div class="attraction-content">
              <h2 class="attraction-name">{{ attraction.attractionName }}</h2>
              <p class="attraction-rating">☆ {{ attraction.avgRating || 'No rating yet' }}</p>
            </div>
          </router-link>
        </div>
      </div>
    </b-container>

    <!-- Modal for creating a new attraction (visible only for admin) -->
    <b-modal v-model="showCreateModal" title="Create New Attraction" hide-footer>
      <form @submit.prevent="createAttraction">
        <div class="form-group">
          <label for="name">Attraction Name</label>
          <input type="text" v-model="newAttraction.name" id="name" required class="form-control" />
        </div>
        <div class="form-group">
          <label for="description">Description</label>
          <textarea v-model="newAttraction.description" id="description" required class="form-control"></textarea>
        </div>
        <div class="form-group">
          <label for="location">Location</label>
          <input type="text" v-model="newAttraction.location" id="location" required class="form-control" />
        </div>
        <div class="form-group">
          <button type="submit" class="btn btn-primary">Create Attraction</button>
          <button type="button" class="btn btn-secondary" @click="showCreateModal = false">Cancel</button>
        </div>
      </form>
    </b-modal>

  </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  name: 'attractions',
  data() {
    return {
      attractions: [], // List of attractions
      showCreateModal: false, // Controls the visibility of the create modal
      newAttraction: {
        name: '',
        description: '',
        location: ''
      },
      isAdmin: false // Tracks whether the logged-in user is admin
    }
  },
  methods: {
    getAttractions() {
      Api.get('/attractions')
        .then(response => {
          this.attractions = response.data // Store the data array
          // Fetch reviews for each attraction to get avgRating
          this.attractions.forEach(attraction => {
            this.getReviews(attraction._id)
          })
        })
        .catch(err => {
          console.error(err)
        })
    },

    deleteAllAttractions() {
      if (confirm('Are you sure you want to delete all attractions?')) {
        Api.delete('/attractions')
          .then(() => {
            this.attractions = [] // Clear the local list of attractions
            console.log('All attractions have been deleted')
          })
          .catch(err => {
            console.error('Error deleting attractions:', err)
          })
      }
    },

    createAttraction() {
      Api.post('/attractions', {
        attractionName: this.newAttraction.name,
        description: this.newAttraction.description,
        location: this.newAttraction.location
      })
        .then(() => {
          this.getAttractions() // Refresh the list after creating
          this.showCreateModal = false // Hide the modal
          this.newAttraction = { name: '', description: '', location: '' } // Reset the form
        })
        .catch(err => {
          console.error('Error creating attraction:', err)
        })
    },

    getReviews(attractionId) {
      Api.get(`/attractions/${attractionId}/reviews`)
        .then(response => {
          const reviews = response.data
          const attraction = this.attractions.find(attraction => attraction._id === attractionId)
          if (attraction) {
            if (reviews.length > 0) {
              const totalStars = reviews.reduce((sum, review) => sum + review.stars, 0)
              attraction.avgRating = (totalStars / reviews.length).toFixed(1)
            } else {
              attraction.avgRating = 'No rating yet'
            }
          }
        })
        .catch(err => {
          console.error('Error fetching reviews:', err)
        })
    },

    checkIfAdmin() { // Checks if logged in User is Admin
      const user = JSON.parse(localStorage.getItem('user'))
      if (user && user.username === 'Admin') {
        this.isAdmin = true
      }
    }
  },
  mounted() {
    this.getAttractions() // Fetch attractions when the component is mounted
    this.checkIfAdmin() // Check if the user is an admin on mount
  }
}
</script>

<style>

  .attractions-page {
    background-color: #f6f1e3;
    min-height: 100vh; /* full page coverage */
    overflow-y: auto;
  }

  .header-container {
    align-items: center;
    margin-bottom: 20px;
  }

  .header-container .col-12 {
    display: flex;
    justify-content: center;
    margin-bottom: 15px;
  }

  .attractions-title {
    font-size: 3em;
    color: #006aa7;
    text-align: center; /* center the title */
    margin-top: 5px;
  }

  #del-all-button, #create-attraction-button {
    background-color: #006aa7;
    color: #f6f1e3;
    border: none;
    padding: 10px;
    border-radius: 10px;
  }

  #del-all-button {
    background-color: #b12f2f;
  }

  #del-all-button:hover {
    background-color: #8b1a1a;
  }

  #create-attraction-button:hover {
    background-color: #055380;
  }

  #del-all-button:active, #create-attraction-button:active {
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  }

  .form-group {
    margin-bottom: 20px; /* Adds vertical space between form groups */
    padding: 5px;       /* Adds padding inside each form group */
    color:#006aa7;
    font-weight: 600;
  }

  /* Add space between the Create and Cancel buttons inside the modal */
  .modal-body .btn + .btn {
      margin-left: 15px; /* Adds space between the buttons */
  }

  .modal-body {
    background-color: #f6f1e3; /* Beige background */
  }

  .modal-footer .btn-primary {
    margin-right: 15px; /* Adds space between the buttons */
  }

  .attractions-list {
    display: flex; /* flexbox for layout */
    flex-wrap: wrap;
    justify-content: center;
  }

  .attraction-box {
    background-color: #006aa7; /* blue background */
    color: white; /* text color */
    padding: 20px; /* padding inside box */
    width: 100%; /* full width of box */
    height: 275px; /* fixed height for boxes */
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2); /* shadow */
    transition: transform 0.2s; /* hover effect */
    display: flex; /* flexbox to center content */
    flex-direction: column; /* stack content vertically */
    justify-content: center; /* center vertically */
    align-items: center; /* center horizontally */
    text-align: center; /* ensure text is centered */
    text-decoration: none;
  }

  .attraction-content {
    display: flex; /* flexbox to center text */
    flex-direction: column; /* stack content vertically */
    justify-content: center; /* vertically center content */
    align-items: center; /* horizontally center content */
    width: 100%; /* make sure content takes up full width */
    height: 100%; /* make sure content takes up full height */
    text-align: center; /* ensure text is centered */
  }

  .attraction-box:hover {
    transform: scale(1.05); /* hover effect */
    text-decoration: none;
    color: white;
  }

  .attraction-content {
    flex-grow: 1; /* allows the content to grow */
  }

  .attraction-name {
    font-size: 2.1em;
    margin: 0; /* remove default margin */
  }

  .attraction-rating {
    font-size: 1.5em;
    margin: 0; /* remove default margin */
  }

  @media (min-width: 768px) {
    #del-all-button, #create-attraction-button {
      max-width: 45%; /* Buttons take 45% of the width each on larger screens */
    }
  }
</style>
