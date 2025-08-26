import { Html, useProgress } from "@react-three/drei";
import { useEffect } from "react";

interface LoaderOverlayProps {
  onLoad?: () => void;
}

export const LoaderOverlay = ({ onLoad }: LoaderOverlayProps) => {
  const { active, progress } = useProgress();
  const pct = Math.round(progress);

  useEffect(() => {
    if (!active && onLoad) {
      onLoad(); // Call onLoad when loading is complete
    }
  }, [active, onLoad]);

  if (!active) return null;

  return (
    <Html center>
      <div className="rounded-lg bg-surface-elevated/90 shadow-panel p-4 text-center min-w-[220px]">
        <div className="text-sm font-medium text-foreground">
          Loading model…
        </div>
        <div className="mt-2 w-56 h-2 rounded bg-border overflow-hidden">
          <div
            className="h-2 bg-primary rounded"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-2 text-xs text-muted-foreground">{pct}%</div>
      </div>
    </Html>
  );
};
