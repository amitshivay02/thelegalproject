'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Scale,
  BookOpen,
  GraduationCap,
  Users,
  Trophy,
  Clock,
  CheckCircle,
  ArrowRight,
  Play,
  Star,
  Menu,
  X,
  MapPin,
  Mail,
  Phone,
  ChevronRight,
  Target,
  Brain,
  FileText,
  Sparkles,
  Shield,
  Zap,
} from 'lucide-react';

const courses = [
  {
    id: 1,
    title: 'CLAT Daily Practice (Free)',
    instructor: 'Sourabh Kartikey',
    initials: 'SK',
    badge: 'Free',
    badgeColor: 'bg-emerald-500',
    price: 'Free',
    priceOriginal: null,
    image: 'https://images.unsplash.com/photo-1588912914078-2fe5224fd8b8?w=600&h=340&fit=crop',
    category: 'Practice',
  },
  {
    id: 2,
    title: 'Legal Reasoning Masterclass',
    instructor: 'Sourabh Kartikey',
    initials: 'SK',
    badge: 'Hustler Batch 2027',
    badgeColor: 'bg-amber-500',
    price: '₹4,999',
    priceOriginal: '₹9,999',
    image: 'https://images.unsplash.com/photo-1633158107605-b2147a7c09db?w=600&h=340&fit=crop',
    category: 'Course',
  },
  {
    id: 3,
    title: 'Quantitative Techniques for CLAT',
    instructor: 'Sourabh Kartikey',
    initials: 'SK',
    badge: 'Popular',
    badgeColor: 'bg-blue-500',
    price: '₹2,499',
    priceOriginal: '₹5,999',
    image: 'https://images.unsplash.com/photo-1762330916233-221b49fce7f5?w=600&h=340&fit=crop',
    category: 'Course',
  },
  {
    id: 4,
    title: 'Current Affairs & GK (Free)',
    instructor: 'Sourabh Kartikey',
    initials: 'SK',
    badge: 'Free',
    badgeColor: 'bg-emerald-500',
    price: 'Free',
    priceOriginal: null,
    image: 'https://images.pexels.com/photos/6684506/pexels-photo-6684506.jpeg?w=600&h=340&fit=crop',
    category: 'Practice',
  },
  {
    id: 5,
    title: 'English & Comprehension Pro',
    instructor: 'Sourabh Kartikey',
    initials: 'SK',
    badge: 'Hustler Batch 2027',
    badgeColor: 'bg-amber-500',
    price: '₹3,499',
    priceOriginal: '₹6,999',
    image: 'https://images.unsplash.com/photo-1588912914078-2fe5224fd8b8?w=600&h=340&fit=crop',
    category: 'Course',
  },
  {
    id: 6,
    title: 'Full CLAT Mock Test Series',
    instructor: 'Sourabh Kartikey',
    initials: 'SK',
    badge: 'New',
    badgeColor: 'bg-violet-500',
    price: '₹1,999',
    priceOriginal: '₹3,999',
    image: 'https://images.unsplash.com/photo-1633158107605-b2147a7c09db?w=600&h=340&fit=crop',
    category: 'Mock Tests',
  },
];

const stats = [
  { icon: Clock, label: 'Daily Free Practice', desc: 'New questions every day' },
  { icon: GraduationCap, label: 'Expert Faculty', desc: 'NLU alumni & toppers' },
  { icon: Target, label: 'CLAT Specific', desc: 'Tailored for CLAT pattern' },
  { icon: FileText, label: 'Mock Tests', desc: 'Comprehensive test series' },
];

const features = [
  {
    icon: Brain,
    title: 'Structured Legal Reasoning',
    description: 'Master logical and analytical reasoning with our proprietary framework designed for CLAT aspirants.',
  },
  {
    icon: Zap,
    title: 'Daily Practice & PYQs',
    description: 'Build consistency with fresh daily practice sets and curated previous year questions with detailed solutions.',
  },
  {
    icon: Shield,
    title: 'Expert Mentorship',
    description: 'Get guided by NLU alumni who have cracked CLAT themselves. Real experience, real strategies.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Analytics',
    description: 'Track your progress with intelligent analytics that pinpoint your weaknesses and optimize your study plan.',
  },
];

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'CLAT', href: '#clat' },
  { label: 'Courses', href: '#courses' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ===================== NAVIGATION BAR ===================== */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-100'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-4">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="#home" className="flex items-center gap-2">
                <Scale className="h-7 w-7 text-amber-500" />
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  The Legal Project
                </span>
              </a>
            </div>

            {/* Center Nav Links - Desktop */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right Buttons - Desktop */}
            <div className="hidden md:flex items-center gap-3">
              <Button variant="ghost" className="text-slate-700 hover:text-slate-900 font-medium">
                Sign In
              </Button>
              <Button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold shadow-lg shadow-amber-500/25 px-6">
                Register Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-slate-100">
              <div className="flex flex-col gap-1 pt-4">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="px-4 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="flex flex-col gap-2 pt-3 border-t border-slate-100 mt-2">
                  <Button variant="ghost" className="justify-start text-slate-700">
                    Sign In
                  </Button>
                  <Button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold">
                    Register Now
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* ===================== HERO SECTION ===================== */}
      <section id="home" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-amber-50/30" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-slate-200/30 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left - Text Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="h-4 w-4" />
                Hustler Batch 2027 Now Open
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                Committed to doing{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">
                  justice
                </span>{' '}
                to your education.
              </h1>

              <p className="text-lg sm:text-xl text-slate-500 leading-relaxed max-w-lg">
                Join our Hustler Batch today – trusted by serious CLAT aspirants. Your journey to a top National Law University starts here.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-white font-semibold shadow-xl shadow-amber-500/25 px-8 py-6 text-base rounded-xl"
                >
                  Explore Courses
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold px-8 py-6 text-base rounded-xl"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Get Free PYQs
                </Button>
              </div>

              {/* Social proof */}
              <div className="flex items-center gap-4 pt-2">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 border-2 border-white flex items-center justify-center text-xs font-bold text-slate-600"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-500">
                    Trusted by <span className="font-semibold text-slate-700">2,500+</span> aspirants
                  </p>
                </div>
              </div>
            </div>

            {/* Right - Hero Image */}
            <div className="relative lg:pl-8">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/10">
                <img
                  src="https://images.unsplash.com/photo-1774898988393-5c752e4d55e9?w=700&h=500&fit=crop"
                  alt="Justice and Law Education"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
                {/* Overlay card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-xl p-4 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Next Live Class</p>
                      <p className="text-xs text-slate-500">Legal Reasoning – Session 14</p>
                    </div>
                    <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-white text-xs rounded-lg">
                      Join Now
                    </Button>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <Trophy className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">98%</p>
                  <p className="text-xs text-slate-500">Selection Rate</p>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                  <Users className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">2,500+</p>
                  <p className="text-xs text-slate-500">Students</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TRUST & STATS STRIP ===================== */}
      <section className="relative py-8 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-4 justify-center py-3"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                  <stat.icon className="h-6 w-6 text-amber-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{stat.label}</p>
                  <p className="text-xs text-slate-400">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== COURSE CATALOG ===================== */}
      <section id="courses" className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 mb-4 px-4 py-1 text-xs font-semibold">
              COURSES & RESOURCES
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-4">
              Top Programs & Free Resources
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Everything you need to crack CLAT — from daily practice to comprehensive courses.
            </p>
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {courses.map((course) => (
              <Card
                key={course.id}
                className="group overflow-hidden border-0 shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-300 rounded-2xl bg-white"
              >
                <CardHeader className="p-0 relative">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <Badge
                    className={`absolute top-3 right-3 ${course.badgeColor} text-white border-0 text-xs font-semibold shadow-lg`}
                  >
                    {course.badge}
                  </Badge>
                </CardHeader>
                <CardContent className="p-5 space-y-3">
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    {course.category}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug line-clamp-2">
                    {course.title}
                  </h3>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-7 w-7">
                      <AvatarFallback className="bg-slate-200 text-slate-600 text-xs font-bold">
                        {course.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-slate-500">By {course.instructor}</span>
                  </div>
                </CardContent>
                <CardFooter className="px-5 pb-5 pt-0 flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-slate-900">{course.price}</span>
                    {course.priceOriginal && (
                      <span className="ml-2 text-sm text-slate-400 line-through">
                        {course.priceOriginal}
                      </span>
                    )}
                  </div>
                  <Button
                    size="sm"
                    className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg px-4"
                  >
                    Start Learning
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== FEATURES / WHY CHOOSE US ===================== */}
      <section id="about" className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left text */}
            <div className="space-y-8">
              <Badge className="bg-slate-100 text-slate-700 hover:bg-slate-100 px-4 py-1 text-xs font-semibold">
                WHY THE LEGAL PROJECT
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Law is not for everyone, but we make it{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-600">
                  easier
                </span>
                .
              </h2>
              <p className="text-lg text-slate-500 leading-relaxed">
                Our holistic approach combines structured learning, daily practice, and personal mentorship to transform CLAT aspirants into NLU students.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="group p-5 rounded-2xl border border-slate-100 hover:border-amber-200 hover:bg-amber-50/50 transition-all duration-300"
                  >
                    <div className="w-11 h-11 bg-amber-100 group-hover:bg-amber-200 rounded-xl flex items-center justify-center mb-4 transition-colors">
                      <feature.icon className="h-5 w-5 text-amber-600" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/10">
                <img
                  src="https://images.pexels.com/photos/6684506/pexels-photo-6684506.jpeg?w=700&h=500&fit=crop"
                  alt="Students studying law"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white rounded-2xl p-5 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-extrabold">150+</p>
                    <p className="text-xs text-slate-400">NLU Selections</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CTA SECTION ===================== */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-slate-900 overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
            </div>

            <div className="relative px-8 py-16 sm:px-16 sm:py-20 text-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Ready to start your CLAT journey?
              </h2>
              <p className="mt-4 text-lg text-slate-400 max-w-xl mx-auto">
                Join the Hustler Batch and get access to expert-led courses, daily practice, and a community of serious aspirants.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-white font-semibold shadow-xl shadow-amber-500/25 px-8 py-6 text-base rounded-xl"
                >
                  Join Hustler Batch
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-slate-600 text-white hover:bg-slate-800 font-semibold px-8 py-6 text-base rounded-xl"
                >
                  Talk to Counsellor
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1 space-y-5">
              <div className="flex items-center gap-2">
                <Scale className="h-7 w-7 text-amber-500" />
                <span className="text-xl font-extrabold text-white tracking-tight">
                  The Legal Project
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Committed to doing justice to your education. We help CLAT aspirants achieve their dream of getting into top NLUs.
              </p>
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="h-4 w-4 text-amber-500 flex-shrink-0" />
                <span className="text-sm">Indore, Madhya Pradesh, India</span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-5">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h3>
              <div className="space-y-3">
                {['Home', 'About Us', 'Courses', 'Blog', 'Contact'].map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="block text-sm text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Programs */}
            <div className="space-y-5">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Programs</h3>
              <div className="space-y-3">
                {[
                  'Hustler Batch 2027',
                  'CLAT Daily Practice',
                  'Legal Reasoning Course',
                  'Mock Test Series',
                  'Free PYQs',
                ].map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="block text-sm text-slate-400 hover:text-amber-400 transition-colors"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-5">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Contact</h3>
              <div className="space-y-3">
                <a
                  href="mailto:hello@thelegalproject.in"
                  className="flex items-center gap-3 text-sm text-slate-400 hover:text-amber-400 transition-colors"
                >
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  hello@thelegalproject.in
                </a>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-sm text-slate-400 hover:text-amber-400 transition-colors"
                >
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  +91 98765 43210
                </a>
              </div>
              <div className="pt-2">
                <Button className="bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium w-full rounded-lg">
                  Get in Touch
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} The Legal Project. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
