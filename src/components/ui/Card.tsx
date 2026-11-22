import * as React from "react";
import { cn } from "@/lib/utils";
import { CornerOrnament } from "./Ornament";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  ornate?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, ornate = false, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative rounded-sm bg-white border border-[#E9DFCE] text-ink-900 shadow-sm transition-all duration-200 hover:shadow-md hover:border-gold-400/60 overflow-hidden",
        ornate && "p-6 sm:p-8",
        className
      )}
      {...props}
    >
      {ornate && (
        <>
          <CornerOrnament position="top-left" className="top-2 left-2" />
          <CornerOrnament position="top-right" className="top-2 right-2" />
          <CornerOrnament position="bottom-left" className="bottom-2 left-2" />
          <CornerOrnament position="bottom-right" className="bottom-2 right-2" />
        </>
      )}
      {children}
    </div>
  )
);
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("font-heading text-xl font-bold leading-tight tracking-wide text-ink-900", className)}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-ink-600 leading-relaxed", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent };
