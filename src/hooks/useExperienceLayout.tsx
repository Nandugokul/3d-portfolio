import { useEffect, useState } from "react";

export const TIMELINE_TWO_COLUMN_BREAKPOINT = 1170;
export const ROBOT_MIN_BREAKPOINT = 640;

export type ExperienceLayout = "desktop" | "tablet" | "mobile";

const getLayout = (width: number): ExperienceLayout => {
  if (width < ROBOT_MIN_BREAKPOINT) return "mobile";
  if (width < TIMELINE_TWO_COLUMN_BREAKPOINT) return "tablet";
  return "desktop";
};

const useExperienceLayout = () => {
  const [layout, setLayout] = useState<ExperienceLayout>(() =>
    typeof window !== "undefined"
      ? getLayout(window.innerWidth)
      : "desktop",
  );

  useEffect(() => {
    const handleResize = () => {
      setLayout(getLayout(window.innerWidth));
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return {
    layout,
    isCompact: layout !== "desktop",
    showRobot: layout !== "mobile",
  };
};

export default useExperienceLayout;
