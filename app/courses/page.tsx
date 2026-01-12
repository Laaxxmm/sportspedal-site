"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useAnimation } from "framer-motion";
import { Calendar, Clock, User, MapPin, GraduationCap, Star, CheckCircle } from "lucide-react";

// =================================================================================================
// Sub-Component: CourseCard
// =================================================================================================
const CourseCard = ({ course }: { course: CourseType }) => {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
      whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
      whileFocus={{ scale: 1.05, transition: { duration: 0.3 } }}
    >
      <Image src={course.image} alt={course.title} width={600} height={400} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-foreground mb-2">{course.title}</h3>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary mb-4">{course.description.substring(0, 100)}...</p>
        <div className="flex items-center justify-between">
          <span className="text-[clamp(0.875rem,1.5vw,1rem)] text-muted">
            <Clock className="inline-block w-4 h-4 mr-1" /> {course.duration}
          </span>
          <span className="text-[clamp(0.875rem,1.5vw,1rem)] font-semibold text-primary">${course.price}</span>
        </div>
      </div>
      <Link href={`/courses/${course.id}`} className="block bg-primary text-white text-center py-3 hover:bg-blue-600 transition-colors duration-300">
        Learn More
      </Link>
    </motion.div>
  );
};

// =================================================================================================
// Sub-Component: CourseDetail
// =================================================================================================
const CourseDetail = ({ course }: { course: CourseType }) => {
  return (
    <motion.div className="bg-white rounded-2xl shadow-2xl shadow-black/10 p-8">
      <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-semibold text-foreground mb-4">{course.title}</h2>
      <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary mb-6">{course.description}</p>

      <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-foreground mb-3">Key Features</h3>
      <ul className="list-disc list-inside text-[clamp(1rem,2vw,1.25rem)] text-secondary mb-4">
        {course.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>

      <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-foreground mb-3">What You'll Learn</h3>
      <ul className="list-disc list-inside text-[clamp(1rem,2vw,1.25rem)] text-secondary mb-6">
        {course.learningOutcomes.map((outcome, index) => (
          <li key={index}>{outcome}</li>
        ))}
      </ul>

      <div className="flex items-center gap-4">
        <span className="text-[clamp(0.875rem,1.5vw,1rem)] text-muted">
          <Clock className="inline-block w-4 h-4 mr-1" /> {course.duration}
        </span>
        <span className="text-[clamp(0.875rem,1.5vw,1rem)] text-muted">
          <User className="inline-block w-4 h-4 mr-1" /> {course.instructor}
        </span>
      </div>
    </motion.div>
  );
};

// =================================================================================================
// Sub-Component: InstructorCard
// =================================================================================================
const InstructorCard = ({ instructor }: { instructor: InstructorType }) => {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
      whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
      whileFocus={{ scale: 1.05, transition: { duration: 0.3 } }}
    >
      <Image src={instructor.image} alt={instructor.name} width={400} height={400} className="w-full h-64 object-cover" />
      <div className="p-6">
        <h3 className="text-[clamp(1.25rem,3vw,2rem)] font-semibold text-foreground mb-2">{instructor.name}</h3>
        <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary mb-4">{instructor.bio.substring(0, 100)}...</p>
        <div className="flex items-center justify-between">
          <span className="text-[clamp(0.875rem,1.5vw,1rem)] text-muted">
            <GraduationCap className="inline-block w-4 h-4 mr-1" /> {instructor.experience} Years
          </span>
        </div>
      </div>
    </motion.div>
  );
};

// =================================================================================================
// Sub-Component: ScheduleTable
// =================================================================================================
const ScheduleTable = ({ schedule }: { schedule: ScheduleType[] }) => {
  return (
    <motion.div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-border bg-white rounded-2xl shadow-2xl shadow-black/10">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-[clamp(1rem,2vw,1.25rem)] font-medium text-foreground uppercase tracking-wider">Day</th>
            <th className="px-6 py-3 text-left text-[clamp(1rem,2vw,1.25rem)] font-medium text-foreground uppercase tracking-wider">Time</th>
            <th className="px-6 py-3 text-left text-[clamp(1rem,2vw,1.25rem)] font-medium text-foreground uppercase tracking-wider">Activity</th>
            <th className="px-6 py-3 text-left text-[clamp(1rem,2vw,1.25rem)] font-medium text-foreground uppercase tracking-wider">Location</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-border">
          {schedule.map((item, index) => (
            <tr key={index}>
              <td className="px-6 py-4 whitespace-nowrap text-[clamp(0.875rem,1.5vw,1rem)] text-secondary">{item.day}</td>
              <td className="px-6 py-4 whitespace-nowrap text-[clamp(0.875rem,1.5vw,1rem)] text-secondary">{item.time}</td>
              <td className="px-6 py-4 whitespace-nowrap text-[clamp(0.875rem,1.5vw,1rem)] text-secondary">{item.activity}</td>
              <td className="px-6 py-4 whitespace-nowrap text-[clamp(0.875rem,1.5vw,1rem)] text-secondary">{item.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
};

// =================================================================================================
// Sub-Component: PricingCard
// =================================================================================================
const PricingCard = ({ pricing }: { pricing: PricingType }) => {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-2xl shadow-black/10 p-8 text-center"
      whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
      whileFocus={{ scale: 1.05, transition: { duration: 0.3 } }}
    >
      <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-foreground mb-4">{pricing.plan}</h3>
      <div className="text-[clamp(2.5rem,5vw,4rem)] font-bold text-primary mb-4">${pricing.price}</div>
      <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary mb-6">{pricing.description}</p>
      <ul className="mb-6">
        {pricing.features.map((feature, index) => (
          <li key={index} className="flex items-center justify-center text-[clamp(1rem,2vw,1.25rem)] text-secondary py-2">
            <CheckCircle className="w-5 h-5 mr-2 text-primary" /> {feature}
          </li>
        ))}
      </ul>
      <button className="bg-primary text-white py-3 px-6 rounded-xl hover:bg-blue-600 transition-colors duration-300">
        Get Started
      </button>
    </motion.div>
  );

};

// =================================================================================================
// Main Page Component
// =================================================================================================
const Page = () => {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  const courses = [
    {
      id: "1",
      title: "Football Fundamentals",
      description: "Learn the basics of football, from passing and shooting to defending and tactics.",
      image: "/football.jpg",
      duration: "8 weeks",
      price: 299,
      instructor: "John Doe",
      features: ["Expert Coaching", "State-of-the-art Facilities", "Personalized Training Plans"],
      learningOutcomes: ["Master basic football skills", "Improve your fitness and stamina", "Understand football tactics and strategies"],
    },
    {
      id: "2",
      title: "Basketball Mastery",
      description: "Develop your basketball skills with our comprehensive training program.",
      image: "/basketball.jpg",
      duration: "10 weeks",
      price: 349,
      instructor: "Jane Smith",
      features: ["Experienced Instructors", "Modern Training Equipment", "Competitive Games"],
      learningOutcomes: ["Enhance your dribbling and shooting skills", "Improve your court awareness", "Learn advanced basketball techniques"],
    },
    {
      id: "3",
      title: "Cricket Academy",
      description: "Join our cricket academy and become a skilled cricketer.",
      image: "/cricket.jpg",
      duration: "12 weeks",
      price: 399,
      instructor: "Mike Johnson",
      features: ["Professional Coaching", "Excellent Pitch Conditions", "Regular Match Practice"],
      learningOutcomes: ["Improve your batting and bowling techniques", "Develop your fielding skills", "Understand cricket strategies"],
    },
  ];

  const instructors = [
    {
      name: "John Doe",
      bio: "Experienced football coach with a passion for developing young talent.",
      image: "/instructor1.jpg",
      experience: 10,
    },
    {
      name: "Jane Smith",
      bio: "Dedicated basketball instructor with a proven track record of success.",
      image: "/instructor2.jpg",
      experience: 8,
    },
    {
      name: "Mike Johnson",
      bio: "Professional cricket coach with years of experience training top players.",
      image: "/instructor3.jpg",
      experience: 12,
    },
  ];

  const schedule = [
    {
      day: "Monday",
      time: "6:00 PM - 8:00 PM",
      activity: "Football Training",
      location: "Sports Complex",
    },
    {
      day: "Tuesday",
      time: "6:00 PM - 8:00 PM",
      activity: "Basketball Training",
      location: "Indoor Court",
    },
    {
      day: "Wednesday",
      time: "6:00 PM - 8:00 PM",
      activity: "Cricket Training",
      location: "Cricket Ground",
    },
  ];

  const pricing = [
    {
      plan: "Basic",
      price: 99,
      description: "Access to fundamental training sessions.",
      features: ["Basic Training", "Limited Access", "Beginner Level"],
    },
    {
      plan: "Standard",
      price: 199,
      description: "Comprehensive training program for skill development.",
      features: ["Advanced Training", "Full Access", "Intermediate Level"],
    },
    {
      plan: "Premium",
      price: 299,
      description: "Personalized coaching and exclusive resources.",
      features: ["Expert Coaching", "Exclusive Resources", "Advanced Level"],
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      className="bg-f8fafc text-foreground min-h-screen overflow-hidden"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />

      <section className="py-24 md:py-32 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 className="text-[clamp(3rem,8vw,6rem)] font-bold text-center mb-12" variants={item}>
            Our Courses
          </motion.h1>

          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" variants={container}>
            {courses.map((course) => (
              <motion.div variants={item} key={course.id}>
                <CourseCard course={course} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32 relative z-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-center mb-12" variants={item}>
            Course Details
          </motion.h2>

          {courses.map((course) => (
            <motion.div variants={item} key={course.id}>
              <CourseDetail course={course} />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 md:py-32 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-center mb-12" variants={item}>
            Our Instructors
          </motion.h2>

          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" variants={container}>
            {instructors.map((instructor) => (
              <motion.div variants={item} key={instructor.name}>
                <InstructorCard instructor={instructor} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32 relative z-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-center mb-12" variants={item}>
            Course Schedule
          </motion.h2>

          <motion.div variants={item}>
            <ScheduleTable schedule={schedule} />
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-center mb-12" variants={item}>
            Pricing
          </motion.h2>

          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" variants={container}>
            {pricing.map((pricing) => (
              <motion.div variants={item} key={pricing.plan}>
                <PricingCard pricing={pricing} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Page;

// =================================================================================================
// Types
// =================================================================================================

type CourseType = {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  price: number;
  instructor: string;
  features: string[];
  learningOutcomes: string[];
};

type InstructorType = {
  name: string;
  bio: string;
  image: string;
  experience: number;
};

type ScheduleType = {
  day: string;
  time: string;
  activity: string;
  location: string;
};

type PricingType = {
  plan: string;
  price: number;
  description: string;
  features: string[];
};