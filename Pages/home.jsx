import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Download, 
  Star, 
  Check, 
  ArrowRight,
  Zap,
  Palette,
  Camera,
  Shield,
  Sparkles,
  TrendingUp,
  Award,
  Clock,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [activePreview, setActivePreview] = useState(0);

  const presetPreviews = [
    {
      title: "Cinematic Dark",
      before: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      after: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      category: "Cinematic"
    },
    {
      title: "Golden Hour",
      before: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop",
      after: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop",
      category: "Portrait"
    },
    {
      title: "Urban Vibes",
      before: "https://images.unsplash.com/photo-1514905552197-0610a4d8fd73?w=400&h=300&fit=crop",
      after: "https://images.unsplash.com/photo-1514905552197-0610a4d8fd73?w=400&h=300&fit=crop",
      category: "Street"
    }
  ];

  const testimonials = [
    {
      name: "Arjun Mehta",
      role: "Wedding Photographer",
      content: "PresetPro transformed my workflow completely. My clients love the cinematic look!",
      rating: 5,
      location: "Mumbai"
    },
    {
      name: "Kavya Singh",
      role: "Instagram Creator",
      content: "8000+ presets for just ₹45? Best investment I've made for my content!",
      rating: 5,
      location: "Delhi"
    },
    {
      name: "Rohit Sharma",
      role: "Travel Blogger",
      content: "These presets give my travel photos that professional magazine quality.",
      rating: 5,
      location: "Bangalore"
    }
  ];

  const features = [
    {
      icon: Camera,
      title: "Pro Quality",
      description: "Used by 50K+ creators",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Palette,
      title: "8000+ Styles",
      description: "Every mood covered",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Clock,
      title: "Instant Access",
      description: "Download immediately",
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <div className="min-h-screen cinematic-bg overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="hero-glow absolute inset-0" />
        
        <div className="relative container mx-auto px-4 py-8">
          {/* Brand Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 rounded-2xl flex items-center justify-center shadow-2xl pulse-glow floating-animation">
                <Sparkles className="text-black font-bold text-xl w-6 h-6" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold brand-gradient">PresetPro</h1>
            </div>
            <Badge className="mb-8 bg-amber-500/20 text-amber-400 border-amber-500/30 px-4 py-2 text-sm">
              <Zap className="w-4 h-4 mr-2" />
              8000+ Professional Presets
            </Badge>
          </div>
          
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Transform Photos Into
              <span className="brand-gradient block mt-2">Cinematic Art</span>
            </h2>
            
            <p className="text-lg sm:text-xl text-zinc-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Get 8000+ premium Lightroom presets used by professional photographers. 
              <span className="text-amber-400 font-semibold block sm:inline"> All for just ₹45!</span>
            </p>

            {/* Price Box */}
            <div className="inline-block bg-gradient-to-r from-zinc-900 to-zinc-800 rounded-2xl p-6 mb-8 border border-zinc-700 shadow-2xl">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-1">₹45</div>
                <div className="text-zinc-400 line-through text-lg">₹8,000</div>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-2">
                  99% OFF
                </Badge>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link to={createPageUrl("Payment")} className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-black font-bold px-8 py-4 text-lg rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300">
                  Get All Presets Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>

            {/* Social Proof */}
            <div className="flex justify-center items-center gap-6 text-sm text-zinc-400 mb-8">
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-green-400" />
                Secure Payment
              </div>
              <div className="flex items-center gap-1">
                <Download className="w-4 h-4 text-blue-400" />
                Instant Download
              </div>
              <div className="flex items-center gap-1">
                <Globe className="w-4 h-4 text-purple-400" />
                50K+ Users
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Why <span className="brand-gradient">PresetPro?</span>
            </h3>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-zinc-900/80 border-zinc-800 hover:border-amber-500/50 transition-all duration-300 backdrop-blur-sm">
                <CardContent className="p-6 text-center">
                  <div className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{feature.title}</h4>
                  <p className="text-zinc-400 text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section className="py-16 px-4 bg-zinc-900/30">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              See The <span className="brand-gradient">Transformation</span>
            </h3>
            <p className="text-zinc-300">One click, professional results</p>
          </div>

          <div className="space-y-8">
            {/* Mobile-First Preview Cards */}
            <div className="grid gap-6">
              {presetPreviews.map((preset, index) => (
                <Card 
                  key={index}
                  className="bg-zinc-900 border-zinc-800 hover:border-amber-500/50 transition-all duration-300 overflow-hidden"
                >
                  <CardContent className="p-0">
                    <div className="grid sm:grid-cols-2">
                      <div className="relative">
                        <img 
                          src={preset.before} 
                          alt="Before"
                          className="w-full h-48 sm:h-56 object-cover"
                        />
                        <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
                          BEFORE
                        </div>
                      </div>
                      <div className="relative">
                        <img 
                          src={preset.after} 
                          alt="After"
                          className="w-full h-48 sm:h-56 object-cover"
                        />
                        <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-black px-2 py-1 rounded-lg text-xs font-semibold">
                          AFTER
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-white">{preset.title}</h4>
                        <Badge variant="outline" className="text-amber-400 border-amber-500/30">
                          {preset.category}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              What <span className="brand-gradient">Creators</span> Say
            </h3>
          </div>

          <div className="grid gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-zinc-900 border-zinc-800">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-zinc-300 mb-4 leading-relaxed">"{testimonial.content}"</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-zinc-400 text-xs">{testimonial.role}</p>
                    </div>
                    <p className="text-zinc-500 text-xs">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-gradient-to-r from-zinc-900 to-black">
        <div className="container mx-auto max-w-3xl text-center">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-amber-400" />
              <span className="text-amber-400 font-semibold text-sm">Limited Time Offer</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-bold mb-4">
              Ready to Level Up Your Photos?
            </h3>
            <p className="text-zinc-300 mb-6">
              Join 50,000+ creators who transformed their content with PresetPro
            </p>
          </div>
          
          <div className="bg-zinc-800/80 backdrop-blur rounded-2xl p-6 mb-8 border border-zinc-700">
            <div className="text-center space-y-3">
              <div className="text-3xl font-bold text-white">₹45</div>
              <div className="text-zinc-400 line-through">₹8,000</div>
              <div className="text-amber-400 font-semibold">99% OFF Ends Soon</div>
              
              <div className="space-y-2 text-sm text-zinc-300 pt-4">
                {[
                  "8000+ Premium Presets",
                  "Instant Digital Download", 
                  "Commercial Use Rights",
                  "Lifetime Access"
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-center gap-2">
                    <Check className="w-4 h-4 text-green-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Link to={createPageUrl("Payment")}>
            <Button className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-black font-bold px-8 py-4 text-lg rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-300">
              Get PresetPro Now - ₹45
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          
          <p className="text-zinc-400 mt-6 text-sm">
            🔒 Secure Payment • ⚡ Instant Delivery • 🎯 30-Day Support
          </p>
        </div>
      </section>
    </div>
  );
}