<template>
    <b-navbar class="vgHeader">
        <b-navbar-brand class="logo" href="/">
            <img src="@/assets/logo.png" alt="site logo" class="vgLogo" />
        </b-navbar-brand>
        <div>
            <router-link :to="{ path: '/attractions' }"> <button class="header-options"> ATTRACTIONS </button></router-link>
            <button id="userRedirect" class="header-options"> MY PAGE </button>
        </div>
    </b-navbar>
</template>

<style>

.navbar-brand > img {
   width: 160px;
}

.vgHeader {
   max-height: 2%;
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
