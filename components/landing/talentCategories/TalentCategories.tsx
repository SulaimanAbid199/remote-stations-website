"use client";

import Image from "next/image";
import AnimatedText from "@/components/ui/AnimatedText";
import { useRouter } from "next/navigation";
interface Category {
  name: string;
  features: Record<string, boolean>;
}

interface Feature {
  name: string;
  description?: string;
}

const TalentCategories = () => {
  const router = useRouter();
  const features: Feature[] = [
    { name: "Work From Office" },
    { name: "Same Time Zone" },
    { name: "15 Days S&D Training" },
    { name: "Trial Guarantee" },
    { name: "SME Support" },
    { name: "Cross Domain Experts Support" },
    { name: "Partnership Benefits" },
  ];

  const categories: Category[] = [
    {
      name: "Essential Geeks",
      features: {
        "Work From Office": true,
        "Same Time Zone": true,
        "15 Days S&D Training": true,
        "Trial Guarantee": false,
        "SME Support": false,
        "Cross Domain Experts Support": false,
        "Partnership Benefits": false,
      },
    },
    {
      name: "FireFoks",
      features: {
        "Work From Office": true,
        "Same Time Zone": true,
        "15 Days S&D Training": true,
        "Trial Guarantee": true,
        "SME Support": false,
        "Cross Domain Experts Support": false,
        "Partnership Benefits": false,
      },
    },
    {
      name: "Tech Goats",
      features: {
        "Work From Office": true,
        "Same Time Zone": true,
        "15 Days S&D Training": true,
        "Trial Guarantee": true,
        "SME Support": true,
        "Cross Domain Experts Support": false,
        "Partnership Benefits": false,
      },
    },
    {
      name: "Overlords",
      features: {
        "Work From Office": true,
        "Same Time Zone": true,
        "15 Days S&D Training": true,
        "Trial Guarantee": true,
        "SME Support": true,
        "Cross Domain Experts Support": true,
        "Partnership Benefits": true,
      },
    },
  ];

  return (
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-12">
          <AnimatedText as="h1" className="text-4xl font-bold text-[#434343] mb-4" speed={0.02}>
            Talent Categories We Offer
          </AnimatedText>
          <AnimatedText as="p" className="text-md text-[#767676]" delay={0.3} speed={0.015}>
            Discover the{" "}
            <span className="text-[#FF6600] font-semibold">
              key resource categories
            </span>{" "}
            that power your projects
          </AnimatedText>
        </div>
        <div className="overflow-x-auto rounded-4xl border border-[#E6E9F5] shadow-lg bg-white">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E6E9F5] bg-card">
                <th className="px-6 py-4 text-left font-semibold text-foreground w-48"></th>
                {categories.map((category) => (
                  <th
                    key={category.name}
                    className="px-6 py-4 text-center text-base font-semibold text-[#292929] border-l border-[#E6E9F5]"
                  >
                    {category.name}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {features.map((feature, idx) => (
                <tr
                  key={feature.name}
                  className={`border-b border-[#E6E9F5] ${
                    idx % 2 === 0 ? "bg-card" : "bg-background"
                  } hover:bg-muted/50 transition-colors`}
                >
                  <td className="px-6 py-4 text-[#263238] font-medium text-center text-sm">
                    {feature.name}
                  </td>

                  {categories.map((category) => (
                    <td
                      key={`${feature.name}-${category.name}`}
                      className="px-6 py-4 text-center border-l border-[#E6E9F5]"
                    >
                      {category.features[feature.name] ? (
                        <Image
                          src="/assets/talent/Vector.svg"
                          alt="logo"
                          width={16}
                          height={16}
                          className="rounded-md mx-auto"
                        />
                      ) : (
                        <span className="text-[#767676] text-md">
                          −
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
           <div className="space-y-4 mt-8 flex justify-center">
              <button
                onClick={() => router.push("/contact")}
                className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold rounded-full px-6 py-3 transition cursor-pointer"
              >
                Book a Discovery Call
              </button>
            </div>
      </div>
  );
};

export default TalentCategories;
