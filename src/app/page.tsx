"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Droplets, ShieldCheck, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSmall"
        background="fluid"
        cardStyle="outline"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "How It Works",
          id: "how-it-works",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
      ]}
      brandName="PurityCheck"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Know Your Water. Instantly."
      description="The PurityCheck Smart Cap utilizes advanced sensors to analyze your water quality in real time, detecting pH levels, contaminants, and bacteria risks instantly."
      buttons={[
        {
          text: "Pre-Order Now",
          href: "#pricing",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/isolated-deodorant-stick-with-copy-space_1194-638073.jpg"
      imageAlt="smart water bottle cap product"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/side-view-photo-dark-haired-woman-wearing-white-top-drinking-water-from-bottle-keeps-hand-hip-feeling-thirsty-training-outdoor-healthy-lifestyle_176532-14634.jpg",
          alt: "Side view photo of dark haired woman wearing white top drinking water from the bottle",
        },
        {
          src: "http://img.b2bpic.net/free-photo/attractive-slim-woman-doing-sport-exercises-morning-sunrise-beach-sports-wear-thirsty-drinking-water-bottle-healthy-lifestyle-listening-music-wireless-earphones-smiling-happy_285396-5552.jpg",
          alt: "Attractive slim woman doing sport exercises on morning sunrise beach",
        },
        {
          src: "http://img.b2bpic.net/free-photo/fit-asian-sportswoman-drinks-water-while-running-marathon-fitness-girl-jogging-park-staying-hydra_1258-125763.jpg",
          alt: "Fit asian sportswoman drinks water while running marathon",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-sporty-girl-standing-playground_1262-18251.jpg",
          alt: "Happy sporty girl standing on playground",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-fitness-mat-drinks-water-nature-sports-concept_169016-20754.jpg",
          alt: "A young woman on fitness mat drinks water in nature",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "99.9% Accuracy",
        },
        {
          type: "text",
          text: "Real-time Alerts",
        },
        {
          type: "text",
          text: "Portable Design",
        },
        {
          type: "text",
          text: "Eco-Friendly",
        },
        {
          type: "text",
          text: "Smart App Sync",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="inline-image"
      useInvertedBackground={true}
      features={[
        {
          title: "Real-time Testing",
          description: "Get instant insights into the quality of your water.",
          imageSrc: "http://img.b2bpic.net/free-photo/scientist-pouring-substance-side-view_23-2149731481.jpg",
          buttonIcon: "Zap",
        },
        {
          title: "App Integration",
          description: "Track your purity history via our intuitive smartphone app.",
          imageSrc: "http://img.b2bpic.net/free-photo/hacker-bypasses-network-security-engages-cyber-crime-with-vr-headset_482257-126453.jpg",
          buttonIcon: "Smartphone",
        },
        {
          title: "Eco-friendly Design",
          description: "Made with high-quality, recyclable, and safe materials.",
          imageSrc: "http://img.b2bpic.net/free-photo/blue-model-career-kit-arrangement_23-2150083937.jpg",
          buttonIcon: "Leaf",
        },
        {
          title: "Long-life Battery",
          description: "Efficient energy design for weeks of continuous use.",
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-robot-hummingbird_23-2151443879.jpg",
          buttonIcon: "BatteryCharging",
        },
      ]}
      title="Next-Level Water Security"
      description="Experience peace of mind with integrated sensing technology designed to protect your health."
    />
  </div>

  <div id="how-it-works" data-section="how-it-works">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "How It Works",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/still-life-world-science-day-chemistry-arrangement_23-2149132695.jpg",
          alt: "water quality sensor test",
        },
      ]}
    />
  </div>

  <div id="why-it-matters" data-section="why-it-matters">
      <MetricCardThree
      animationType="depth-3d"
      textboxLayout="split"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          icon: ShieldCheck,
          title: "Contaminant Detection",
          value: "99.9%",
        },
        {
          id: "m2",
          icon: Droplets,
          title: "Health Risk Prevention",
          value: "Active",
        },
        {
          id: "m3",
          icon: Users,
          title: "Global Health Standard",
          value: "High",
        },
      ]}
      title="Why It Matters"
      description="Clean water is essential for your well-being. We identify risks before you even take a sip."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardThree
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          name: "Basic Cap",
          price: "$49",
          features: [
            "Standard pH Sensing",
            "LED Quality Indicator",
            "1-Year Warranty",
          ],
          buttons: [
            {
              text: "Buy Now",
            },
          ],
        },
        {
          id: "pro",
          name: "Pro Cap",
          price: "$89",
          features: [
            "Advanced Contaminant Analysis",
            "Smart App Integration",
            "Bacteria Detection",
            "2-Year Warranty",
          ],
          buttons: [
            {
              text: "Pre-Order Now",
            },
          ],
        },
      ]}
      title="Select Your Cap"
      description="Choose the level of protection that fits your lifestyle."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          title: "Excellent Peace of Mind",
          quote: "I feel so much safer traveling knowing I can check my water quality instantly.",
          name: "Sarah J.",
          role: "Traveler",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-athlete-opening-bottle-water-before-training_342744-641.jpg",
        },
        {
          id: "2",
          title: "Scientific Accuracy",
          quote: "As a scientist, I appreciate the accuracy and convenience of the sensors.",
          name: "David M.",
          role: "Biologist",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-mechanic-standing-repair-shop_1170-1349.jpg",
        },
        {
          id: "3",
          title: "Essential for Fitness",
          quote: "Hydration is key, and knowing the water is clean keeps me performing better.",
          name: "Elena R.",
          role: "Athlete",
          imageSrc: "http://img.b2bpic.net/free-photo/thirsty-woman-drinking-water-sunny-day_23-2147562213.jpg",
        },
        {
          id: "4",
          title: "Game Changer",
          quote: "My family loves it. Easy to use and keeps us drinking safe water every day.",
          name: "Mike P.",
          role: "Parent",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-rich-woman-sitting-home_23-2149722562.jpg",
        },
        {
          id: "5",
          title: "Quality Build",
          quote: "Sturdy, sleek, and incredibly fast. It's a must-have for every water bottle.",
          name: "Anna K.",
          role: "Engineer",
          imageSrc: "http://img.b2bpic.net/free-photo/two-men-engaged-fishing_329181-19925.jpg",
        },
      ]}
      title="Trusted by Thousands"
      description="Don't just take our word for it—see what our users have to say about their health journey."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Is the cap washable?",
          content: "Yes, it is waterproof and fully dishwasher safe.",
        },
        {
          id: "f2",
          title: "Does it work with any bottle?",
          content: "It fits 95% of standard reusable bottles on the market.",
        },
        {
          id: "f3",
          title: "How often do I need to charge it?",
          content: "Once every 2-3 weeks depending on usage.",
        },
      ]}
      title="Common Questions"
      description="Everything you need to know about the PurityCheck Smart Cap."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Ready to change how you hydrate?"
      buttons={[
        {
          text: "Contact Support",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="PurityCheck"
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Contact",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Use",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
