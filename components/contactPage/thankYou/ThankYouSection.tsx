"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import AnimatedText from "@/components/ui/AnimatedText"

export default function ThankYouSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        when: "beforeChildren",
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div className="bg-[#FBFBFB] py-20">
      <div className="md:w-[94%] sm:w-[94%] w-[94%] mx-auto">
        <motion.main
          className="max-w-[1600px] mx-auto rounded-4xl shadow-2xl p-8 md:p-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            variants={containerVariants}
          >
            <motion.div
              className="order-2 lg:order-1 lg:col-span-5 w-full relative h-[400px] lg:h-[710px] rounded-2xl overflow-hidden shadow-md"
              variants={itemVariants}
            >
              <Image
                src="/assets/career/apply1.svg"
                alt="Application illustration"
                fill
                className="object-cover"
                priority
              />
            </motion.div>

            <motion.div className="order-1 lg:order-2 lg:col-span-7 w-full" variants={itemVariants}>
              <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                <AnimatedText
                  as="h1"
                  className="text-2xl md:text-3xl font-bold mb-4 text-[#2A2A2A]"
                  speed={0.02}
                >
                  Thank You!
                </AnimatedText>

                <AnimatedText
                  as="p"
                  className="text-lg md:text-xl text-gray-700"
                  delay={0.3}
                  speed={0.015}
                >
                  for connecting with us. We will get back to you soon.
                </AnimatedText>
              </div>
            </motion.div>
          </motion.div>
        </motion.main>
      </div>
    </div>
  )
}

