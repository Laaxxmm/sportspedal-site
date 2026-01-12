"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

// Contact Form Component
const ContactForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Implement your form submission logic here (e.g., sending an email)
        console.log('Form submitted:', { name, email, message });
        // Clear the form after submission (optional)
        setName('');
        setEmail('');
        setMessage('');
    };

    return (
        <motion.div
            className="bg-white rounded-2xl shadow-2xl shadow-black/10 p-6 md:p-8 lg:p-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-foreground mb-6">Send us a message</h3>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Your Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        className="mt-1 p-2 w-full border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Your Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        className="mt-1 p-2 w-full border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                        Your Message
                    </label>
                    <textarea
                        id="message"
                        rows={4}
                        className="mt-1 p-2 w-full border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary sm:text-sm"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="bg-primary text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors duration-300"
                >
                    Submit
                </button>
            </form>
        </motion.div>
    );
};

// Contact Info Component
const ContactInfo = () => {
    return (
        <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
        >
            <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-semibold text-foreground">Contact Information</h3>
            <div className="flex items-center space-x-3">
                <MapPin className="text-secondary w-6 h-6" />
                <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary">
                    123 Sports Avenue, Bangalore, India
                </p>
            </div>
            <div className="flex items-center space-x-3">
                <Phone className="text-secondary w-6 h-6" />
                <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary">
                    +91 9876543210
                </p>
            </div>
            <div className="flex items-center space-x-3">
                <Mail className="text-secondary w-6 h-6" />
                <p className="text-[clamp(1rem,2vw,1.25rem)] text-secondary">
                    info@sportspedal.com
                </p>
            </div>
            <div className="flex space-x-4">
                <Link href="#" className="hover:text-primary transition-colors duration-300">
                    <Instagram className="w-6 h-6" />
                </Link>
                <Link href="#" className="hover:text-primary transition-colors duration-300">
                    <Facebook className="w-6 h-6" />
                </Link>
                <Link href="#" className="hover:text-primary transition-colors duration-300">
                    <Twitter className="w-6 h-6" />
                </Link>
            </div>
        </motion.div>
    );
};

// Main Page Component
const Page = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"]
    });

    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <div className="bg-background min-h-screen text-foreground" ref={containerRef}>
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(61,90,254,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(61,90,254,0.03)_1px,transparent_1px)] bg-[length:60px_60px] z-0" />

            <motion.div
                style={{ y: backgroundY }}
                className="absolute inset-0 bg-[url('/stadium.jpg')] bg-cover bg-center opacity-20 z-1"
            />

            <div className="relative z-20">
                <section className="py-24 md:py-32">
                    <div className="container mx-auto px-4">
                        <h1 className="text-[clamp(3rem,8vw,6rem)] font-bold text-center mb-8">Contact Us</h1>
                        <p className="text-[clamp(1rem,2vw,1.25rem)] text-center text-secondary max-w-3xl mx-auto">
                            We're here to help!  Reach out with any questions about our sports education programs, enrollment, or anything else.
                        </p>
                    </div>
                </section>

                <section className="py-24 md:py-32">
                    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
                        <ContactForm />
                        <ContactInfo />
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Page;