import { useState } from "react";

import {
  ThumbsUp,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  ShieldCheck,
} from "lucide-react";

export default function FeedPostCard({ post }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [showFullContent, setShowFullContent] = useState(false);

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  const isLong = post.content.length > 220;
  const displayContent =
    isLong && !showFullContent ? post.content.slice(0, 220) + "…" : post.content;

  return (
    <article className="bg-surface backdrop-blur-xl border border-default rounded-2xl
      shadow-card hover:border-hover hover:shadow-2xl hover:shadow-black/30
      transition-all duration-300 group overflow-hidden">

      {/* Card top accent line for special post types */}
      {post.tag && (
        <div className={`h-px w-full ${post.accentLine || "bg-gradient-to-r from-transparent via-amber-400/30 to-transparent"}`} />
      )}

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <img
                src={post.avatar}
                alt={post.name}
                className="w-11 h-11 rounded-full border-2 border-default bg-surface-solid object-cover"
              />
              {post.verified && (
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-accent rounded-full flex items-center justify-center shadow-sm shadow-accent/40">
                  <ShieldCheck size={9} className="text-on-accent" strokeWidth={3} />
                </div>
              )}
            </div>

            {/* User info */}
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm font-semibold text-primary leading-tight">
                  {post.name}
                </h3>
                {post.tag && (
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border leading-none ${post.tagStyle}`}
                  >
                    {post.tag}
                  </span>
                )}
              </div>
              <p className="text-[12px] text-muted mt-0.5 leading-tight">
                {post.role}
                {post.company && (
                  <>
                    {" · "}
                    <span className="text-secondary">{post.company}</span>
                  </>
                )}
              </p>
              <p className="text-[10px] text-label mt-0.5">{post.time}</p>
            </div>
          </div>

          {/* More options */}
          <button className="p-1.5 rounded-lg text-label hover:text-primary hover:bg-input-hover
            transition-all opacity-0 group-hover:opacity-100">
            <MoreHorizontal size={16} />
          </button>
        </div>

        {/* Content */}
        <div className="mb-4">
          <p className="text-sm text-primary leading-relaxed whitespace-pre-line">
            {displayContent}
          </p>
          {isLong && (
            <button
              onClick={() => setShowFullContent(!showFullContent)}
              className="text-accent/70 hover:text-accent text-xs mt-1 transition-colors"
            >
              {showFullContent ? "Show less" : "See more"}
            </button>
          )}

          {/* Hashtags */}
          {post.hashtags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {post.hashtags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] text-accent/60 hover:text-accent cursor-pointer transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Image/Banner */}
      {post.imageBg && (
        <div
          className={`mx-5 mb-4 rounded-xl overflow-hidden border border-default h-44
            flex items-center justify-center ${post.imageBg}`}
        >
          {post.imageContent && (
            <div className="text-center px-6">
              <div className="text-5xl mb-2">{post.imageContent.emoji}</div>
              <p className="text-primary font-semibold text-sm">{post.imageContent.title}</p>
              {post.imageContent.subtitle && (
                <p className="text-secondary text-xs mt-1">{post.imageContent.subtitle}</p>
              )}
            </div>
          )}
        </div>
      )}

      <div className="px-5 pb-5">
        {/* Engagement stats */}
        <div className="flex items-center justify-between text-[11px] text-label mb-3 pb-3 border-b border-default">
          <div className="flex items-center gap-1">
            <div className="flex -space-x-1">
              <div className="w-4 h-4 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-[8px]">
                👍
              </div>
              <div className="w-4 h-4 rounded-full bg-red-400/20 border border-red-400/40 flex items-center justify-center text-[8px]">
                ❤️
              </div>
            </div>
            <span className="ml-1.5">{likeCount.toLocaleString()} reactions</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="hover:text-secondary cursor-pointer transition-colors"
            >
              {post.comments} comments
            </span>
            <span className="text-label">·</span>
            <span>{post.shares} shares</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center">
          {[
            {
              icon: ThumbsUp,
              label: "Like",
              active: liked,
              onClick: handleLike,
              filled: liked,
              activeStyle: "text-accent bg-accent/10",
            },
            {
              icon: MessageCircle,
              label: "Comment",
              active: false,
              onClick: () => {},
              activeStyle: "",
            },
            {
              icon: Share2,
              label: "Share",
              active: false,
              onClick: () => {},
              activeStyle: "",
            },
            {
              icon: Bookmark,
              label: "Save",
              active: saved,
              onClick: () => setSaved((p) => !p),
              filled: saved,
              activeStyle: "text-accent bg-accent/10",
            },
          ].map(({ icon: Icon, label, active, onClick, filled, activeStyle }) => (
            <button
              key={label}
              onClick={onClick}
              className={`flex items-center gap-1.5 py-2 rounded-lg text-[12px] font-medium
                transition-all duration-150 flex-1 justify-center
                ${
                  active
                    ? activeStyle
                    : "text-secondary hover:text-primary hover:bg-input-hover"
                }`}
            >
              <Icon size={15} className={filled ? "fill-current" : ""} />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}