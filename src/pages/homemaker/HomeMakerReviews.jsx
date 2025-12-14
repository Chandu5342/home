"use client"

import DashboardLayout from "../../components/DashboardLayout"
import { Star } from "lucide-react"
import { sampleReviews } from "../../data/sampleData"

export default function HomeMakerReviews() {
  const averageRating = 4.8
  const totalReviews = 234

  const ratingDistribution = [
    { stars: 5, count: 180, percentage: 77 },
    { stars: 4, count: 35, percentage: 15 },
    { stars: 3, count: 12, percentage: 5 },
    { stars: 2, count: 5, percentage: 2 },
    { stars: 1, count: 2, percentage: 1 },
  ]

  return (
    <DashboardLayout>
      <div className="max-w-5xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Reviews & Ratings</h1>
          <p className="text-text-secondary">See what customers are saying about your food</p>
        </div>

        {/* Rating Summary */}
        <div className="bg-white p-6 rounded-xl border border-border">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="text-6xl font-bold mb-2" style={{ color: "var(--color-primary)" }}>
                {averageRating}
              </div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-current text-secondary" />
                ))}
              </div>
              <p className="text-text-secondary">{totalReviews} reviews</p>
            </div>

            <div className="space-y-2">
              {ratingDistribution.map((rating) => (
                <div key={rating.stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-16">
                    <span className="text-sm font-medium">{rating.stars}</span>
                    <Star className="h-4 w-4 fill-current text-secondary" />
                  </div>
                  <div className="flex-1 bg-surface rounded-full h-2 overflow-hidden">
                    <div className="h-full bg-secondary" style={{ width: `${rating.percentage}%` }} />
                  </div>
                  <span className="text-sm text-text-secondary w-12 text-right">{rating.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {sampleReviews.map((review, index) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-xl border border-border animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <img
                  src={review.customerAvatar || "/placeholder.svg?height=48&width=48&query=avatar"}
                  alt={review.customerName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-bold">{review.customerName}</h4>
                      <p className="text-sm text-text-secondary">{review.createdAt}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current text-secondary" />
                      ))}
                    </div>
                  </div>
                  <p className="text-text mb-3">{review.comment}</p>
                  {review.photos && review.photos.length > 0 && (
                    <div className="flex gap-2 mb-3">
                      {review.photos.map((photo, idx) => (
                        <img
                          key={idx}
                          src={photo || "/placeholder.svg"}
                          alt="Review"
                          className="w-20 h-20 rounded-lg object-cover"
                        />
                      ))}
                    </div>
                  )}
                  <button className="text-sm text-text-muted hover:text-primary">
                    {review.helpful} people found this helpful
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
