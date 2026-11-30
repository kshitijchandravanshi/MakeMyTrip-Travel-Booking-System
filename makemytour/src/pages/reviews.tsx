
import { useState } from "react";

type Review = {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
  photo?: string;
};

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      name: "Rahul Sharma",
      rating: 5,
      comment: "Amazing travel experience! Booking was very easy.",
      date: "2026-10-20",
      helpful: 12,
    },
    {
      id: 2,
      name: "Priya Patil",
      rating: 4,
      comment: "Good service and smooth booking experience.",
      date: "2026-10-22",
      helpful: 8,
    },
    {
      id: 3,
      name: "Amit Verma",
      rating: 3,
      comment: "Good experience. Service can be improved.",
      date: "2026-10-25",
      helpful: 3,
    },
  ]);

  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [photo, setPhoto] = useState("");
  const [sort, setSort] = useState("latest");

  const average =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) /
        reviews.length
      : 0;

  const submitReview = () => {
    if (!name.trim() || !comment.trim()) {
      alert("Please enter your name and review.");
      return;
    }

    const newReview: Review = {
      id: Date.now(),
      name,
      rating,
      comment,
      date: new Date().toISOString().split("T")[0],
      helpful: 0,
      photo: photo || undefined,
    };

    setReviews((previous) => [newReview, ...previous]);

    setName("");
    setRating(5);
    setComment("");
    setPhoto("");

    alert("Review submitted successfully!");
  };

  const markHelpful = (id: number) => {
    setReviews((previous) =>
      previous.map((review) =>
        review.id === id
          ? { ...review, helpful: review.helpful + 1 }
          : review
      )
    );
  };
  const sortedReviews = [...reviews].sort((a, b) => {
    if (sort === "highest") return b.rating - a.rating;
    if (sort === "lowest") return a.rating - b.rating;
    return b.date.localeCompare(a.date);
  });

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              ⭐ Tripora Reviews
            </h1>
            <p className="text-gray-600 mt-2">
              Share your travel experience with us.
            </p>
          </div>

          <button
            onClick={() => (window.location.href = "/")}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            Home
          </button>
        </div>

        {/* Rating Summary */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-xl font-bold mb-3">
            Customer Ratings
          </h2>

          <div className="flex items-center gap-4">
            <span className="text-5xl font-bold text-yellow-500">
              {average.toFixed(1)}
            </span>

            <div>
              <div className="text-yellow-500 text-2xl">
                {"★".repeat(Math.round(average))}
                {"☆".repeat(5 - Math.round(average))}
              </div>

              <p className="text-gray-500 text-sm">
                Based on {reviews.length} reviews
              </p>
            </div>
          </div>
        </div>

        {/* Write Review */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-xl font-bold mb-5">
            Write Your Review
          </h2>

          <label className="block font-medium mb-2">
            Your Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full border rounded-lg p-3 mb-4"
          />

          <label className="block font-medium mb-2">
            Select Rating
          </label>

          <div className="flex gap-2 text-3xl mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onClick={() => setRating(star)}
                className={
                  star <= rating
                    ? "text-yellow-400"
                    : "text-gray-300"
                }
              >
                ★
              </button>
            ))}
          </div>

          <label className="block font-medium mb-2">
            Your Experience
          </label>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your review..."
            rows={4}
            className="w-full border rounded-lg p-3 mb-4"
          />

          <label className="block font-medium mb-2">
            Upload Photo (Optional)
          </label>

          <input
            type="file"
            accept="image/*"
            className="mb-4 block"
            onChange={(e) => {
              const file = e.target.files?.[0];

              if (file) {
                setPhoto(URL.createObjectURL(file));
              }
            }}
          />

          {photo && (
            <img
              src={photo}
              alt="Review preview"
              className="w-32 h-32 object-cover rounded-lg mb-4"
            />
          )}

          <button
            onClick={submitReview}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Submit Review
          </button>
        </div>

        {/* Review List */}
        <div className="flex flex-col sm:flex-row justify-between gap-3 mb-5">
          <h2 className="text-2xl font-bold text-gray-900">
            Customer Reviews
          </h2>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border rounded-lg p-2 bg-white"
          >
            <option value="latest">Latest Reviews</option>
            <option value="highest">Highest Rating</option>
            <option value="lowest">Lowest Rating</option>
          </select>
        </div>

        <div className="space-y-4">
          {sortedReviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-xl shadow p-6"
            >
              <div className="flex justify-between flex-wrap gap-2">
                <h3 className="font-bold text-lg">
                  {review.name}
                </h3>

                <span className="text-gray-500 text-sm">
                  {review.date}
                </span>
              </div>

              <div className="text-yellow-500 text-xl my-2">
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>

              <p className="text-gray-700">
                {review.comment}
              </p>

              {review.photo && (
                <img
                  src={review.photo}
                  alt="Customer review"
                  className="w-40 h-40 object-cover rounded-lg mt-4"
                />
              )}

              <button
                onClick={() => markHelpful(review.id)}
                className="mt-4 text-blue-600 hover:underline"
              >
                👍 Helpful ({review.helpful})
              </button>
            </div>
          ))}
        </div>

        {reviews.length === 30 && (
          <p className="text-center text-gray-500 py-8">
            No reviews yet. Be the first to review!
          </p>
        )}
      </div>
    </div>
  )
}
