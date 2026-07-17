import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/Abdul_Qadeer_CV.docx",
        headers: [
          {
            key: "Content-Disposition",
            value: "attachment; filename=Abdul_Qadeer_CV.docx",
          },
          {
            key: "Content-Type",
            value: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          },
        ],
      },
      {
        source: "/Abdul_Qadeer_CV.zip",
        headers: [
          {
            key: "Content-Disposition",
            value: "attachment; filename=Abdul_Qadeer_CV.zip",
          },
          {
            key: "Content-Type",
            value: "application/zip",
          },
        ],
      },
      {
        source: "/Abdul_Qadeer_CV.pdf",
        headers: [
          {
            key: "Content-Disposition",
            value: "inline; filename=Abdul_Qadeer_CV.pdf",
          },
          {
            key: "Content-Type",
            value: "application/pdf",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
