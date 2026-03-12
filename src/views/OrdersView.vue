<template>
    <div :class="{'messages-success': !error, 'messages-error': !!error}" v-if="added">
        <div v-if="error">
        {{ error }}
        </div>
        <button @click="added = !added; error=null">ОК</button>
    </div>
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


<style>

.messages-success {
  display: flex;
  justify-content: space-between;
  padding: 5px;
  position: fixed;
  left: 25vw;
  top: -5px;
  background-color: #98ff98;
  border: 2px, solid;
  border-color: #08b908;
  border-bottom-right-radius: 10px;
  border-bottom-left-radius: 10px;
  width: 50%;
}

.messages-success button {
  background-color: #6cff6c;
  border: 2px, solid;
  border-color: #08b908;
  border-radius: 2px;
}

.messages-success button:hover {
  background-color: #05ed05;
}

.messages-error {
  display: flex;
  justify-content: space-between;
  padding: 5px;
  position: fixed;
  left: 25vw;
  top: -5px;
  background-color: #ff9898;
  border: 2px, solid;
  border-color: #b90808;
  border-bottom-right-radius: 10px;
  border-bottom-left-radius: 10px;
  width: 50%;
}

.messages-error button {
  background-color: #ff6c6c;
  border: 2px, solid;
  border-color: #b90808;
  border-radius: 2px;
}

.messages-error button:hover {
  background-color: #ed0505;
}

.orders {
    width: 600px;
    margin: 50px auto;
    padding: 20px;
    border: 1px solid black;
    border-radius: 10px;
    background: white;
}

.orders h1 {
    text-align: center;
    margin-bottom: 20px;
}

.actions {
    margin-bottom: 20px;
    text-align: center;
}

.actions button {
    margin: 5px;
    padding: 8px 16px;
    border: 1px solid black;
    border-radius: 5px;
    cursor: pointer;
    background: #d1effd;
}

.actions button:hover {
    background: #73c1e3;
}

.order {
    border: 1px solid black;
    padding: 15px;
    margin: 10px 0;
    border-radius: 5px;
}

.order h3 {
    margin: 0 0 10px 0;
}

.order p {
    margin: 5px 0;
}

.error {
    color: red;
    margin: 10px 0;
    text-align: center;
    font-weight: bold;
}

.no-orders {
    color: #666;
    font-style: italic;
    text-align: center;
    padding: 20px;
}
</style>