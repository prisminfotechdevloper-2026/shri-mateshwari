import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "पंडित संजयनिवास तिवारी — वैदिक पूजा एवं अनुष्ठान",
    short_name: "पं. संजयनिवास तिवारी",
    description:
      "माँ बगलामुखी हवन, वैदिक पूजा, अनुष्ठान, कुंडली परामर्श, वास्तु एवं श्रीमद्भागवत कथा — पिड़ावा (झालावाड़) व नलखेड़ा।",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF6ED",
    theme_color: "#5A0E17",
    lang: "hi",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
