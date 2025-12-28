import React from "react";
import Image from "next/image";
import TextAnim from "./TextAnim";

const About = () => {
  return (
    <section className=" w-full py-[10vh] bg-black ">
      <TextAnim useScrollTrigger={true}>
        <h2 className="text-white text-[6vw] text-center">About</h2>
      </TextAnim>

      <div className="flex items-center justify-between px-[5vw] mt-[15vh] gap-[5vw]">
        <div className=" h-[30vw] w-[25vw] bg-white relative">
          <Image
            src="/assets/1.png"
            alt="about"
            fill
            className="object-cover w-full h-full"
          />
        </div>

        <p className="text-white text-[1.3vw] w-[30%] mx-auto text-center">
          We are a team of developers who are passionate about building the
          future of the web.
        </p>
        <div className=" h-[30vw] w-[25vw] bg-white relative">
          <Image
            src="/assets/2.png"
            alt="about"
            fill
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
