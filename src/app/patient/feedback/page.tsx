"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Star, Send, Heart } from "lucide-react";

export default function FeedbackPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [overallRating, setOverallRating] = useState(0);
  const [treatmentRating, setTreatmentRating] = useState(0);
  const [staffRating, setStaffRating] = useState(0);
  const [facilityRating, setFacilityRating] = useState(0);
  const [comments, setComments] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const StarRating = ({ 
    rating, 
    onRatingChange, 
    label 
  }: { 
    rating: number; 
    onRatingChange: (rating: number) => void; 
    label: string; 
  }) => {
    return (
      <div className="space-y-2">
        <Label className="text-sm font-medium">{label}</Label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => onRatingChange(star)}
              className="transition-colors hover:scale-110 transform"
            >
              <Star
                className={`w-8 h-8 ${
                  star <= rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300 hover:text-yellow-200"
                }`}
              />
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          {rating > 0 && (
            <>
              {rating === 1 && "Poor"}
              {rating === 2 && "Fair"}
              {rating === 3 && "Good"}
              {rating === 4 && "Very Good"}
              {rating === 5 && "Excellent"}
            </>
          )}
        </p>
      </div>
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (overallRating === 0) {
      toast({
        variant: "destructive",
        title: "Rating Required",
        description: "Please provide an overall rating before submitting.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Navigate to thank you page instead of showing toast
      router.push("/patient/feedback/thank-you");
      
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "There was an error submitting your feedback. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card className="shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-3 font-headline text-3xl">
            <Heart className="text-primary" />
            Share Your Experience
          </CardTitle>
          <p className="text-muted-foreground">
            Your feedback helps us provide better care for everyone
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Overall Rating */}
            <div className="text-center p-6 bg-primary/5 rounded-lg">
              <StarRating
                rating={overallRating}
                onRatingChange={setOverallRating}
                label="Overall Experience *"
              />
            </div>

            {/* Detailed Ratings */}
            <div className="grid gap-6">
              <StarRating
                rating={treatmentRating}
                onRatingChange={setTreatmentRating}
                label="Quality of Treatment"
              />
              
              <StarRating
                rating={staffRating}
                onRatingChange={setStaffRating}
                label="Staff Friendliness & Professionalism"
              />
              
              <StarRating
                rating={facilityRating}
                onRatingChange={setFacilityRating}
                label="Hygiene"
              />
            </div>

            {/* Comments */}
            <div className="space-y-2">
              <Label htmlFor="comments" className="text-sm font-medium">
                Additional Comments (Optional)
              </Label>
              <Textarea
                id="comments"
                placeholder="Tell us more about your experience, what we did well, or how we can improve..."
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows={4}
                className="resize-none"
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isSubmitting || overallRating === 0}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Submitting Feedback...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-5 w-5" />
                  Submit Feedback
                </>
              )}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              * Required field
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}