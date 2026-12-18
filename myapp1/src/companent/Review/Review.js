import "./Review.css";

export default function Review({ review }) {
    return (
        <section className="review">
            <h2 className="review__title">Feedback about the cinema</h2>
            <div className="review__list">
                <p>{review.comment}</p>
                <p>{review.star}</p>
                <p>{review.username}</p>
            </div>
        </section>
    )
} 