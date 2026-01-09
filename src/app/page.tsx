'use client';

/**
 * Pharma Export EU - Landing Page
 *
 * Professional business card website for pharmaceutical re-export company
 * Clean, corporate design with medical/pharmaceutical aesthetic
 */

import Image from 'next/image';
import { Phone, Mail, MapPin, Package, Handshake, Building2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3">
              <Image
                src="/images/mockups/projectlogo.png"
                alt="Pharma Export EU"
                width={48}
                height={48}
                className="rounded-lg"
              />
              <div>
                <h2 className="text-xl font-bold text-[#003366]">Pharma Export EU</h2>
                <p className="text-xs text-gray-600">European Pharmaceutical Distribution</p>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('about')}
                className="text-gray-700 hover:text-[#003366] transition-colors font-medium"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-gray-700 hover:text-[#003366] transition-colors font-medium"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-gray-700 hover:text-[#003366] transition-colors font-medium"
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-[#003366] hover:bg-[#004488] text-white"
              >
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/generated/hero-pharmaceutical-products.png"
            alt="Pharmaceutical Products"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#003366]/90 to-[#0066CC]/80" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            Trusted Pharmaceutical
            <br />
            Distribution Across Europe
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-white/90 leading-relaxed">
            Your reliable partner for pharmaceutical re-export solutions throughout the European market
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => scrollToSection('services')}
              className="bg-white text-[#003366] hover:bg-gray-100 text-lg px-8 py-6"
            >
              Our Services
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('contact')}
              className="border-2 border-white text-white hover:bg-white hover:text-[#003366] text-lg px-8 py-6"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#003366] mb-6">
              About Pharma Export EU
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              We specialize in the safe and compliant re-export of pharmaceutical products across European markets.
              With our extensive network and deep industry expertise, we ensure your pharmaceutical supply chain
              operates seamlessly and efficiently.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-t-4 border-[#003366] shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 bg-[#003366]/10 p-4 rounded-full w-20 h-20 flex items-center justify-center">
                  <Image
                    src="/images/generated/icon-medical-cross.png"
                    alt="Quality"
                    width={48}
                    height={48}
                  />
                </div>
                <CardTitle className="text-2xl text-[#003366]">Quality First</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base text-gray-600">
                  Rigorous quality standards and compliance with European pharmaceutical regulations
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-[#0066CC] shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 bg-[#0066CC]/10 p-4 rounded-full w-20 h-20 flex items-center justify-center">
                  <Image
                    src="/images/generated/icon-handshake.png"
                    alt="Trust"
                    width={48}
                    height={48}
                  />
                </div>
                <CardTitle className="text-2xl text-[#003366]">Trusted Partner</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base text-gray-600">
                  Building long-term relationships based on reliability, transparency, and excellence
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-[#00A651] shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 bg-[#00A651]/10 p-4 rounded-full w-20 h-20 flex items-center justify-center">
                  <Image
                    src="/images/generated/icon-location-pin.png"
                    alt="Network"
                    width={48}
                    height={48}
                  />
                </div>
                <CardTitle className="text-2xl text-[#003366]">European Network</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base text-gray-600">
                  Comprehensive coverage across all major European pharmaceutical markets
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#003366] mb-6">
              Our Services
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Comprehensive pharmaceutical distribution solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="bg-[#003366]/10 p-3 rounded-lg">
                    <Image
                      src="/images/generated/icon-pharmaceutical-box.png"
                      alt="Export"
                      width={40}
                      height={40}
                    />
                  </div>
                  <CardTitle className="text-2xl text-[#003366]">
                    Pharmaceutical Re-Export
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-gray-600 leading-relaxed">
                  Professional handling and distribution of pharmaceutical products across European borders.
                  We manage all regulatory requirements and documentation for seamless cross-border transactions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="bg-[#0066CC]/10 p-3 rounded-lg">
                    <Package className="w-10 h-10 text-[#0066CC]" />
                  </div>
                  <CardTitle className="text-2xl text-[#003366]">
                    Supply Chain Management
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-gray-600 leading-relaxed">
                  End-to-end supply chain solutions ensuring optimal storage conditions, timely delivery,
                  and complete traceability throughout the pharmaceutical distribution process.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="bg-[#00A651]/10 p-3 rounded-lg">
                    <Building2 className="w-10 h-10 text-[#00A651]" />
                  </div>
                  <CardTitle className="text-2xl text-[#003366]">
                    Regulatory Compliance
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-gray-600 leading-relaxed">
                  Expert guidance on European pharmaceutical regulations, licensing requirements,
                  and quality standards to ensure full compliance across all markets.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="bg-[#003366]/10 p-3 rounded-lg">
                    <Handshake className="w-10 h-10 text-[#003366]" />
                  </div>
                  <CardTitle className="text-2xl text-[#003366]">
                    Partnership Solutions
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base text-gray-600 leading-relaxed">
                  Flexible partnership models designed to support your business growth.
                  We work closely with manufacturers, distributors, and healthcare providers.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-[#003366]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get In Touch
            </h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Ready to discuss your pharmaceutical distribution needs? Contact us today
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 bg-white/20 p-4 rounded-full w-16 h-16 flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl text-white">Location</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-white/90 text-base leading-relaxed">
                  Studentski Grad
                  <br />
                  Sofia, Bulgaria
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 bg-white/20 p-4 rounded-full w-16 h-16 flex items-center justify-center">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl text-white">Phone</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <a
                  href="tel:+35929877650"
                  className="text-white/90 hover:text-white transition-colors text-base block"
                >
                  +359 2 987 765
                </a>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 bg-white/20 p-4 rounded-full w-16 h-16 flex items-center justify-center">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl text-white">Email</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <a
                  href="mailto:nikolai@gmail.com"
                  className="text-white/90 hover:text-white transition-colors text-base block break-all"
                >
                  nikolai@gmail.com
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#001a33] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src="/images/mockups/projectlogo.png"
                  alt="Pharma Export EU"
                  width={40}
                  height={40}
                  className="rounded-lg"
                />
                <h3 className="text-xl font-bold">Pharma Export EU</h3>
              </div>
              <p className="text-white/70 text-sm leading-relaxed">
                Your trusted partner for pharmaceutical re-export solutions across Europe
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    onClick={() => scrollToSection('about')}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('services')}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>Studentski Grad, Sofia</li>
                <li>+359 2 987 765</li>
                <li>nikolai@gmail.com</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 text-center">
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} Pharma Export EU. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
