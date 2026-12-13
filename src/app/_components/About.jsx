"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import ShapeAbout from "../../../public/about_shape.svg";
import Aboutme from "../../../public/About.png";
import Aboutline from "../../../public/About_Line.svg";
import thankU from "../../../public/Thnk_u.png";
import thankUMark from "../../../public/Thnk_u_mark.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { useIsInView } from "../hooks/useIsInView";

export default function About() {
  const { ref, isInView } = useIsInView();
  return (
    <section className="about relative overflow-hidden" id="about">
      <div className="container mx-auto">
        <div className="grid grid-cols lg:grid-cols-2 gap-10">
          <div className="relative ">
            <div>
              <Image src={Aboutme} fetchPriority="high" alt="About Me" className="w-full h-auto" />
            </div>
            <div className="hidden lg:block absolute top-0 right-0">
              <Image
                src={thankU}
                alt="Shape About"
                className="rotateText dark:invert"
              />
              <div className="flex items-center justify-center absolute top-0 right-0 bottom-0 left-0">
                <Image
                  src={thankUMark}
                  alt="Shape Mark"
                  className="dark:invert"
                />
              </div>
            </div>
            <div>
              <Image
                src={Aboutline}
                alt="Shape About"
                className="dark:invert"
              />
            </div>
          </div>
          <div className="aboutME">
            <h3 className="heading">
              About <span className="textRed font-semibold">Me</span>
            </h3>
            <motion.p
              ref={ref}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 1 }}
              className="mt-4 text-sm mt-4 leading-[1.3] capitalize"
            >
              I’m a passionate Front-End Developer with a strong interest in
              creating modern, responsive, and user-friendly web experiences. I
              enjoy turning ideas into clean and engaging interfaces while
              continuously learning new technologies and improving my skills. As
              a fresher, I’m excited to work on real-world projects, collaborate
              with new people, and gain valuable experience while contributing
              to meaningful digital solutions.
            </motion.p>

            <ul className="mt-4">
              <motion.li
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ duration: 1.2 }}
                className="pb-2 flex items-center"
              >
                <FontAwesomeIcon
                  icon={faCircleCheck}
                  className="w-full max-w-5 mr-2 text-yellow-500"
                />
                <span className="font-semibold">Date Of Birth : June 1990</span>
              </motion.li>
              <motion.li
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ duration: 1.4 }}
                className="pb-2 flex items-center"
              >
                <FontAwesomeIcon
                  icon={faCircleCheck}
                  className="w-full max-w-5 mr-2 text-yellow-500"
                />
                <span className="font-semibold">Nationality : Indian</span>
              </motion.li>

              <motion.li
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ duration: 1.6 }}
                className="pb-2 flex items-center"
              >
                <FontAwesomeIcon
                  icon={faCircleCheck}
                  className="w-full max-w-5 mr-2 text-yellow-500"
                />
                <span className="font-semibold">Email : info@example.com</span>
              </motion.li>
              <motion.li
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ duration: 1.8 }}
                className="pb-2 flex items-center"
              >
                <FontAwesomeIcon
                  icon={faCircleCheck}
                  className="w-full max-w-5 mr-2 text-yellow-500"
                />
                <span className="font-semibold">Location: India</span>
              </motion.li>
              <motion.li
                ref={ref}
                initial={{ opacity: 0, y: 50 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }
                }
                transition={{ duration: 2 }}
                className="pb-2 flex items-center"
              >
                <FontAwesomeIcon
                  icon={faCircleCheck}
                  className="w-full max-w-5 mr-2 text-yellow-500"
                />
                <span className="font-semibold">
                  Hobbies: Coding, Exploring New Technologies, Playing Football
                </span>
              </motion.li>
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 2.2 }}
            >
              <button className="btn_One px-5 py-4 uppercase font-semibold text-md mt-5">
                <span> Hire Me</span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, ease: "linear", repeat: Infinity }}
        className="glowTwo absolute top-0 right-[-500px] z-[-1] max-w-1/2 "
      >
        <Image src={ShapeAbout} alt="Round Shape" className="w-auto h-auto" />
      </motion.div>
    </section>
  );
}
