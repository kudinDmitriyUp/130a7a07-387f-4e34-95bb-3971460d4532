"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import SplitAbout from '@/components/sections/about/SplitAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Wine, History, UtensilsCrossed, Heart, Music, Sparkles, Star, Phone, Quote } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="large"
      sizing="small"
      background="fluid"
      cardStyle="gradient-bordered"
      primaryButtonStyle="flat"
      secondaryButtonStyle="solid"
      showBlurBottom={false}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="DuckBar"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Menu", id: "drinks" },
            { name: "Atmosphere", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Reserve Now", href: "contact" }}
          buttonClassName="text-sm font-medium"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Welcome to DuckBar"
          description="Experience authentic Ukrainian hospitality in the heart of your city. Discover traditional flavors, exceptional drinks, and an atmosphere that feels like home."
          tag="Ukrainian Heritage"
          tagIcon={Wine}
          buttons={[
            { text: "See Our Menu", href: "drinks" },
            { text: "Book a Table", href: "contact" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764141023229-8c1794hs.jpg"
          imageAlt="DuckBar cozy Ukrainian bar interior"
          frameStyle="card"
          className="min-h-screen"
          titleClassName="text-5xl lg:text-6xl font-bold"
          descriptionClassName="text-lg lg:text-xl max-w-2xl"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Our Story"
          description="DuckBar was founded with a passion for bringing authentic Ukrainian culture and traditions to our community. We believe every visit should be a journey through Ukrainian heritage."
          tag="Since 2020"
          tagIcon={History}
          bulletPoints={[
            {
              title: "Authentic Recipes",
              description: "Traditional Ukrainian dishes prepared using family recipes passed down through generations",
              icon: UtensilsCrossed
            },
            {
              title: "Premium Selection",
              description: "Carefully curated selection of Ukrainian vodkas, beers, and traditional spirits",
              icon: Wine
            },
            {
              title: "Warm Atmosphere",
              description: "A welcoming space where locals gather to celebrate, connect, and create memories",
              icon: Heart
            },
            {
              title: "Cultural Events",
              description: "Regular events featuring live music, cultural celebrations, and traditional gatherings",
              icon: Music
            }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764141023782-29dzwkri.jpg"
          imageAlt="Traditional Ukrainian bar interior"
          imagePosition="right"
          textboxLayout="split"
          className="py-20"
          titleClassName="text-4xl font-bold"
          descriptionClassName="text-lg mb-8"
        />
      </div>

      <div id="drinks" data-section="drinks">
        <ProductCardOne
          title="Our Specialty Menu"
          description="Discover our carefully selected range of traditional Ukrainian drinks and appetizers that define the DuckBar experience."
          tag="Featured Items"
          tagIcon={Sparkles}
          products={[
            {
              id: "1",
              name: "Premium Ukrainian Vodka",
              price: "From $8",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764141024541-njwa18kv.jpg",
              imageAlt: "Premium Ukrainian vodka"
            },
            {
              id: "2",
              name: "Craft Ukrainian Beer",
              price: "From $6",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764141025327-sw5oxc4l.jpg",
              imageAlt: "Craft Ukrainian beer"
            },
            {
              id: "3",
              name: "Traditional Borsch",
              price: "From $12",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764141026096-dt6w920k.jpg",
              imageAlt: "Traditional Ukrainian borsch"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          className="py-20"
          titleClassName="text-4xl font-bold"
          descriptionClassName="text-lg mb-12"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="What Our Guests Say"
          description="Join countless satisfied visitors who have experienced the authentic Ukrainian hospitality and atmosphere at DuckBar."
          tag="Guest Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Natalia Petrov",
              role: "Regular Guest",
              testimonial: "DuckBar transported me back home. The food, drinks, and atmosphere are absolutely authentic. I come here every week!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764141028255-d1fek7xs.jpg",
              imageAlt: "Natalia Petrov",
              icon: Quote
            },
            {
              id: "2",
              name: "Mark Johnson",
              role: "Food Enthusiast",
              testimonial: "An incredible discovery! The traditional Ukrainian dishes are prepared with such care and authenticity. Highly recommended.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764141028920-w2w0kcpa.jpg",
              imageAlt: "Mark Johnson",
              icon: Quote
            },
            {
              id: "3",
              name: "Sofia Kowalski",
              role: "Frequent Visitor",
              testimonial: "The staff treats you like family. Every visit feels special. DuckBar is more than just a bar, it's a cultural hub.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764141029714-aybos74f.jpg",
              imageAlt: "Sofia Kowalski",
              icon: Quote
            },
            {
              id: "4",
              name: "David Chen",
              role: "Local Resident",
              testimonial: "Perfect spot to unwind after work. The Ukrainian beer selection is fantastic, and the live music nights are never to be missed.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764141030164-9207lj1h.jpg",
              imageAlt: "David Chen",
              icon: Quote
            },
            {
              id: "5",
              name: "Emma Williams",
              role: "Event Organizer",
              testimonial: "We host all our celebrations here. The atmosphere, food, and team make every event memorable and special.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764141030842-1eb0etvh.jpg",
              imageAlt: "Emma Williams",
              icon: Quote
            },
            {
              id: "6",
              name: "Alex Kosenko",
              role: "Culture Enthusiast",
              testimonial: "Finally found a place that celebrates Ukrainian culture authentically. Every detail shows the passion behind DuckBar.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764141031392-u1iwa8lu.jpg",
              imageAlt: "Alex Kosenko",
              icon: Quote
            }
          ]}
          animationType="blur-reveal"
          textboxLayout="default"
          className="py-20"
          titleClassName="text-4xl font-bold"
          descriptionClassName="text-lg mb-12"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get in Touch"
          tagIcon={Phone}
          title="Ready to Experience DuckBar?"
          description="Reserve your table today or get in touch with us for private events, group bookings, or inquiries. We look forward to welcoming you."
          inputPlaceholder="Enter your email address"
          buttonText="Reserve Table"
          termsText="We respect your privacy. Your reservation details will only be used to confirm your booking."
          className="py-20"
          titleClassName="text-4xl font-bold mb-6"
          descriptionClassName="text-lg mb-8 max-w-2xl mx-auto"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="DuckBar"
          columns={[
            {
              items: [
                { label: "Home", href: "hero" },
                { label: "About", href: "about" },
                { label: "Menu", href: "drinks" }
              ]
            },
            {
              items: [
                { label: "Contact", href: "contact" },
                { label: "Reserve", href: "contact" },
                { label: "Events", href: "testimonials" }
              ]
            },
            {
              items: [
                { label: "Hours", href: "#" },
                { label: "Location", href: "#" },
                { label: "Phone", href: "#" }
              ]
            },
            {
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms & Conditions", href: "#" }
              ]
            }
          ]}
          className="bg-gradient-to-b"
          logoClassName="text-3xl font-bold mb-12"
        />
      </div>
    </ThemeProvider>
  );
}