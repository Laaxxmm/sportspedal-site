"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Star, GraduationCap, Trophy, User, Camera, ChevronRight } from "lucide-react";

// =============================================================================
// Sub-Component: StudentProfile
// =============================================================================
const StudentProfile = ({ name, sports, achievements, imageUrl }: { name: string; sports: string; achievements: string; imageUrl: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="bg-white rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
      style={{
        transform: isInView ? "none" : "translateY(50px)",
        opacity: isInView ? 1 : 0,
        transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s",
      }}
    >
      <Image src={imageUrl} alt={name} width={500} height={300} className="w-full h-48 object-cover" style={{ objectFit: "cover" }} />
      <div className="p-6">
        <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-foreground mb-2">{name}</h3>
        <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)]">Sports: {sports}</p>
        <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)] mt-2">Achievements: {achievements}</p>
      </div>
    </motion.div>
  );
};

// =============================================================================
// Sub-Component: Testimonial
// =============================================================================
const Testimonial = ({ name, role, testimonial, imageUrl }: { name: string; role: string; testimonial: string; imageUrl: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="bg-white rounded-2xl shadow-2xl shadow-black/10 p-6 flex flex-col md:flex-row items-center gap-6"
      style={{
        transform: isInView ? "none" : "translateY(50px)",
        opacity: isInView ? 1 : 0,
        transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s",
      }}
    >
      <Image src={imageUrl} alt={name} width={100} height={100} className="rounded-full w-24 h-24 object-cover" style={{ objectFit: "cover" }} />
      <div>
        <h4 className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold text-foreground">{name}</h4>
        <p className="text-secondary text-[clamp(0.875rem,1.5vw,1rem)]">{role}</p>
        <p className="text-foreground text-[clamp(1rem,2vw,1.25rem)] mt-2">{testimonial}</p>
      </div>
    </motion.div>
  );
};

// =============================================================================
// Sub-Component: AchievementCard
// =============================================================================
const AchievementCard = ({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="bg-white rounded-2xl shadow-2xl shadow-black/10 p-6 flex flex-col items-center text-center"
      style={{
        transform: isInView ? "none" : "translateY(50px)",
        opacity: isInView ? 1 : 0,
        transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s",
      }}
    >
      <div className="text-primary text-4xl mb-4">{icon}</div>
      <h5 className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-semibold text-foreground">{title}</h5>
      <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)]">{description}</p>
    </motion.div>
  );
};

// =============================================================================
// Sub-Component: BeforeAfter
// =============================================================================
const BeforeAfter = ({ beforeUrl, afterUrl, label }: { beforeUrl: string; afterUrl: string; label: string }) => {
  const [slider, setSlider] = useState(50);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="relative rounded-2xl shadow-2xl shadow-black/10 overflow-hidden"
      style={{
        transform: isInView ? "none" : "translateY(50px)",
        opacity: isInView ? 1 : 0,
        transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s",
      }}
    >
      <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm text-foreground rounded-md px-3 py-1 text-sm font-medium z-10">{label}</div>
      <Image src={beforeUrl} alt="Before" width={800} height={500} className="object-cover w-full h-full" style={{ objectFit: "cover" }} />
      <div className="absolute inset-0 overflow-hidden">
        <Image src={afterUrl} alt="After" width={800} height={500} className="object-cover w-full h-full" style={{
          objectFit: "cover",
          clipPath: `polygon(0 0, ${slider}% 0, ${slider}% 100%, 0 100%)`,
        }} />
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={slider}
        onChange={(e) => setSlider(parseInt(e.target.value))}
        className="absolute bottom-4 left-0 w-full appearance-none bg-transparent cursor-pointer"
        style={{
          WebkitAppearance: "none",
          height: "5px",
          borderRadius: "5px",
          background: "#ddd",
          outline: "none",
          opacity: 0.7,
          WebkitTransition: ".2s",
          transition: "opacity .2s",
        }}
      />
    </motion.div>
  );
};

// =============================================================================
// Sub-Component: Gallery
// =============================================================================
const Gallery = ({ images }: { images: string[] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-3 gap-4"
      style={{
        transform: isInView ? "none" : "translateY(50px)",
        opacity: isInView ? 1 : 0,
        transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.2s",
      }}
    >
      {images.map((imageUrl, index) => (
        <div key={index} className="relative rounded-2xl shadow-2xl shadow-black/10 overflow-hidden">
          <Image src={imageUrl} alt={`Gallery Image ${index}`} width={500} height={300} className="object-cover w-full h-full" style={{ objectFit: "cover" }} />
        </div>
      ))}
    </motion.div>
  );
};

// =============================================================================
// Main Page Component: Page
// =============================================================================
const Page = () => {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-[clamp(3rem,8vw,6rem)] font-bold mb-6">Inspiring Success Stories</h1>
          <p className="text-secondary text-[clamp(1rem,2vw,1.25rem)] max-w-3xl">
            Read about the incredible journeys of our students and how Sportspedal helped them achieve their sporting dreams.
          </p>
        </div>
      </section>

      {/* Student Profiles Section */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-semibold mb-12 text-center">Meet Our Achievers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StudentProfile
              name="Anika Sharma"
              sports="Badminton"
              achievements="State Level Champion, National Ranking Top 10"
              imageUrl="https://images.unsplash.com/photo-1599420186946-7b6fb729944f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1974&q=80"
            />
            <StudentProfile
              name="Rohan Patel"
              sports="Cricket"
              achievements="Captain of School Team, Scored Century in Inter-School Tournament"
              imageUrl="https://images.unsplash.com/photo-1603424889474-5145a1a28a73?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1974&q=80"
            />
            <StudentProfile
              name="Priya Nair"
              sports="Swimming"
              achievements="Won Gold Medal in District Level Competition, Qualified for State Level"
              imageUrl="https://images.unsplash.com/photo-1543784091-e4496a927431?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1974&q=80"
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-semibold mb-12 text-center">What Parents Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Testimonial
              name="Mr. Sharma"
              role="Parent"
              testimonial="Sportspedal has transformed my child's passion for sports into a structured learning experience. The coaches are excellent!"
              imageUrl="https://images.unsplash.com/photo-1568602471122-78329e132c24?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1770&q=80"
            />
            <Testimonial
              name="Mrs. Patel"
              role="Parent"
              testimonial="The personalized coaching and supportive environment at Sportspedal have helped my child improve their skills and confidence."
              imageUrl="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80"
            />
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-semibold mb-12 text-center">Our Key Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AchievementCard title="Top Ranked Academy" description="Rated as the top sports education academy in Bangalore for three consecutive years." icon={<Star />} />
            <AchievementCard title="Certified Coaches" description="All our coaches are certified professionals with years of experience in their respective sports." icon={<GraduationCap />} />
            <AchievementCard title="Award Winning Programs" description="Our programs have received awards for their innovative approach to sports education." icon={<Trophy />} />
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-semibold mb-12 text-center">See the Transformation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <BeforeAfter beforeUrl="https://images.unsplash.com/photo-1517842061-6e391c129f49?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1935&q=80" afterUrl="https://images.unsplash.com/photo-1556075798-785c8427a5ca?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1974&q=80" label="Physical Fitness" />
            <BeforeAfter beforeUrl="https://images.unsplash.com/photo-1571172599448-9c2a98f47766?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1974&q=80" afterUrl="https://images.unsplash.com/photo-1518611011784-627948342096?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80" label="Skill Development" />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-semibold mb-12 text-center">Gallery</h2>
          <Gallery
            images={[
              "https://images.unsplash.com/photo-1541534741797-a42c14230a1c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2069&q=80",
              "https://images.unsplash.com/photo-1532974297666-0a3ba2385aa5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
              "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
              "https://images.unsplash.com/photo-1560272563-c8c94032268f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
              "https://images.unsplash.com/photo-1587538849759-37a6765025a8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
              "https://images.unsplash.com/photo-1583959423354-7de9955d6f2c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
            ]}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-semibold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-[clamp(1rem,2vw,1.25rem)] mb-8">Join Sportspedal today and unlock your full potential!</p>
          <Link href="/contact" className="bg-accent text-white py-3 px-6 rounded-full inline-block hover:bg-accent-dark transition-colors duration-300">
            Contact Us <ChevronRight />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Page;