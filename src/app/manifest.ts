import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "पंडित संजयनिवास तिवारी | माँ बगलामुखी हवन, पूजा एवं कथा",
    short_name: "संजयनिवास तिवारी",
    description:
      "आचार्य वशिष्ठ संजयनिवास तिवारी जी — माँ बगलामुखी सिद्धपीठ, नलखेड़ा एवं पिड़ावा (झालावाड़)। वैदिक हवन, पूजा, अनुष्ठान, दस महाविद्या साधना एवं संगीतमय कथा।",
    start_url: "/",
    display: "standalone",
    background_color: "#fcf9f1",
    theme_color: "#183d32",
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
