import React from "react";
import { Star } from "lucide-react";

const StarRating = ({ rating = 0, size = 14, showCount, count }) => {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            className={
              star <= Math.round(rating)
                ? "fill-gold-400 text-gold-400"
                : "fill-transparent text-slate-600"
            }
          />
        ))}
      </div>
      <span className="text-xs text-slate-400 font-medium">{rating?.toFixed?.(1) ?? rating}</span>
      {showCount && (
        <span className="text-xs text-slate-500">({count})</span>
      )}
    </div>
  );
};

export default StarRating;
