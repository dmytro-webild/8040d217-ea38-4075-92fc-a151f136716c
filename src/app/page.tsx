"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Globe, Leaf, MapPin, Users, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Impact",
          id: "metrics",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="TFGI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Empowering Youth for a Greener Tomorrow"
      description="TFGI is a Livingstone-based, youth-led movement driving climate action, innovation, and community-led environmental conservation in Zambia."
      buttons={[
        {
          text: "Get Involved",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/sparkling-night-landscape-with-moonlight-barruecos-natural-area_181624-43724.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg",
          alt: "Volunteer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg",
          alt: "Volunteer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg",
          alt: "Volunteer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg",
          alt: "Volunteer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg",
          alt: "Volunteer 5",
        },
      ]}
      avatarText="Join 500+ local activists"
      marqueeItems={[
        {
          type: "text-icon",
          text: "SDG 13 Focused",
          icon: Leaf,
        },
        {
          type: "text-icon",
          text: "Livingstone Based",
          icon: MapPin,
        },
        {
          type: "text-icon",
          text: "Youth Led",
          icon: Users,
        },
        {
          type: "text-icon",
          text: "Innovation Driven",
          icon: Zap,
        },
        {
          type: "text-icon",
          text: "Eco-Conscious",
          icon: Globe,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Who We Are"
      description="We are a grassroots NGO focused on tangible impact in Livingstone and across Zambia. Our mission is to integrate climate health with innovation and community outreach to create a sustainable legacy."
      bulletPoints={[
        {
          title: "Climate Action (SDG 13)",
          description: "Local advocacy and policy influence to reduce climate impact.",
        },
        {
          title: "Environmental Conservation",
          description: "Restoring ecosystems and protecting local biodiversity in Livingstone.",
        },
        {
          title: "Community Outreach",
          description: "Empowering local residents with tools for resilience and green innovation.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/people-world-environment-day-protest-with-placards_23-2149571837.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="depth-3d"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: Leaf,
          title: "Trees Planted",
          value: "15,000+",
        },
        {
          id: "m2",
          icon: Users,
          title: "Youth Trained",
          value: "5,000+",
        },
        {
          id: "m3",
          icon: Zap,
          title: "Waste Diverted",
          value: "10 Tons",
        },
      ]}
      title="Our Impact"
      description="Measured results from our commitment to green innovation and community health."
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "John Phiri",
          role: "Farmer",
          company: "Local Community",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg?_wi=1",
        },
        {
          id: "2",
          name: "Mary Banda",
          role: "Teacher",
          company: "Livingstone School",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg?_wi=2",
        },
        {
          id: "3",
          name: "David Zulu",
          role: "Activist",
          company: "Green Future",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg?_wi=3",
        },
        {
          id: "4",
          name: "Grace Mwale",
          role: "Business Owner",
          company: "Market Local",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg?_wi=4",
        },
        {
          id: "5",
          name: "Peter Tembo",
          role: "Coordinator",
          company: "City Council",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg?_wi=5",
        },
      ]}
      kpiItems={[
        {
          value: "95%",
          label: "Satisfaction Rate",
        },
        {
          value: "40+",
          label: "Partners",
        },
        {
          value: "8+",
          label: "Projects Completed",
        },
      ]}
      title="Voices of Impact"
      description="Hear from the community members and partners we work with across Livingstone."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Stay Updated"
      title="Join Our Initiative"
      description="Ready to make a difference? Sign up for our newsletter to get updates on our climate actions and how you can get involved."
      imageSrc="http://img.b2bpic.net/free-photo/climate-change-concept-green-earth-vs-barren-land_84443-83818.jpg"
      mediaAnimation="slide-up"
      buttonText="Subscribe"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "About Us",
          items: [
            {
              label: "Our Mission",
              href: "#about",
            },
            {
              label: "Impact Metrics",
              href: "#metrics",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "SDG 13 Actions",
              href: "#",
            },
            {
              label: "Climate Health",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="TFGI"
      copyrightText="© 2025 Tour de Force Green Initiative. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
