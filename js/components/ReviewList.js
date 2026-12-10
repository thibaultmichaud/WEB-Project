app.component("review-list", {
    props: {
        reviews: {
            type: Array,
            required: true
        }
    },

    template:
        `<div class="review-container">
            <h3>Reviews</h3>
            <ul>
                <li v-for="(review, index) in reviews" :key="index">
                    <p class="review-head">
                        <strong>{{ review.name }}</strong>
                        <span class="stars">{{ '★'.repeat(review.rating) }}</span>
                    </p>
                    <p>"{{ review.review }}"</p>
                    <p class="review-recommend">Recommends this car: {{ review.recommend }}</p>
                </li>
            </ul>
        </div>`
});
