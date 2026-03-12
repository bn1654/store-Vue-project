<template>
  <div class="messages" v-if="added">
    <div v-if="error">
      {{ error }}
    </div>
    <div v-else>
    Успешно добавлено в корзину!
    </div>
  <button @click="added = !added; error=null">ОК</button>
  </div>
  <div class="home">
    <div class="menu">
      <div class="menu-buttons">
        <template v-if="!isAuth">
          <button @click="goLogin">Авторизация</button>
          <button @click="goRegister">Регистрация</button>
        </template>
        <template v-else>
          <button @click="goCart">Корзина</button>
          <button @click="goOrders">Мои заказы</button>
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
              <button v-if="isAuth" @click="addtoCart(product.id)">Добавить в корзину</button>
            </div>
        </div>
      </div>
</template>

<script>

import { getProducts, addToCart } from "@/utils/api";

export default {
  data() {
    return {
      products: [],
      added: false,
      error: null
    };
  },
  computed: {
    isAuth() {
      return this.$store.getters.isAuthenticated;
    },
     limitedProducts() {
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
    addtoCart(id) {
      addToCart(id)
        .then(() => {
          this.added = true;
        })
        .catch(() => {
          this.error = "Не удалось добавить в корзину";
          this.added = true;
        });
    },
    goCart() {
      this.$router.push("/cart");
    },
    goOrders() {
      this.$router.push("/orders");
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
