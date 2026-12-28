/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  // Files read from disk at runtime must be shipped with the function
  outputFileTracingIncludes: {
    "/*": ["./src/data/certificates.json", "./src/assets/certificate/**/*"],
  },
};

export default nextConfig;
