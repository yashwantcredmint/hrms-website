"use client";

import Lottie from "lottie-react";

export default function SuccessAnimation() {
  return (
    <div className="w-64 mx-auto">
      <Lottie
        path="/images/lottie/success.json"
        loop={false}
        autoplay
      />
    </div>
  );
}
