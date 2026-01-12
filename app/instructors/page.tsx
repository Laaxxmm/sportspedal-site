"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { Image as NextImage } from 'next/image';
import Link from 'next/link';
import { User, Mail, Phone, MapPin, Star, Calendar, Trophy, Award, CheckCircle } from 'lucide-react';

// =========================================================================
// INSTRUCTOR PROFILE CARD COMPONENT
// =========================================================================

const InstructorProfileCard = ({ instructor }: { instructor: Instructor }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="bg-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden flex flex-col md:flex-row gap-4 p-6 md:p-8"
    >
      <div className="relative w-full md:w-64 h-48 md:h-64 rounded-2xl overflow-hidden">
        <NextImage
          src={instructor.image}
          alt={instructor.name}
          fill
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 768px) 100vw, 250px"
        />
      </div>
      <div className="flex flex-col justify-between">
        <div>
          <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-foreground">{instructor.name}</h3>
          <p className="text-secondary mt-1">{instructor.title}</p>
          <div className="mt-4 flex items-center gap-2">
            <Star className="text-accent h-5 w-5" />
            <span className="text-sm text-muted">Rating: {instructor.rating} ({instructor.reviewCount} reviews)</span>
          </div>
          <p className="mt-4 text-gray-700">{instructor.bio}</p>
        </div>
        <div className="mt-4 flex justify-end">
          <Link href={`mailto:${instructor.email}`} className="text-primary hover:text-blue-700 transition-colors duration-300 flex items-center gap-1">
            <Mail className="h-4 w-4" /> Contact
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

// =========================================================================
// QUALIFICATIONS SECTION COMPONENT
// =========================================================================

const QualificationsSection = ({ qualifications }: { qualifications: string[] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0, y: 50, staggerChildren: 0.1 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="mt-8"
    >
      <h4 className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold text-foreground mb-4">Qualifications</h4>
      <ul className="list-disc list-inside text-secondary">
        {qualifications.map((qualification, index) => (
          <motion.li variants={itemVariants} key={index} className="mb-2">{qualification}</motion.li>
        ))}
      </ul>
    </motion.div>
  );
};


// =========================================================================
// EXPERIENCE SECTION COMPONENT
// =========================================================================

const ExperienceSection = ({ experience }: { experience: string[] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0, y: 50, staggerChildren: 0.1 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="mt-8"
    >
      <h4 className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold text-foreground mb-4">Experience</h4>
      <ul className="list-disc list-inside text-secondary">
        {experience.map((exp, index) => (
          <motion.li variants={itemVariants} key={index} className="mb-2">{exp}</motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

// =========================================================================
// TESTIMONIALS SECTION COMPONENT
// =========================================================================

const TestimonialsSection = ({ testimonials }: { testimonials: Testimonial[] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0, y: 50, staggerChildren: 0.1 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="mt-8"
    >
      <h4 className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold text-foreground mb-4">Testimonials</h4>
      <div className="space-y-4">
        {testimonials.map((testimonial, index) => (
          <motion.div variants={itemVariants} key={index} className="bg-gray-100 p-4 rounded-md">
            <p className="text-secondary italic">"{testimonial.text}"</p>
            <p className="text-sm text-muted mt-2">- {testimonial.author}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

// =========================================================================
// CONTACT INSTRUCTOR SECTION COMPONENT
// =========================================================================

const ContactInstructor = ({ email, phone }: { email: string, phone: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0, y: 50, staggerChildren: 0.1 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="mt-8"
    >
      <h4 className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold text-foreground mb-4">Contact Instructor</h4>
      <div className="space-y-2">
        <motion.div variants={itemVariants} className="flex items-center gap-2">
          <Mail className="text-primary h-5 w-5" />
          <a href={`mailto:${email}`} className="text-secondary hover:text-primary transition-colors duration-300">{email}</a>
        </motion.div>
        <motion.div variants={itemVariants} className="flex items-center gap-2">
          <Phone className="text-primary h-5 w-5" />
          <a href={`tel:${phone}`} className="text-secondary hover:text-primary transition-colors duration-300">{phone}</a>
        </motion.div>
      </div>
    </motion.div>
  );
};

// =========================================================================
// INSTRUCTOR PROFILES SECTION COMPONENT
// =========================================================================

const InstructorProfilesSection = ({ instructors }: { instructors: Instructor[] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0, y: 50, staggerChildren: 0.1 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeInOut",
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="grid grid-cols-1 gap-8"
    >
      {instructors.map((instructor) => (
        <InstructorProfileCard key={instructor.id} instructor={instructor} />
      ))}
    </motion.div>
  );
};

// =========================================================================
// PAGE COMPONENT
// =========================================================================

interface Instructor {
  id: number;
  name: string;
  title: string;
  image: string;
  rating: number;
  reviewCount: number;
  bio: string;
  qualifications: string[];
  experience: string[];
  testimonials: Testimonial[];
  email: string;
  phone: string;
}

interface Testimonial {
  text: string;
  author: string;
}

const Page: React.FC = () => {
  const instructorsData: Instructor[] = [
    {
      id: 1,
      name: 'Anika Sharma',
      title: 'Lead Basketball Coach',
      image: '/anika.jpg',
      rating: 4.8,
      reviewCount: 125,
      bio: 'Anika has been coaching basketball for over 10 years, specializing in youth development and competitive strategies.',
      qualifications: ['Certified Basketball Coach', 'Masters in Sports Science', 'First Aid Certified'],
      experience: ['Head Coach, Bangalore Youth League (2015-Present)', 'Assistant Coach, State Basketball Team (2013-2015)'],
      testimonials: [
        { text: 'Anika is an amazing coach! My son has improved so much under her guidance.', author: 'Rajesh Kumar' },
        { text: 'Her training sessions are always engaging and challenging. Highly recommended!', author: 'Priya Patel' },
      ],
      email: 'anika.sharma@sportspedal.com',
      phone: '+919876543210',
    },
    {
      id: 2,
      name: 'Rohan Verma',
      title: 'Senior Cricket Instructor',
      image: '/rohan.jpg',
      rating: 4.9,
      reviewCount: 150,
      bio: 'Rohan is a former professional cricketer with extensive experience in batting and fielding techniques.',
      qualifications: ['Level 3 Cricket Coaching Certification', 'Bachelor of Physical Education', 'Sports Nutritionist'],
      experience: ['Captain, University Cricket Team (2010-2012)', 'Cricket Coach, National Cricket Academy (2015-Present)'],
      testimonials: [
        { text: 'Rohan sir is the best cricket coach I have ever had. He knows how to bring out the best in his students.', author: 'Vikram Singh' },
        { text: 'His insights into the game are invaluable. I have learned so much from him.', author: 'Sneha Reddy' },
      ],
      email: 'rohan.verma@sportspedal.com',
      phone: '+918765432109',
    },
    {
      id: 3,
      name: 'Lakshmi Srinivasan',
      title: 'Yoga and Fitness Trainer',
      image: '/lakshmi.jpg',
      rating: 4.7,
      reviewCount: 110,
      bio: 'Lakshmi is a certified yoga instructor and fitness trainer with a focus on holistic wellness and mindful movement.',
      qualifications: ['Certified Yoga Instructor (RYT-500)', 'Certified Personal Trainer', 'Diploma in Naturopathy'],
      experience: ['Yoga Instructor, Wellness Center (2014-Present)', 'Fitness Trainer, Corporate Wellness Programs (2016-2018)'],
      testimonials: [
        { text: 'Lakshmi maam is an excellent yoga teacher. Her classes are both relaxing and energizing.', author: 'Anita Menon' },
        { text: 'Her fitness programs are tailored to individual needs and goals. I highly recommend her!', author: 'Karthik Iyer' },
      ],
      email: 'lakshmi.srinivasan@sportspedal.com',
      phone: '+917654321098',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="bg-background min-h-screen text-foreground"
    >
      <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />

      <motion.header
        variants={itemVariants}
        className="py-6 bg-white/90 backdrop-blur-md sticky top-0 z-40 shadow-sm"
      >
        <div className="container mx-auto px-4">
          <Link href="/" className="text-2xl font-bold text-primary">
            Sportspedal
          </Link>
        </div>
      </motion.header>

      <motion.main variants={itemVariants} className="container mx-auto px-4 py-12 relative z-20">
        <motion.section
          variants={itemVariants}
          className="text-center mb-16"
        >
          <h1 className="text-[clamp(3rem, 8vw, 6rem)] font-extrabold text-foreground mb-4">
            Meet Our Expert Instructors
          </h1>
          <p className="text-[clamp(1rem, 2vw, 1.25rem)] text-secondary">
            Learn from the best in the field. Our instructors are dedicated to helping you achieve your sports goals.
          </p>
        </motion.section>

        <InstructorProfilesSection instructors={instructorsData} />

        {/* Example of using qualification and experience sections for the first instructor */}
        {instructorsData.length > 0 && (
          <>
            <QualificationsSection qualifications={instructorsData[0].qualifications} />
            <ExperienceSection experience={instructorsData[0].experience} />
            <TestimonialsSection testimonials={instructorsData[0].testimonials} />
            <ContactInstructor email={instructorsData[0].email} phone={instructorsData[0].phone} />
          </>
        )}
      </motion.main>

      <motion.footer
        variants={itemVariants}
        className="bg-gray-100 py-8 text-center text-secondary relative z-20"
      >
        <p>&copy; {new Date().getFullYear()} Sportspedal. All rights reserved.</p>
      </motion.footer>
    </motion.div>
  );
};

export default Page;