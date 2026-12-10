app.component("product-display", {
    props: {
        premium: {
            type: Boolean,
            required: true
        },
        cart: {
            type: Array,
            required: true
        }
    },

    emits: ["add-to-cart", "remove-from-cart"],

    template:
        `<div class="product-display">
            <h1 class="page-title">{{ brand + ' ' + product }}</h1>

            <section id="product" class="card">
                <div class="card-image">
                    <img :src="image" :alt="altText + ' - ' + currentOption.colorName" class="img-centre"
                        :class="{ 'grayed-out-img': !inStock }">
                    <span v-if="featured && inStock" class="sale-badge">Featured</span>
                    <p class="image-caption">{{ currentOption.colorName }}</p>
                </div>

                <div class="card-info">
                    <h2>{{ title }}</h2>

                    <p class="price">{{ formatPrice(price) }}</p>

                    <p class="description">
                        The {{ product }} {{ description }}.
                        To learn more visit the
                        <a :href="url" target="_blank" rel="noopener noreferrer">official Porsche 911 GT3 RS page</a>.
                    </p>

                    <div class="product-status">
                        <p class="status">
                            <strong v-if="inStock" class="in-stock">In Stock</strong>
                            <strong v-else class="out-of-stock">Out of Stock</strong>
                        </p>

                        <p v-show="inStock">
                            Available for a test drive at our showroom, with free delivery to your home!
                        </p>

                        <p v-if="inventory > 2">We have several {{ currentOption.colorName }} cars in our showroom.</p>
                        <p v-else-if="inventory <= 2 && inventory > 0" class="warning">
                            Hurry up, only {{ inventory }} {{ currentOption.colorName }} car(s) left!
                        </p>
                        <p v-else>The {{ currentOption.colorName }} GT3 RS is sold out.</p>

                        <p v-if="inventory > 0 && featured">This is our featured car of the month, book your test drive now!</p>
                    </div>

                    <h3 :style="styles">Available Colors</h3>

                    <div class="colors">
                        <div v-for="(option, index) in options" :key="option.id"
                            class="color-circle"
                            :class="{ active: index === selectedOption, 'sold-out': option.quantity === 0 }"
                            :style="{ backgroundColor: option.color }"
                            :title="option.colorName + ' (' + option.quantity + ' left)'"
                            @mouseover="updateOption(index)"
                            @click="updateOption(index)">
                        </div>
                    </div>

                    <div class="cart">
                        <span>{{ currentOption.colorName }} in cart: {{ cartCount }}</span>
                        <span>{{ total }}</span>
                    </div>

                    <p class="shipping">Delivery: {{ shipping }}</p>

                    <div class="buttons">
                        <button class="button" @click="addToCart" :disabled="!inStock || cartCount >= inventory"
                            :class="[!inStock || cartCount >= inventory ? 'disabled-btn' : '']">
                            Add to Cart
                        </button>
                        <button class="button button-outline" @click="removeFromCart" :disabled="cartCount <= 0"
                            :class="[cartCount <= 0 ? 'disabled-btn' : '']">
                            Remove
                        </button>
                    </div>
                </div>
            </section>

            <section class="features">
                <h3 :style="styles">Features</h3>
                <ul>
                    <li v-for="feature in features" :key="feature">{{ feature }}</li>
                </ul>
            </section>

            <review-list v-if="reviews.length" :reviews="reviews"></review-list>
            <review-form @review-submitted="addReview"></review-form>
        </div>`,

    data() {
        return {
            brand: "Porsche",
            product: "911 GT3 RS",
            description: "is powered by a naturally aspirated 4.0-litre flat-six engine that revs up to 9,000 rpm",

            image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/2024_911_GT3_RS_%2853536704621%29.jpg/1280px-2024_911_GT3_RS_%2853536704621%29.jpg",
            altText: "Porsche 911 GT3 RS",
            url: "https://www.porsche.com/usa/models/911/911-gt3-rs/",

            featured: true,

            features: [
                "518 hp naturally aspirated flat-six",
                "0-60 mph in 3.0 seconds",
                "184 mph top track speed",
                "7-speed PDK transmission",
                "Active aerodynamics with DRS"
            ],

            selectedOption: 0,
            options: [
                { id: 3010, colorName: "Guards Red",   color: "#c8102e", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/2024_911_GT3_RS_%2853536704621%29.jpg/1280px-2024_911_GT3_RS_%2853536704621%29.jpg", quantity: 3 },
                { id: 3020, colorName: "Python Green", color: "#3fbf3f", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Porsche_911_GT3_RS_%282023%29.jpg/1280px-Porsche_911_GT3_RS_%282023%29.jpg", quantity: 1 },
                { id: 3030, colorName: "Racing Yellow", color: "#e8c21c", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Porsche_992_GT3_RS_DSC_9055.jpg/1280px-Porsche_992_GT3_RS_DSC_9055.jpg", quantity: 2 },
                { id: 3040, colorName: "White",        color: "#f4f4f4", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/2023_White_Porsche_911_GT3_RS_SCD_24.jpg/1280px-2023_White_Porsche_911_GT3_RS_SCD_24.jpg", quantity: 4 }
            ],

            price: 241300,
            reviews: [],

            styles: {
                color: "#d5001c",
                letterSpacing: "2px",
                textTransform: "uppercase"
            }
        };
    },

    methods: {
        addToCart() {
            if (this.cartCount < this.inventory) {
                this.$emit("add-to-cart", this.currentOption.id);
            }
        },
        removeFromCart() {
            if (this.cartCount >= 1) {
                this.$emit("remove-from-cart", this.currentOption.id);
            }
        },
        updateOption(index) {
            this.selectedOption = index;
            this.image = this.options[index].image;
        },
        formatPrice(value) {
            return "$" + value.toLocaleString("en-US");
        },
        addReview(review) {
            this.reviews.push(review);
        }
    },

    computed: {
        title() {
            return this.brand + " " + this.product;
        },
        currentOption() {
            return this.options[this.selectedOption];
        },
        inventory() {
            return this.currentOption.quantity;
        },
        inStock() {
            return this.inventory > 0;
        },
        cartCount() {
            return this.cart.filter(id => id === this.currentOption.id).length;
        },
        total() {
            return this.formatPrice(this.cart.length * this.price);
        },
        shipping() {
            if (this.premium) {
                return "Free";
            }
            return this.formatPrice(2500);
        }
    }
});
