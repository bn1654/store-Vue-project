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

        <div class="products">
          <div class="product" v-for="product in limitedProducts" :key="product.id">
            <img :src="`http://lifestealer86.ru/${product.image}`" class="product-image" />
            <h3>{{ product.name }}</h3>
            <p class="description">{{ product.description }}</p>
            <div class="product-bottom">
              <p class="price">{{ product.price }} ₽</p>
            </div>
        </div>
      </div>
</template>

<script>

import { getProducts } from "@/utils/api";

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
     limitedProducts() {
      console.log(this.products[0])
      return this.products.slice(0, 9);
    }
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
  },
  mounted() {
    getProducts()
      .then((data) => {
        this.products = data;
      })
      .catch(() => {
        this.products = [];
      });
  },
}
</script>
