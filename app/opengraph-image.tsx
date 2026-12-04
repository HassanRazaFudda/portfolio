import { ogImage, ogSize } from "@/lib/og";

export const alt = "Hassan Raza, Full-Stack Software Engineer: custom software and AI automation for businesses";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ kicker: "Hassan Raza", title: "Custom software and AI automation for businesses" });
}
