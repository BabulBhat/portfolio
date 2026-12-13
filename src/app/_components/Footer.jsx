"use client";
import Image from "next/image";
import Logo from "../../../public/Logo.png";
import LogoDark from "../../../public/Logo_Dark.png";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { faX } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-10 pb-8">
          <div className="border-b-1 lg:border-b-0 lg:border-r-1 border-gray-400 col-span-3">
            <div className=" lg:max-w-[350px]">
                <Image
                  src={LogoDark}
                  alt="Logo"
                  priority
                  sizes="(max-width: 640px) 128px, 160px"
                  className="hidden object-contain object-left dark:block"
                />

                <Image
                  src={Logo}
                  alt="Logo"
                  priority
                  sizes="(max-width: 640px) 128px, 160px"
                  className="object-contain object-left dark:hidden"
                />

              <p className="text-sm mb-10 mt-5 text-gray-600 dark:text-white">
                Thanks for visiting my portfolio! I'm always excited to connect, collaborate, and explore new opportunities. 
              </p>
            </div>
          </div>
          <div className="col-span-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 ">
              <div>
                <h3 className="uppercase text-xl mb-5 font-semibold">
                  Quick Lin<span className="textRed">ks</span>
                </h3>
                <ul>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white "
                    >
                      About US
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      Portfolio
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="uppercase text-xl mb-5 font-semibold">
                  RESOURC<span className="textRed">ES</span>
                </h3>
                <ul>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      Authentication
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      System Status
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="uppercase text-xl mb-5 font-semibold">
                  DEVELOPE<span className="textRed">RS</span>
                </h3>
                <ul>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      Documentation
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      System Status
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      API Reference
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      Support
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#about"
                      className="font-semibold uppercase py-1 block text-gray-700 text-sm dark:text-white"
                    >
                      Open Source
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className="text-gray-400" />
      <div className="container mx-auto ">
        <div className="block text-center md:flex items-center justify-between py-3">
          <div className="py-3 lg:py-0">
            © {new Date().getFullYear()}. All rights reserved by RB Technolgies
          </div>
          <div className="flex items-center justify-center md:justify-start">
            <Link
              href=""
              className="bg-white drop-shadow-[0px_1px_1px_#111] rounded-full w-10 h-10 flex items-center justify-center text-xl mr-2 transition-transform duration-300 dark:bg-black dark:text-white hover:drop-shadow-[0px_3px_2px_#111]"
              aria-label="Facebook Link"
            >
              <FontAwesomeIcon icon={faFacebook} />
            </Link>
            <Link
              href=""
              className="bg-white drop-shadow-[0px_1px_1px_#111] rounded-full w-10 h-10 flex items-center justify-center text-xl mr-2 transition-transform duration-300 dark:bg-black dark:text-white hover:drop-shadow-[0px_3px_2px_#111]"
              aria-label="X Link"
            >
              <FontAwesomeIcon icon={faX} />
            </Link>
            <Link
              href=""
              className="bg-white drop-shadow-[0px_1px_1px_#111] rounded-full w-10 h-10 flex items-center justify-center text-xl mr-2 transition-transform duration-300 dark:bg-black dark:text-white hover:drop-shadow-[0px_3px_2px_#111]"
              aria-label="Instagram Link"
            >
              <FontAwesomeIcon icon={faInstagram} />
            </Link>
            <Link
              href=""
              className="bg-white drop-shadow-[0px_1px_1px_#111] rounded-full w-10 h-10 flex items-center justify-center text-xl mr-2 transition-transform duration-300 dark:bg-black dark:text-white hover:drop-shadow-[0px_3px_2px_#111]"
              aria-label="Youtube Link"
            >
              <FontAwesomeIcon icon={faYoutube} />
            </Link>
            <Link
              href=""
              className="bg-white drop-shadow-[0px_1px_1px_#111] rounded-full w-10 h-10 flex items-center justify-center text-xl mr-2 transition-transform duration-300 dark:bg-black dark:text-white hover:drop-shadow-[0px_3px_2px_#111]"
              aria-label="Linkedin Link"
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
