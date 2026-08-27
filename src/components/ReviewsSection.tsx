import React, { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle2, ShieldCheck, ThumbsUp } from 'lucide-react';
import { Review, AppLanguage, AppTheme } from '../types';
import { translations } from '../data/translations';

interface ReviewsSectionProps {
  reviews: Review[];
  onAddReview: (review: Review) => void;
  lang: AppLanguage;
  theme: AppTheme;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  reviews,
  onAddReview,
  lang,
  theme,
}) => {
  const t = translations[lang];
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [dish, setDish] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      author: author.trim(),
      rating,
      date: 'Just now (Verified Table Guest)',
      comment: comment.trim(),
      dishRecommended: dish.trim() || undefined,
      verifiedDiner: true,
    };

    onAddReview(newRev);
    setAuthor('');
    setComment('');
    setDish('');
    setShowReviewForm(false);
  };

  return (
    <section id="reviews" className="py-10 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-3 border-b border-amber-500/20 gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 text-xs font-extrabold uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified Diners</span>
          </div>
          <h2 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900 dark:text-amber-100 mt-1">
            {t.reviewsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-0.5">
            {t.reviewsSubtitle}
          </p>
        </div>

        <button
          onClick={() => setShowReviewForm(!showReviewForm)}
          id="write-review-btn"
          className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs shadow flex items-center gap-1.5 self-start sm:self-auto transition-transform active:scale-95"
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>{showReviewForm ? 'Cancel Review' : 'Write a Review'}</span>
        </button>
      </div>

      {/* Write Review Inline Form */}
      {showReviewForm && (
        <form
          onSubmit={handleSubmit}
          className={`mb-8 p-5 sm:p-6 rounded-3xl border space-y-4 ${
            theme === 'dark'
              ? 'bg-stone-900/90 border-amber-500/40 text-stone-100'
              : 'bg-amber-50/80 border-amber-300 text-stone-900 shadow-md'
          }`}
        >
          <h3 className="font-serif font-bold text-lg text-amber-600 dark:text-amber-300">
            Share Your Dining Experience
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold text-stone-600 dark:text-stone-300 block mb-1">
                Your Name
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Priya Nair"
                className="w-full bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-amber-500"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-stone-600 dark:text-stone-300 block mb-1">
                Rating
              </label>
              <div className="flex items-center gap-1 py-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 text-amber-400 hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-5 h-5 ${star <= rating ? 'fill-amber-400' : 'text-stone-400'}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-stone-600 dark:text-stone-300 block mb-1">
                Favorite Dish (Optional)
              </label>
              <input
                type="text"
                value={dish}
                onChange={(e) => setDish(e.target.value)}
                placeholder="e.g. Paneer Tikka"
                className="w-full bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-stone-600 dark:text-stone-300 block mb-1">
              Your Review
            </label>
            <textarea
              rows={2}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did you love about the food, ambiance or digital ordering?"
              className="w-full bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-amber-500"
              required
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs hover:bg-amber-400 transition-colors shadow"
          >
            Submit Verified Review
          </button>
        </form>
      )}

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className={`p-5 rounded-3xl border flex flex-col justify-between space-y-3 ${
              theme === 'dark'
                ? 'bg-stone-900/70 border-stone-800'
                : 'bg-white border-amber-200/70 shadow-sm'
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-500 font-bold flex items-center justify-center text-xs">
                    {rev.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-stone-900 dark:text-stone-100 flex items-center gap-1.5">
                      <span>{rev.author}</span>
                      {rev.verifiedDiner && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" title="Verified Diner" />
                      )}
                    </h4>
                    <p className="text-[10px] text-stone-400">{rev.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 italic leading-relaxed">
                &ldquo;{rev.comment}&rdquo;
              </p>
            </div>

            {rev.dishRecommended && (
              <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex items-center gap-1.5 text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                <ThumbsUp className="w-3 h-3" />
                <span>Recommended: {rev.dishRecommended}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
