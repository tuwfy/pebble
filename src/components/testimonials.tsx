"use client";

import { useEffect, useState } from "react";

const reviews = [
  "I love everything about this app. Building a budget is easy, tracking spending is awesome, and everything I wanted in an app this can do! So easy and flexible.",
  "Because of this app, I feel like I am not winging it financially anymore and feel on top of my spending.",
  "Finally a financial dashboard that allows for intuitive customization but also has a powerful set of pre-built functionality! Safe to say we've become more aware of our financial situation and made moves toward progress since joining Pebble.",
  "I love how many features (bill calendar, cash flow manager, easy budgeting, goal setup and tracking, etc) allow you to get a crystal clear picture of where you stand each month.",
  "Mint shutting down was a blessing in disguise. Pebble is way better and the connections to institutions way more reliable than Mint. Extremely happy with this app.",
  "It's ability to recognize recurring bills is incredible, [and] makes me less anxious worrying that I'll miss something. Run, don't walk!",
  "This app is so much better than any of the others I've tried. My favorite feature is assigning transactions for review which really helps me stay on top of each purchase.",
  "I have tried and used many budgeting apps — Mint, Copilot, Rocket Money — and Pebble is by far the best one. I love the customization and monthly overviews. I feel more in control of my finances.",
  "Pebble has been a game-changer for how my wife and I manage our finances. It's transformed our money conversations from stressful guesswork into a clear, shared plan of action.",
];

export function Testimonials() {
  const [paused, setPaused] = useState(false);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setOffset((current) => (current + 1) % reviews.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section className="testimonials" id="reviews">
      <div className="container center">
        <h2 className="display-title small">What our members say</h2>
      </div>
      <div
        className="testimonial-track"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="testimonial-track-inner" style={{ transform: `translateX(-${offset * 340}px)` }}>
          {[...reviews, ...reviews].map((review, index) => (
            <article key={`${review}-${index}`} className="testimonial-card">
              <div className="stars" aria-hidden="true">
                {"★★★★★"}
              </div>
              <p>&ldquo;{review}&rdquo;</p>
              <footer>App Store Review</footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
