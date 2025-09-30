"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Home } from "lucide-react";

export default function ThankYouPage() {
  const router = useRouter();

  useEffect(() => {
    // Auto-redirect after 5 seconds
    const timer = setTimeout(() => {
      router.push("/");
    }, 5000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="max-w-md w-full shadow-xl border-0">
        <CardContent className="text-center py-12 px-8">
          {/* Animated Check Mark */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <CheckCircle2 
                className="w-24 h-24 text-green-500 animate-bounce" 
                style={{ 
                  animation: 'checkmark 0.8s ease-in-out forwards, bounce 2s infinite 0.8s' 
                }}
              />
              {/* <div 
                className="absolute inset-0 rounded-full border-4 border-green-200 animate-ping"
                style={{ animationDelay: '0.1s' }}
              /> */}
            </div>
          </div>

          {/* Thank You Message */}
          <div className="space-y-4 mb-8">
            <h1 className="text-3xl font-bold text-green-700 font-headline">
              Thank You!
            </h1>
            <p className="text-green-600 text-lg">
              Your feedback has been submitted successfully.
            </p>
            <p className="text-green-500 text-sm">
              We truly appreciate you taking the time to share your experience. 
              Your input helps us provide better care for everyone.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button 
              onClick={() => router.push("/")}
              className="w-full bg-green-600 hover:bg-green-700 text-white"
              size="lg"
            >
              <Home className="mr-2 h-5 w-5" />
              Return to Dashboard
            </Button>
            
            <p className="text-xs text-green-500">
              Redirecting automatically in a few seconds...
            </p>
          </div>
        </CardContent>
      </Card>

      <style jsx>{`
        @keyframes checkmark {
          0% {
            transform: scale(0) rotate(-45deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.2) rotate(-45deg);
            opacity: 1;
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}