<template>
    <div class="messages" v-if="added">
        <div v-if="error">
        {{ error }}
        </div>
    <button @click="added = !added; error=null">ОК</button>
    </div>

    <div class="cart">
        <h1>Корзина</h1>

        <div v-if="cartItems.length > 0">
            <div class="cart-item" v-for="group in groupedCart" :key="group.product_id">
                <h3>{{ group.name }}</h3>
                <p>{{ group.description }}</p>
                <p class="price">{{ group.price }} ₽ x {{ group.quantity }} = {{ group.total }} ₽</p>

                <div class="controls">
                    <button @click="increaseQuantity(group)">+</button>
                    <button @click="decreaseQuantity(group)">-</button>
                    <button @click="removeItem(group)" class="delete">Удалить</button>
                </div>
            </div>

            <div class="summary">
                <h3>Итого: {{ cartTotal }} ₽</h3>
                <button @click="checkout" class="checkout">Заказать</button>
            </div>
        </div>

        <p v-else class="empty">Корзина пуста</p>

        <hr />

        <button @click="goHome">Назад</button>
    </div>
</template>

<script>
import { getCart, addToCart, removeFromCart, createOrder } from "@/utils/api";

export default {
    data() {
        return {
            cartItems: [],
            added: false,
            error: null
        };
    },
    computed: {
        groupedCart() {
            const groups = {};
            this.cartItems.forEach((item) => {
                if (!groups[item.product_id]) {
                    groups[item.product_id] = {
                        product_id: item.product_id,
                        id: item.id,
                        name: item.name,
                        description: item.description,
                        price: item.price,
                        quantity: 0,
                        total: 0
                    };
                }
                groups[item.product_id].quantity++;
                groups[item.product_id].total = groups[item.product_id].quantity * groups[item.product_id].price;
                groups[item.product_id].ids = groups[item.product_id].ids || [];
                groups[item.product_id].ids.push(item.id);
            });
            return Object.values(groups);
        },
        cartTotal() {
            return this.groupedCart.reduce((sum, item) => sum + item.total, 0);
        }
    },
    mounted() {
        this.loadCart();
    },
    methods: {
        loadCart() {
            getCart()
                .then((data) => {
                    this.cartItems = data;
                })
                .catch(() => {
                    this.cartItems = [];
                });
        },
        increaseQuantity(group) {
            addToCart(group.product_id)
                .then(() => {
                    this.loadCart();
                })
                .catch(() => {
                    this.error = "Не удалось добавить товар";
                    this.added = true;
                });
        },
        decreaseQuantity(group) {
            if (group.quantity > 1) {
                removeFromCart(group.ids[0])
                    .then(() => {
                        this.loadCart();
                    })
                    .catch(() => {
                        this.error = "Не удалось удалить товар";
                        this.added = true;
                    });
            }
        },
        removeItem(group) {
            const promises = group.ids.map((id) => removeFromCart(id));
            Promise.all(promises)
                .then(() => {
                    this.loadCart();
                })
                .catch(() => {
                    this.error = "Не удалось удалить товар";
                    this.added = true;
                });
        },
        checkout() {
            createOrder()
                .then(() => {
                    this.$router.push("/orders");
                })
                .catch((err) => {
                    if (err && err.error && err.error.message) {
                        this.error = err.error.message;
                        this.added = true;;
                    } else {
                        this.error = "Не удалось оформить заказ";
                        this.added = true;;
                    }
                });
        },
        goHome() {
            this.$router.push("/");
        }
    }
};
</script>