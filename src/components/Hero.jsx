import React from "react";
import Image from "next/image";
import TextAnim from "./TextAnim";

const Hero = () => {
  return (
    <section className="relative bg-black h-screen w-full flex flex-col justify-between text-[6vw] text-white leading-[1.2] px-[5vw]">
      <div>
        <TextAnim>
          <h2>We Are</h2>
        </TextAnim>

        <TextAnim>
          <h2>Building The Future</h2>
        </TextAnim>

        <TextAnim>
          <h2>Of The Web</h2>
        </TextAnim>
      </div>
      <div className="text-right">
        <TextAnim>
          <h2>That</h2>
        </TextAnim>

        <TextAnim>
          <h2>Changes The Way</h2>
        </TextAnim>

        <TextAnim>
          <h2>You Think</h2>
        </TextAnim>
      </div>
    </section>
  );
};

export default Hero;
