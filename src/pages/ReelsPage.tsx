import { useEffect, useRef, useState } from "react";
import { useReels, type Reel } from "@/hooks/useReels";
import { ArrowLeft, MessageCircle, Crown, X, VolumeX } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useFeaturedRecharge } from "@/hooks/useRechargePackages";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const FREE_REEL_LIMIT = 4;

export const getVisibleReels = <T,>(reels: T[], hasRecharged: boolean): T[] =>
  hasRecharged ? reels : reels.slice(0, FREE_REEL_LIMIT);

const ReelItem = ({
  reel,
  isActive,
  isMuted,
  onUnmute,
  isLastFree,
  onShowPaywall,
}: {
  reel: Reel;
  isActive: boolean;
  isMuted: boolean;
  onUnmute: () => void;
  isLastFree: boolean;
  onShowPaywall: () => void;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const navigate = useNavigate();
  const [showPoster, setShowPoster] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isActive) {
      video.muted = isMuted;
      video.play().then(() => setShowPoster(false)).catch(() => {
        video.muted = true;
        video.play().then(() => setShowPoster(false)).catch(() => {});
      });
      // Show paywall popup when last free reel ends
      if (isLastFree) {
        const handleEnded = () => onShowPaywall();
        video.addEventListener("ended", handleEnded);
        return () => video.removeEventListener("ended", handleEnded);
      }
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isActive, isMuted, isLastFree, onShowPaywall]);

  const handleTap = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted) {
      video.muted = false;
      onUnmute();
      return;
    }
    if (video.paused) video.play();
    else video.pause();
  };

  // Use companion image as poster/thumbnail
  const posterUrl = reel.thumbnail_url || reel.companion?.image_url || "";

  return (
    <div className="relative h-[100dvh] w-full snap-start snap-always bg-black flex items-center justify-center">
      {/* Poster/thumbnail while loading */}
      {showPoster && posterUrl && (
        <img
          src={posterUrl}
          alt=""
          className="absolute inset-0 h-full w-full object-cover z-[1]"
        />
      )}

      <video
        ref={videoRef}
        src={reel.video_url}
        className="h-full w-full object-cover"
        loop={!isLastFree}
        playsInline
        poster={posterUrl}
        preload={isActive ? "auto" : "metadata"}
        onClick={handleTap}
        onCanPlay={() => { if (isActive) setShowPoster(false); }}
      />

      {/* Tap to unmute */}
      {isActive && isMuted && (
        <button
          onClick={() => {
            const v = videoRef.current;
            if (v) { v.muted = false; onUnmute(); }
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 rounded-full bg-black/60 p-4 backdrop-blur-sm animate-pulse"
        >
          <VolumeX className="h-8 w-8 text-white" />
          <span className="mt-1 block text-[10px] text-white/80">Tap to unmute</span>
        </button>
      )}

      {/* RIGHT SIDE — Profile avatar (Instagram-style, bottom-right) */}
      {reel.companion && (
        <div className="absolute right-3 bottom-32 z-10 flex flex-col items-center gap-3">
          <button
            onClick={() => navigate(`/chat/${reel.companion_slug}`)}
            className="relative"
          >
            <Avatar className="h-12 w-12 ring-2 ring-primary shadow-lg">
              <AvatarImage src={reel.companion.image_url || ""} alt={reel.companion.name} />
              <AvatarFallback className="bg-primary/20 text-primary text-sm font-bold">
                {reel.companion.name[0]}
              </AvatarFallback>
            </Avatar>
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-primary px-1.5 py-0.5 text-[8px] font-bold text-primary-foreground shadow">
              +
            </span>
          </button>
          <button
            onClick={() => navigate(`/chat/${reel.companion_slug}`)}
            className="rounded-full bg-primary/20 p-2.5 backdrop-blur-sm"
          >
            <MessageCircle className="h-5 w-5 text-primary" />
          </button>
        </div>
      )}

      {/* BOTTOM — Name bar + Chat CTA */}
      <div className="absolute bottom-4 left-3 right-20 z-10">
        {reel.companion && (
          <div className="mb-2 flex items-center gap-2">
            <span className="text-sm font-bold text-white drop-shadow-lg">
              @{reel.companion.name.toLowerCase().replace(/\s/g, "")}
            </span>
            <span className="text-xs text-white/60">
              {reel.companion.age} · {reel.companion.city}
            </span>
          </div>
        )}
        {reel.caption && (
          <p className="mb-2 text-sm text-white/90 drop-shadow-lg line-clamp-2">{reel.caption}</p>
        )}
        {reel.companion && (
          <Button
            size="sm"
            onClick={() => navigate(`/chat/${reel.companion_slug}`)}
            className="gap-1.5 rounded-full bg-primary text-primary-foreground shadow-lg text-xs"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Chat with {reel.companion.name} 💬
          </Button>
        )}
      </div>
    </div>
  );
};

/** Small popup overlay instead of full-page paywall */
const RechargePopup = ({ onClose }: { onClose: () => void }) => {
  const navigate = useNavigate();
  const { plan } = useFeaturedRecharge();
  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reels-recharge-title"
        className="relative mx-3 mb-6 w-full max-w-sm animate-in slide-in-from-bottom-4 rounded-2xl border border-primary/30 bg-black/90 p-5 backdrop-blur-xl"
      >
        <button
          onClick={onClose}
          aria-label="Close recharge offer"
          className="absolute right-3 top-3 rounded-full bg-white/10 p-1"
        >
          <X className="h-4 w-4 text-white/60" />
        </button>

        <div className="flex items-center gap-3 mb-3 pr-6">
          <div className="rounded-full bg-primary/20 p-2.5">
            <Crown className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h3 id="reels-recharge-title" className="text-base font-bold text-white">Unlock Reels & Live Video Chats</h3>
            <p className="text-xs text-white/60">Your 4 free reels end here. Recharge once to scroll further.</p>
          </div>
        </div>

        <div className="rounded-xl bg-primary/10 border border-primary/20 p-3 mb-3">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <p className="text-2xl font-extrabold text-primary">{plan ? `₹${plan.price}` : "Recharge"}</p>
              <p className="text-xs text-muted-foreground">{plan?.label || "Choose an available plan"}</p>
            </div>
            <div className="text-right text-[10px] text-white/60 space-y-0.5">
              <p>Reels access after recharge</p>
              <p>Live video chat access</p>
              {plan && <p>{plan.minutes + plan.bonus} chat minutes</p>}
            </div>
          </div>
        </div>

        <Button
          onClick={() => navigate(plan ? `/recharge?plan=${encodeURIComponent(plan.plan_id)}` : "/recharge")}
          className="w-full gap-2 rounded-full bg-primary text-primary-foreground font-bold shadow-xl"
        >
          <Crown className="h-4 w-4" /> {plan ? `Recharge ₹${plan.price} — Unlock Access` : "Choose Recharge"}
        </Button>
        <p className="mt-2 text-center text-[9px] text-white/40">One-time · No auto-renewal</p>
        <p className="mt-1 text-center text-[9px] leading-relaxed text-white/50">
          Reels and live video chats are subject to availability. <Link to="/terms" className="underline underline-offset-2">Terms & Conditions</Link> apply.
        </p>
      </div>
    </div>
  );
};

const ReelsPage = () => {
  const { reels, loading } = useReels();
  const { session } = useAuth();
  const { data: hasRecharged = false, isLoading: rechargeAccessLoading } = useQuery({
    queryKey: ["reels-recharge-access", session?.user.id],
    enabled: Boolean(session?.user.id),
    queryFn: async () => {
      const { data, error } = await supabase.from("recharge_orders").select("id").eq("user_id", session?.user.id ?? "").eq("status", "credited").limit(1);
      if (error) throw error;
      return Boolean(data?.length);
    },
  });
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const requestedStart = Number(searchParams.get("start") || "0");
  const startIndex = Number.isInteger(requestedStart) && requestedStart > 0 ? requestedStart : 0;
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [showPaywall, setShowPaywall] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reels.length === 0 || rechargeAccessLoading) return;

    const accessibleCount = getVisibleReels(reels, hasRecharged).length;
    const nextIndex = Math.min(startIndex, Math.max(0, accessibleCount - 1));
    const target = container.children[nextIndex] as HTMLElement | undefined;

    setActiveIndex(nextIndex);
    if (target) target.scrollIntoView({ behavior: "instant" });

    if (!hasRecharged && reels.length > FREE_REEL_LIMIT && startIndex >= FREE_REEL_LIMIT) {
      setShowPaywall(true);
    }
  }, [reels, startIndex, hasRecharged, rechargeAccessLoading]);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!isNaN(idx)) setActiveIndex(idx);
          }
        });
      },
      { root: containerRef.current, threshold: 0.6 }
    );
    Array.from(containerRef.current.children).forEach((child) =>
      observer.observe(child)
    );
    return () => observer.disconnect();
  }, [reels, hasRecharged]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || hasRecharged || reels.length <= FREE_REEL_LIMIT) return;

    let touchStartY: number | null = null;
    const holdAtFourthReel = () => {
      const fourthReel = container.children[FREE_REEL_LIMIT - 1] as HTMLElement | undefined;
      if (fourthReel) fourthReel.scrollIntoView({ behavior: "instant" });
      setActiveIndex(FREE_REEL_LIMIT - 1);
      setShowPaywall(true);
    };
    const handleWheel = (event: WheelEvent) => {
      if (activeIndex >= FREE_REEL_LIMIT - 1 && event.deltaY > 0) {
        event.preventDefault();
        holdAtFourthReel();
      }
    };
    const handleTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? null;
    };
    const handleTouchMove = (event: TouchEvent) => {
      const currentY = event.touches[0]?.clientY;
      if (
        activeIndex >= FREE_REEL_LIMIT - 1 &&
        touchStartY !== null &&
        currentY !== undefined &&
        touchStartY - currentY > 8
      ) {
        event.preventDefault();
        holdAtFourthReel();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        activeIndex >= FREE_REEL_LIMIT - 1 &&
        (event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ")
      ) {
        event.preventDefault();
        holdAtFourthReel();
      }
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchmove", handleTouchMove, { passive: false });
    container.addEventListener("keydown", handleKeyDown);
    return () => {
      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchmove", handleTouchMove);
      container.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, hasRecharged, reels.length]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-black">
        <Loader2 className="h-8 w-8 animate-spin text-white" />
      </div>
    );
  }

  const visibleReels = getVisibleReels(reels, hasRecharged);

  return (
    <div className="relative h-[100dvh] w-full bg-black">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        aria-label="Go back"
        className="fixed left-4 top-4 z-50 rounded-full bg-black/50 p-2 backdrop-blur-sm"
      >
        <ArrowLeft className="h-5 w-5 text-white" />
      </button>

      <div
        ref={containerRef}
        role="region"
        aria-label="Reels viewer"
        tabIndex={0}
        className="h-full w-full snap-y snap-mandatory overflow-y-scroll"
        style={{ scrollSnapType: "y mandatory", overscrollBehavior: "contain" }}
      >
        {visibleReels.map((reel, i) => (
          <div key={reel.id} data-index={i}>
            <ReelItem
              reel={reel}
              isActive={i === activeIndex}
              isMuted={isMuted}
              onUnmute={() => setIsMuted(false)}
              isLastFree={!hasRecharged && i === FREE_REEL_LIMIT - 1}
              onShowPaywall={() => setShowPaywall(true)}
            />
          </div>
        ))}
      </div>

      {/* Paywall popup */}
      {showPaywall && !hasRecharged && <RechargePopup onClose={() => setShowPaywall(false)} />}
    </div>
  );
};

export default ReelsPage;
