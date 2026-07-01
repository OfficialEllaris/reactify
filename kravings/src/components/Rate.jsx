import { useState } from 'react';
import { useNavigate } from 'react-router';

export default function Rate() {
    const [rating, setRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = () => {
        if (rating > 0) {
            setSubmitted(true);
        }
    };

    if (submitted) {
        return (
            <div className="max-w-md mx-auto bg-base-100 p-8 rounded-box shadow-sm text-center mt-12 animate-fade-in">
                <div className="text-6xl mb-4">💖</div>
                <h2 className="text-3xl font-bold mb-4">Thank You!</h2>
                <p className="text-base-content/70 mb-8">We appreciate your feedback.</p>
                <button onClick={() => navigate('/')} className="btn btn-primary w-full">
                    Order Something Else
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto bg-base-100 p-8 rounded-box shadow-sm text-center mt-12">
            <h2 className="text-3xl font-bold mb-2">How was your food?</h2>
            <p className="text-base-content/70 mb-8">Tap a star to let us know!</p>

            <div className="rating rating-lg mb-8 gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                    <input
                        key={star}
                        type="radio"
                        name="food_rating"
                        className="mask mask-star-2 bg-orange-400"
                        onChange={() => setRating(star)}
                        checked={rating === star}
                    />
                ))}
            </div>

            <button
                onClick={handleSubmit}
                className="btn btn-primary w-full"
                disabled={rating === 0}
            >
                Submit Rating
            </button>
        </div>
    );
}