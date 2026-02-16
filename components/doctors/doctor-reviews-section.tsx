"use client"

import { Star } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"

interface Review {
  id: string
  patientName: string
  patientImage: string | null
  rating: number
  comment: string
  date: Date
}

interface ReviewsSectionProps {
  reviews: Review[]
  isLoading?: boolean
  rating: number
  totalReviews: number
}

export default function DoctorReviewsSection({
  reviews,
  isLoading = false,
  rating,
  totalReviews,
}: ReviewsSectionProps) {
  if (isLoading) {
    return (
      <section className="py-16 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8">Patient Reviews & Feedback</h2>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-32 w-full rounded-lg" />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Patient Reviews & Feedback</h2>
            <p className="text-muted-foreground">Real feedback from patients who have visited this doctor</p>
          </div>

          {/* Rating Summary */}
          <div className="flex items-center gap-6 p-6 rounded-xl bg-card border border-border">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">{rating}</div>
              <div className="flex justify-center gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="text-sm text-muted-foreground mt-2">{totalReviews} reviews</div>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-xl bg-card border border-border hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4 mb-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={review.patientImage || undefined} />
                  <AvatarFallback>{review.patientName.charAt(0)}</AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <h4 className="font-semibold text-foreground">{review.patientName}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.round(review.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                        }`}
                      />
                    ))}
                    <span className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">{review.comment}</p>
            </div>
          ))}
        </div>

        {reviews.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
          </div>
        )}
      </div>
    </section>
  )
}
