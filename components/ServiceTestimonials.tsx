'use client';

import { Star, Quote, Package, Settings, PenTool } from 'lucide-react';

const testimonials = [
  {
    service: "Digital Services",
    icon: Package,
    quote: "The template bundle saved me weeks of design work. My Instagram went from amateur to professional overnight. The logo designs were exactly what I needed to launch my coaching business.",
    name: "Jessica Martinez",
    title: "Life Coach",
    company: "Mindful Growth Co.",
    image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    result: "Launched in 3 days instead of 3 weeks"
  },
  {
    service: "AI Automation",
    icon: Settings,
    quote: "The DM bot setup was a game-changer. I went from manually responding to 50+ DMs daily to having qualified leads automatically booked into my calendar. My conversion rate tripled.",
    name: "Marcus Thompson",
    title: "Digital Marketer",
    company: "Growth Hacker Pro",
    image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    result: "3x more qualified leads, 90% less manual work"
  },
  {
    service: "Copywriting",
    icon: PenTool,
    quote: "The sales page copy completely transformed my business. My conversion rate went from 2% to 12% overnight. The caption pack gave me 6 months of content that actually engages my audience.",
    name: "Sarah Chen",
    title: "Online Course Creator",
    company: "Digital Success Academy",
    image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    result: "12% conversion rate, 6x more engagement"
  },
  {
    service: "Full Build Package",
    icon: Star,
    quote: "They built my entire brand from scratch - logo, website, automation, and copy. I went from idea to $10K months in just 30 days. The ROI was incredible.",
    name: "David Rodriguez",
    title: "E-commerce Founder",
    company: "Fitness Gear Pro",
    image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
    result: "$10K months within 30 days"
  }
];

export default function ServiceTestimonials() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900/20 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Real Results from Real Clients
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            See how each service transformed businesses like yours
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-900/50 border border-gray-800 p-8 rounded-lg hover:bg-gray-900/70 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <testimonial.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{testimonial.service}</h3>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              
              <Quote className="w-8 h-8 text-blue-400 mb-4" />
              
              <blockquote className="text-gray-300 text-lg leading-relaxed mb-6 group-hover:text-white transition-colors">
                "{testimonial.quote}"
              </blockquote>
              
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="text-white font-semibold">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm">
                    {testimonial.title} @ {testimonial.company}
                  </div>
                </div>
              </div>
              
              <div className="bg-green-500/10 border border-green-500/30 p-3 rounded-lg">
                <span className="text-green-400 text-sm font-semibold">
                  ✓ Result: {testimonial.result}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <div className="bg-gray-900/50 border border-gray-700 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-white mb-4">Join 200+ Happy Clients</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-green-400 mb-2">98%</div>
                <div className="text-gray-400">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">7 Days</div>
                <div className="text-gray-400">Average Delivery</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-400 mb-2">3x ROI</div>
                <div className="text-gray-400">Average Return</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}