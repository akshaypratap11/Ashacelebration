import React from "react";
import Image from "next/image";

interface WhatsAppIconProps {
  className?: string;
  size?: number;
}

export function WhatsAppIcon({ className = "h-4 w-4", size = 24 }: WhatsAppIconProps) {
  return (
    <Image
      src="/images/whatsappicon.png"
      alt="WhatsApp"
      width={size}
      height={size}
      className={`inline-block object-contain shrink-0 ${className}`}
      unoptimized
    />
  );
}

export default WhatsAppIcon;
