"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function OnboardingContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-lg mx-auto text-center space-y-8">
        <div className="w-20 h-20 rounded-full bg-electric-blue/20 border border-electric-blue/30 flex items-center justify-center mx-auto">
          <svg className="w-10 h-10 text-electric-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        
        <div>
          <h1 className="font-heading text-4xl font-bold mb-4">Welcome to SpyBrief</h1>
          {email && (
            <p className="text-muted-text text-lg">
              We'll send your first brief to <span className="text-foreground font-medium">{email}</span>
            </p>
          )}
        </div>
        
        <div className="glass-card rounded-xl p-8 text-left space-y-4">
          <h2 className="font-heading text-xl font-semibold">Next steps</h2>
          <ol className="space-y-3 text-muted-text">
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-electric-blue/20 text-electric-blue text-sm flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
              <span>Add your competitor URLs (up to 5)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-electric-blue/20 text-electric-blue text-sm flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
              <span>SpyBrief starts monitoring immediately</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-electric-blue/20 text-electric-blue text-sm flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
              <span>Receive your first brief next Monday morning</span>
            </li>
          </ol>
        </div>
        
        <p className="text-sm text-dim-text">
          This is a placeholder page. The full onboarding flow will be built next.
        </p>
        
        <a href="/" className="inline-block text-electric-blue hover:text-blue-400 transition-colors duration-200">
          ← Back to homepage
        </a>
      </div>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <OnboardingContent />
    </Suspense>
  );
}
