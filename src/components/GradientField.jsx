import { motion } from "framer-motion";

// Ambient animated gradient field — stands in for a video background.
// Three slow, oversized blurred blobs drifting behind a glass/blur mask,
// plus a faint grid so it still reads as "engineered" rather than decorative.
export default function GradientField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-[10%] top-[-20%] h-[60vw] w-[60vw] rounded-full bg-accent/20 blur-[120px]"
        animate={{ x: [0, 60, -20, 0], y: [0, 40, -30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-15%] top-[10%] h-[50vw] w-[50vw] rounded-full bg-accent-2/20 blur-[130px]"
        animate={{ x: [0, -50, 30, 0], y: [0, 30, -40, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-25%] left-[20%] h-[45vw] w-[45vw] rounded-full bg-accent/10 blur-[140px]"
        animate={{ x: [0, 40, -40, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 38, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* faint engineering grid */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* gaussian-blur glass mask so the blobs read as atmosphere, not shapes */}
      <div className="absolute inset-0 backdrop-blur-3xl" />
      <div className="absolute inset-0 bg-gradient-to-b from-void/40 via-void/10 to-void" />
    </div>
  );
}
