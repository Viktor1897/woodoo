import Image, { type ImageProps } from "next/image";
import { BASE_PATH } from "@/lib/base-path";

type SiteImageProps = Omit<ImageProps, "src"> & {
  /** Path inside public/, starting with a slash */
  src: string;
};

/** Next adds the base path to links but not to image sources, so it is added here */
export function SiteImage({ src, alt, ...props }: SiteImageProps) {
  return <Image {...props} src={`${BASE_PATH}${src}`} alt={alt} />;
}
