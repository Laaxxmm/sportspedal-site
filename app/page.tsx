"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { ArrowRight, PlayCircle, GraduationCap, Users, Lightbulb, CheckCircle } from 'lucide-react';

// ==========================================================================================
// HeroSection Component
// ==========================================================================================
const HeroSection = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const words = "Ignite Your Passion. Master Your Game.".split(" ");
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const word = {
    hidden: {
      opacity: 0,
      y: 50,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section
      ref={heroRef}
      className="relative h-[calc(100vh-80px)] md:h-[calc(100vh-120px)] flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />

      <motion.div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url(/hero-bg.jpg)`, y: bgY }}
      />

      <div className="absolute inset-0 bg-black/40 z-10" />

      <div className="container max-w-6xl mx-auto text-center relative z-20">
        <motion.h1
          className="text-white font-heading text-[clamp(3rem, 8vw, 6rem)] font-bold leading-tight mb-4"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {words.map((wordItem, index) => (
            <motion.span key={index} variants={word} className="inline-block mr-2">
              {wordItem}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p
          className="text-gray-300 text-[clamp(1rem, 2vw, 1.25rem)] mb-8"
          style={{ y: textY }}
        >
          Unlock your athletic potential with Sportspedal's expert-led sports education programs.
        </motion.p>
        <motion.div style={{ y: textY }}>
          <Link href="/courses" className="bg-primary hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl inline-flex items-center transition-colors duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50">
            Explore Courses <ArrowRight className="ml-2" size={20} />
          </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <motion.a href="#" className="text-white hover:text-gray-300 transition-colors duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 5.25l-7.5 7.5-7.5-7.5m15 6l-7.5 7.5-7.5-7.5" />
          </svg>
        </motion.a>
      </div>
    </motion.section>
  );
};

// ==========================================================================================
// AboutSection Component
// ==========================================================================================
const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut", staggerChildren: 0.15 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <motion.section ref={ref} className="py-24 md:py-32 bg-white" id="about">
      <div className="container max-w-7xl mx-auto">
        <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center" variants={variants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          <motion.div className="relative" variants={item}>
            <Image
              src="/about-image.jpg"
              alt="About Sportspedal"
              width={600}
              height={400}
              className="rounded-2xl shadow-2xl shadow-black/10"
              style={{ objectFit: 'cover' }}
            />
          </motion.div>
          <motion.div variants={item}>
            <h2 className="text-foreground font-heading text-[clamp(2rem, 5vw, 3.5rem)] font-bold leading-tight mb-6">
              About Sportspedal
            </h2>
            <p className="text-secondary text-[clamp(1rem, 2vw, 1.25rem)] mb-8">
              Sportspedal is dedicated to providing high-quality sports education to aspiring athletes in Bangalore. Our mission is to nurture talent, build character, and foster a lifelong love for sports.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center">
                <CheckCircle className="text-primary mr-2" size={20} /> Expert Coaches
              </li>
              <li className="flex items-center">
                <CheckCircle className="text-primary mr-2" size={20} /> Structured Curriculum
              </li>
              <li className="flex items-center">
                <CheckCircle className="text-primary mr-2" size={20} /> State-of-the-Art Facilities
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

// ==========================================================================================
// CoursesSection Component
// ==========================================================================================
const CoursesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const courses = [
    { id: 1, title: "Cricket Mastery Program", description: "Develop your batting and bowling skills with our comprehensive cricket program.", image: "/course-cricket.jpg" },
    { id: 2, title: "Basketball Excellence Course", description: "Enhance your dribbling, shooting, and defensive techniques in basketball.", image: "/course-basketball.jpg" },
    { id: 3, title: "Badminton Pro Training", description: "Master the fundamentals and advanced strategies of badminton with expert coaching.", image: "/course-badminton.jpg" },
  ];

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut", staggerChildren: 0.15 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <motion.section ref={ref} className="py-24 md:py-32 bg-gray-100" id="courses">
      <div className="container max-w-7xl mx-auto">
        <motion.h2 className="text-foreground font-heading text-[clamp(2rem, 5vw, 3.5rem)] font-bold leading-tight mb-12 text-center" variants={item} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          Our Courses
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course) => (
            <motion.div key={course.id} className="bg-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden" variants={variants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
              <Image
                src={course.image}
                alt={course.title}
                width={500}
                height={300}
                className="object-cover h-48 w-full"
                style={{ objectFit: 'cover' }}
              />
              <div className="p-6">
                <h3 className="text-foreground font-semibold text-[clamp(1.5rem, 3vw, 2rem)] mb-3">{course.title}</h3>
                <p className="text-secondary text-[clamp(1rem, 2vw, 1.25rem)] mb-4">{course.description}</p>
                <Link href="#" className="text-primary hover:text-blue-700 font-medium inline-flex items-center transition-colors duration-300">
                  Learn More <ArrowRight className="ml-2" size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// ==========================================================================================
// TestimonialsSection Component
// ==========================================================================================
const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const testimonials = [
    { id: 1, name: "Priya Sharma", role: "Parent", testimonial: "Sportspedal has transformed my child's passion for sports into a structured learning experience. The coaches are excellent!" },
    { id: 2, name: "Arjun Patel", role: "Student", testimonial: "The courses are well-designed and the facilities are top-notch. I've improved my skills significantly." },
    { id: 3, name: "Sneha Reddy", role: "Student", testimonial: "I highly recommend Sportspedal to anyone looking to take their sports skills to the next level. The community is very supportive." },
  ];

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut", staggerChildren: 0.15 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <motion.section ref={ref} className="py-24 md:py-32 bg-white" id="testimonials">
      <div className="container max-w-7xl mx-auto">
        <motion.h2 className="text-foreground font-heading text-[clamp(2rem, 5vw, 3.5rem)] font-bold leading-tight mb-12 text-center" variants={item} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          Testimonials
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <motion.div key={testimonial.id} className="bg-gray-100 rounded-2xl shadow-2xl shadow-black/10 p-6" variants={variants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
              <p className="text-secondary text-[clamp(1rem, 2vw, 1.25rem)] italic mb-4">"{testimonial.testimonial}"</p>
              <div className="flex items-center">
                <div className="ml-4">
                  <p className="text-foreground font-medium">{testimonial.name}</p>
                  <p className="text-muted text-[clamp(0.875rem, 1.5vw, 1rem)]">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// ==========================================================================================
// CTASection Component
// ==========================================================================================
const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut", staggerChildren: 0.15 } },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <motion.section ref={ref} className="py-24 md:py-32 bg-primary" id="cta">
      <div className="container max-w-7xl mx-auto text-center">
        <motion.h2 className="text-white font-heading text-[clamp(2rem, 5vw, 3.5rem)] font-bold leading-tight mb-8" variants={variants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          Ready to Elevate Your Game?
        </motion.h2>
        <motion.p className="text-gray-200 text-[clamp(1rem, 2vw, 1.25rem)] mb-8" variants={item} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          Join Sportspedal today and unlock your full athletic potential. Enroll now and take the first step towards sports excellence.
        </motion.p>
        <motion.div variants={item} initial="hidden" animate={isInView ? "visible" : "hidden"}>
          <Link href="/courses" className="bg-accent hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-xl inline-flex items-center transition-colors duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-opacity-50">
            Enroll Now <ArrowRight className="ml-2" size={20} />
          </Link>
        </motion.div>
      </div>
    </motion.section>
  );
};

// ==========================================================================================
// Page Component
// ==========================================================================================
const Page = () => {
  return (
    <div className="bg-background overflow-hidden">
      <HeroSection />
      <AboutSection />
      <CoursesSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
};

export default Page;