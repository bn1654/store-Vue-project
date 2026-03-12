<template>
  <div class="home">
    <div class="menu">
      <div class="menu-buttons">
        <template v-if="!isAuth">
          <button @click="goLogin">Авторизация</button>
          <button @click="goRegister">Регистрация</button>
        </template>
        <template v-else>
          <button @click="logout">Выход</button>
        </template>
      </div>
      </div>
      </div>

        <h1>Каталог товаров</h1>
</template>

<script>

export default {
  data() {
    return {
      products: []
    };
  },
  computed: {
    isAuth() {
      return this.$store.getters.isAuthenticated;
    },
  },
  methods: {
    goLogin() {
      this.$router.push("/login");
    },
    goRegister() {
      this.$router.push("/register");
    },
    logout() {
      this.$store.dispatch("LOGOUT_REQUEST")
        .then(() => {
          this.$router.push("/");
        });
    },
  }
}
</script>
