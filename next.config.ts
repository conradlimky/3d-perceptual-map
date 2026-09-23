import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The standalone build of the map (public/map-standalone.html) is meant to be
  // pasted into a CodePen, where it runs on codepen.io and therefore pulls the
  // brand logos cross-origin. WebGL textures are read back by the GPU, so the
  // browser refuses a cross-origin image unless the server opts in — without
  // this header every disc in the pen would render as a blank white circle.
  async headers() {
    return [
      {
        source: "/brand-logos/:path*",
        headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
      },
    ];
  },
};

export default nextConfig;
