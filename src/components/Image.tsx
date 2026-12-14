import NextImage, { type ImageProps } from "next/image";
import { withBasePath } from "@/lib/base-path";

export default function Image({ src, ...props }: ImageProps) {
  return (
    <NextImage
      {...props}
      src={typeof src === "string" ? withBasePath(src) : src}
    />
  );
}
