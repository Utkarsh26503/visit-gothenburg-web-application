# Backend and Frontend Template

Latest version: https://git.chalmers.se/courses/dit342/group-00-web

This template refers to itself as `group-00-web`. In your project, use your group number in place of `00`.

## Project Structure

| File        | Purpose           | What you do?  |
| ------------- | ------------- | ----- |
| `server/` | Backend server code | All your server code |
| [server/README.md](server/README.md) | Everything about the server | **READ ME** carefully! |
| `client/` | Frontend client code | All your client code |
| [client/README.md](client/README.md) | Everything about the client | **READ ME** carefully! |
| [docs/LOCAL_DEPLOYMENT.md](docs/LOCAL_DEPLOYMENT.md) | Local production deployment | Deploy your app local in production mode |

## Requirements

The version numbers in brackets indicate the tested versions but feel free to use more recent versions.
You can also use alternative tools if you know how to configure them (e.g., Firefox instead of Chrome).

* [Git](https://git-scm.com/) (v2) => [installation instructions](https://www.atlassian.com/git/tutorials/install-git)
  * [Add your Git username and set your email](https://docs.gitlab.com/ce/gitlab-basics/start-using-git.html#add-your-git-username-and-set-your-email)
    * `git config --global user.name "YOUR_USERNAME"` => check `git config --global user.name`
    * `git config --global user.email "email@example.com"` => check `git config --global user.email`
  * > **Windows users**: We recommend to use the [Git Bash](https://www.atlassian.com/git/tutorials/git-bash) shell from your Git installation or the Bash shell from the [Windows Subsystem for Linux](https://docs.microsoft.com/en-us/windows/wsl/install-win10) to run all shell commands for this project.
* [Chalmers GitLab](https://git.chalmers.se/) => Login with your **Chalmers CID** choosing "Sign in with" **Chalmers Login**. (contact [support@chalmers.se](mailto:support@chalmers.se) if you don't have one)
  * DIT342 course group: https://git.chalmers.se/courses/dit342
  * [Setup SSH key with Gitlab](https://docs.gitlab.com/ee/ssh/)
    * Create an SSH key pair `ssh-keygen -t ed25519 -C "email@example.com"` (skip if you already have one)
    * Add your public SSH key to your Gitlab profile under https://git.chalmers.se/profile/keys
    * Make sure the email you use to commit is registered under https://git.chalmers.se/profile/emails
  * Checkout the [Backend-Frontend](https://git.chalmers.se/courses/dit342/group-00-web) template `git clone git@git.chalmers.se:courses/dit342/group-00-web.git`
* [Server Requirements](./server/README.md#Requirements)
* [Client Requirements](./client/README.md#Requirements)

## Getting started

```bash
# Clone repository
git clone git@git.chalmers.se:courses/dit342/group-00-web.git

# Change into the directory
cd group-00-web

# Setup backend
cd server && npm install
npm run dev

# Setup frontend
cd client && npm install
npm run serve
```

> Check out the detailed instructions for [backend](./server/README.md) and [frontend](./client/README.md).

## Visual Studio Code (VSCode)

Open the `server` and `client` in separate VSCode workspaces or open the combined [backend-frontend.code-workspace](./backend-frontend.code-workspace). Otherwise, workspace-specific settings don't work properly.

## System Definition (MS0)

### Purpose

Visit Gothenburg is a tourist guide platform designed for tourists who plan to or have visited Gothenburg. It allows users to discover local attractions, read and leave reviews with star ratings, and engage with other users by commenting on reviews. Only logged-in users can access the full functionality of the site, including writing reviews and comments. The system aims to enhance the tourist experience by providing detailed information and user-generated content about Gothenburg's landmarks, museums, restaurants, and other attractions.


## Pages


### Home 
The Home page works as an intro page to the VG site, featuring some of the most popular attractions in Gothenburg. Users can navigate to other sections of the site, such as logging in, registering, or browsing all attractions. 

### Login
The Login page provides fields for users to enter their credentials (username and password) to access their accounts. A link to the registration page is provided for new users who need to create an account.

### Registration
The Registration page allows new users to create an account by entering a unique username, email, and password. Once registered, users can log in to access the full features of the site.

### Attraction Listing
The Attraction Listing page displays a list of all attractions in Gothenburg, along with their average star ratings. Users can browse through attractions, filter them by type or rating, and click on individual attractions to view more details.

### Attraction Detail
The Attraction Detail page shows detailed information about a selected attraction, including a description, type (e.g., landmark, museum), and the average star rating. Users can read reviews, submit their own reviews, and comment on existing reviews if they are logged in.

### User Profile
The User Profile page allows logged-in users to view and manage their account details, including editing their profile information and viewing a list of reviews they have written. Users can also log out from this page.

### Review Submission/Edit
The Review Submission/Edit page provides a form for users to write a new review or edit an existing one for a specific attraction. The form includes fields for a textual description and a star rating. Users can submit or cancel their review.

### Comment Submission/Edit
The Comment Submission/Edit page allows users to write or edit comments on a review. This page pops up only when the user is interacting with a specific review. Users can submit or cancel their comments.


### Entity-Relationship (ER) Diagram

![ER Diagram](./images/er_diagram.png) 

## Teaser (MS3)

![Teaser](./images/teaser.png)
