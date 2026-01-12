"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CalendarCheck2,
  ChevronDown,
  Code,
  FileCode2,
  Flame,
  GitFork,
  HeartHandshake,
  LayoutDashboard,
  Lightbulb,
  Mail,
  MessageSquare,
  MonitorSmartphone,
  Palette,
  PencilLine,
  Rocket,
  Settings2,
  Share2,
  ShieldCheck,
  Sparkle,
  Star,
  Users2,
  Youtube,
} from "lucide-react";

// =================================================================================================
// Sub-Component: MissionSection
// =================================================================================================
const MissionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-foreground mb-4">
            Our Mission
          </h2>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary max-w-3xl mx-auto">
            At Sportspedal, our mission is to empower young sports enthusiasts in Bangalore
            by providing them with premium quality education and a supportive community.
            We strive to unlock their full potential and help them achieve their sporting dreams.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

// =================================================================================================
// Sub-Component: TeamSection
// =================================================================================================
const TeamSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut", staggerChildren: 0.2 } },
  };

  const memberVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };

  const teamMembers = [
    {
      name: "Aarav Patel",
      title: "Founder & CEO",
      imageUrl: "https://images.unsplash.com/photo-1534528741701-ead6d9ca3a6a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8cGVvcGxlfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=500&q=60",
    },
    {
      name: "Priya Sharma",
      title: "Head Coach",
      imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NXx8cGVvcGxlfGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=500&q=60",
    },
    {
      name: "Rohit Verma",
      title: "Marketing Director",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00d56e9f71ca?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTF8fHBlb3BsZXxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=500&q=60",
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-f8fafc">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-foreground mb-8">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center p-6 rounded-2xl shadow-2xl shadow-black/10"
                variants={memberVariants}
              >
                <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4">
                  <Image
                    src={member.imageUrl}
                    alt={member.name}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-foreground">{member.name}</h3>
                <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary">{member.title}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// =================================================================================================
// Sub-Component: ValuesSection
// =================================================================================================
const ValuesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut", staggerChildren: 0.2 } },
  };

  const valueVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
  };

  const values = [
    {
      title: "Excellence",
      description:
        "We are committed to providing the highest quality sports education and training.",
      icon: Star,
    },
    {
      title: "Integrity",
      description:
        "We uphold the highest ethical standards in all our interactions and practices.",
      icon: ShieldCheck,
    },
    {
      title: "Community",
      description:
        "We foster a supportive and inclusive community where everyone can thrive.",
      icon: Users2,
    },
    {
      title: "Innovation",
      description:
        "We embrace innovative approaches to enhance our programs and services.",
      icon: Lightbulb,
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-foreground mb-8">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center p-6 rounded-2xl shadow-2xl shadow-black/10"
                variants={valueVariants}
              >
                <value.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-foreground">{value.title}</h3>
                <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// =================================================================================================
// Sub-Component: ImpactSection
// =================================================================================================
const ImpactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  const impactData = [
    { label: "Students Trained", value: 500, icon: Users2 },
    { label: "Coaches Certified", value: 50, icon: Award },
    { label: "Workshops Conducted", value: 120, icon: CalendarCheck2 },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-f8fafc">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-foreground mb-8">
            Our Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {impactData.map((item, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center p-6 rounded-2xl shadow-2xl shadow-black/10"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut" } },
                }}
              >
                <item.icon className="w-10 h-10 text-primary mb-4" />
                <div className="text-[clamp(2rem,5vw,3rem)] font-bold text-foreground">{item.value}+</div>
                <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// =================================================================================================
// Sub-Component: CareersSection
// =================================================================================================
const CareersSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center"
          variants={variants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-foreground mb-4">
            Careers
          </h2>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary max-w-3xl mx-auto mb-8">
            Join our passionate team and help us shape the future of sports education.
            Explore current openings and become a part of Sportspedal.
          </p>
          <Link href="/careers" className="inline-flex items-center px-6 py-3 text-[clamp(1rem,2vw,1.25rem)] font-semibold text-white bg-primary rounded-2xl hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
            View Openings <ArrowRight className="ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

// =================================================================================================
// Main Page Component
// =================================================================================================
const Page = () => {
  return (
    <div className="bg-f8fafc text-foreground">
      <MissionSection />
      <TeamSection />
      <ValuesSection />
      <ImpactSection />
      <CareersSection />
    </div>
  );
};

export default Page;