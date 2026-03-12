<template>
    <div class="orders">
        <h1>Мои заказы</h1>

        <div class="actions">
            <button @click="createNewOrder">Создать заказ</button>
            <button @click="goHome">Назад</button>
        </div>

        <p v-if="error" class="error">{{ error }}</p>

        <div v-if="orders.length > 0" class="order-list">
            <div class="order" v-for="order in orders" :key="order.id">
                <h3>Заказ #{{ order.id }}</h3>
                <p>Товары: {{ order.products.join(', ') }}</p>
                <p>Сумма: {{ order.order_price }} ₽</p>
            </div>
        </div>

        <p v-else class="no-orders">Заказов нет</p>
    </div>
</template>

<script>
import { getOrders, createOrder } from "@/utils/api";

export default {
    data() {
        return {
            orders: [],
            error: ""
        };
    },
    mounted() {
        this.loadOrders();
    },
    methods: {
        loadOrders() {
            getOrders()
                .then((data) => {
                    this.orders = data;
                })
                .catch(() => {
                    this.orders = [];
                });
        },
        createNewOrder() {
            this.error = "";
            createOrder()
                .then(() => {
                    this.loadOrders();
                })
                .catch((err) => {
                    if (err && err.error && err.error.message) {
                        if (err.error.message === "Cart is empty") {
                            this.error = "Корзина пуста";
                        } else {
                            this.error = err.error.message;
                        }
                    } else {
                        this.error = "Не удалось создать заказ";
                    }
                });
        },
        goHome() {
            this.$router.push("/");
        }
    }
};
</script>