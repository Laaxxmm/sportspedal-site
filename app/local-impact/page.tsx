"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Users, Heart, Newspaper, Handshake } from 'lucide-react';

// ============================================================================
// Sub-Component: CommunityProgramsSection
// ============================================================================
const CommunityProgramsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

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
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  const programs = [
    {
      title: "Sports Equipment Drive",
      description: "Collecting and donating sports equipment to underserved communities.",
      image: "/images/community_program_1.jpg",
    },
    {
      title: "Coaching Workshops for Underprivileged Youth",
      description: "Providing free coaching workshops to young athletes from disadvantaged backgrounds.",
      image: "/images/community_program_2.jpg",
    },
    {
      title: "Community Sports Day",
      description: "Organizing a fun-filled sports day for the entire Bangalore community.",
      image: "/images/community_program_3.jpg",
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-background">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-[clamp(2rem,5vw,3.5rem)] font-heading text-foreground font-bold mb-8 text-center"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Community Programs
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {programs.map((program, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
              variants={itemVariants}
            >
              <Image
                src={program.image}
                alt={program.title}
                width={600}
                height={400}
                className="object-cover w-full h-64"
              />
              <div className="p-6">
                <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-heading text-foreground font-semibold mb-2">{program.title}</h3>
                <p className="text-[clamp(1rem,2vw,1.25rem)] font-body text-secondary">{program.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ============================================================================
// Sub-Component: PartnershipsSection
// ============================================================================
const PartnershipsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const partners = [
    {
      name: "Decathlon",
      logo: "/images/decathlon_logo.png",
      description: "Official sports equipment partner.",
    },
    {
      name: "Nike",
      logo: "/images/nike_logo.png",
      description: "Providing athletic gear and support.",
    },
    {
      name: "Sports Authority of India",
      logo: "/images/sai_logo.png",
      description: "Supporting grassroots sports development.",
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-f8fafc">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-[clamp(2rem,5vw,3.5rem)] font-heading text-foreground font-bold mb-8 text-center"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Our Partnerships
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-2xl shadow-black/10 flex flex-col items-center justify-center p-6"
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeInOut", delay: index * 0.2 } },
              }}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={150}
                height={100}
                className="object-contain mb-4"
              />
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-heading text-foreground font-semibold mb-2 text-center">{partner.name}</h3>
              <p className="text-[clamp(1rem,2vw,1.25rem)] font-body text-secondary text-center">{partner.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// Sub-Component: EventsSection
// ============================================================================
const EventsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const events = [
    {
      title: "Bangalore Youth Sports Festival",
      date: "November 18, 2024",
      location: "Kanteerava Stadium",
      description: "A multi-sport event for young athletes in Bangalore.",
      image: "/images/event_1.jpg",
    },
    {
      title: "Cricket Coaching Camp",
      date: "December 5-7, 2024",
      location: "National Cricket Academy",
      description: "Intensive cricket coaching camp for aspiring cricketers.",
      image: "/images/event_2.jpg",
    },
    {
      title: "Marathon Training Workshop",
      date: "January 12, 2025",
      location: "Cubbon Park",
      description: "Workshop to prepare for the upcoming Bangalore Marathon.",
      image: "/images/event_3.jpg",
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-background">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-[clamp(2rem,5vw,3.5rem)] font-heading text-foreground font-bold mb-8 text-center"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          Upcoming Events
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut", delay: index * 0.2 } },
              }}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <Image
                src={event.image}
                alt={event.title}
                width={600}
                height={400}
                className="object-cover w-full h-64"
              />
              <div className="p-6">
                <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-heading text-foreground font-semibold mb-2">{event.title}</h3>
                <div className="flex items-center text-secondary mb-2">
                  <Calendar className="w-4 h-4 mr-2" />
                  <p className="text-[clamp(0.875rem,1.5vw,1rem)] font-body">{event.date}</p>
                </div>
                <div className="flex items-center text-secondary mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  <p className="text-[clamp(0.875rem,1.5vw,1rem)] font-body">{event.location}</p>
                </div>
                <p className="text-[clamp(1rem,2vw,1.25rem)] font-body text-secondary">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// Sub-Component: NewsSection
// ============================================================================
const NewsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const newsArticles = [
    {
      title: "Sportspedal Launches New Training Program",
      date: "October 26, 2024",
      source: "The Bangalore Times",
      description: "Sportspedal announces the launch of a new training program for young athletes in Bangalore.",
      image: "/images/news_1.jpg",
    },
    {
      title: "Sportspedal Partners with Local Schools",
      date: "November 5, 2024",
      source: "Deccan Herald",
      description: "Sportspedal partners with local schools to promote sports education.",
      image: "/images/news_2.jpg",
    },
    {
      title: "Sportspedal Hosts Successful Community Sports Day",
      date: "November 12, 2024",
      source: "The Hindu",
      description: "Sportspedal hosts a successful community sports day, attracting hundreds of participants.",
      image: "/images/news_3.jpg",
    },
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-f8fafc">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-[clamp(2rem,5vw,3.5rem)] font-heading text-foreground font-bold mb-8 text-center"
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          In The News
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsArticles.map((article, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeInOut", delay: index * 0.2 } },
              }}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <Image
                src={article.image}
                alt={article.title}
                width={600}
                height={400}
                className="object-cover w-full h-64"
              />
              <div className="p-6">
                <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-heading text-foreground font-semibold mb-2">{article.title}</h3>
                <div className="flex items-center text-secondary mb-2">
                  <Newspaper className="w-4 h-4 mr-2" />
                  <p className="text-[clamp(0.875rem,1.5vw,1rem)] font-body">{article.date} - {article.source}</p>
                </div>
                <p className="text-[clamp(1rem,2vw,1.25rem)] font-body text-secondary">{article.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// Sub-Component: VolunteerSection
// ============================================================================
const VolunteerSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-background">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="bg-white rounded-2xl shadow-2xl shadow-black/10 p-8 md:p-12 flex flex-col items-center"
          variants={{
            hidden: { opacity: 0, scale: 0.8 },
            visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeInOut" } },
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Heart className="w-12 h-12 text-primary mb-4" />
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-heading text-foreground font-bold mb-4 text-center">
            Get Involved: Volunteer with Sportspedal
          </h2>
          <p className="text-[clamp(1rem,2vw,1.25rem)] font-body text-secondary mb-6 text-center">
            Make a difference in the lives of young athletes in Bangalore by volunteering with Sportspedal. We have a
            variety of opportunities available, from coaching to event support.
          </p>
          <Link href="/contact" className="bg-primary text-white py-3 px-6 rounded-full font-semibold hover:bg-blue-700 transition-colors duration-300">
            Volunteer Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

// ============================================================================
// Main Page Component: Page
// ============================================================================
const Page = () => {
  return (
    <div className="bg-f8fafc text-foreground">
      <CommunityProgramsSection />
      <PartnershipsSection />
      <EventsSection />
      <NewsSection />
      <VolunteerSection />
    </div>
  );
};

export default Page;