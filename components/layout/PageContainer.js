import { cn } from "../../lib/utils";

/**
 * Centered max-width container with consistent horizontal padding.
 */
export default function PageContainer({ children, className, as: Tag = "div" }) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10",
        className
      )}
    >
      {children}
    </Tag>
  );
}
