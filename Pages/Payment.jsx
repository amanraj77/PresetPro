import React, { useState } from "react";
import { Customer } from "@/entities/Customer";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowLeft, 
  Shield, 
  Check, 
  CreditCard, 
  Smartphone,
  Banknote,
  Lock,
  Sparkles // Added Sparkles icon
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Payment() {
  const [customerData, setCustomerData] = useState({
    name: "",
    email: "",
    phone: ""
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!customerData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!customerData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(customerData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    
    if (!customerData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(customerData.phone.replace(/\D/g, ''))) {
      newErrors.phone = "Please enter a valid 10-digit phone number";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setCustomerData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ""
      }));
    }
  };

  const handlePayment = async () => {
    if (!validateForm()) return;
    
    setIsProcessing(true);
    
    try {
      // Create customer record
      const customer = await Customer.create({
        ...customerData,
        payment_status: "pending",
        payment_amount: 45
      });
      
      // Here you would integrate with your payment gateway
      // For now, we'll simulate the process
      console.log("Customer created:", customer);
      console.log("Redirecting to payment gateway...");
      
      // Simulate payment gateway redirect
      alert("Customer details saved! In production, this would redirect to your payment gateway. Check the admin dashboard to see the customer record.");
      
    } catch (error) {
      console.error("Error creating customer:", error);
      alert("Something went wrong. Please try again.");
    }
    
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen cinematic-bg py-4 sm:py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <Link 
            to={createPageUrl("Home")}
            className="inline-flex items-center text-zinc-300 hover:text-white transition-colors mb-4 sm:mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to PresetPro
          </Link>
          
          <div className="text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                <CreditCard className="text-black font-bold w-5 h-5" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold brand-gradient">Secure Checkout</h1>
            </div>
            <p className="text-zinc-300 text-sm sm:text-base">
              You're just one step away from 8000+ professional presets
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <Card className="bg-zinc-900 border-zinc-800 sticky top-4">
              <CardHeader>
                <CardTitle className="text-white text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                    <Sparkles className="w-7 h-7 text-black" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-sm sm:text-base">PresetPro Bundle</h3>
                    <p className="text-zinc-400 text-xs sm:text-sm">8000+ Digital Presets</p>
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-zinc-800 text-sm">
                  {[
                    "8000+ Professional Presets",
                    "Instant Digital Download",
                    "Commercial Use Rights", 
                    "Lifetime Access"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center text-zinc-300">
                      <Check className="w-4 h-4 text-green-400 mr-2 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-zinc-800">
                  <div className="flex justify-between items-center mb-2 text-sm">
                    <span className="text-zinc-300">Original Price</span>
                    <span className="text-zinc-400 line-through">₹8,000</span>
                  </div>
                  <div className="flex justify-between items-center mb-3 text-sm">
                    <span className="text-zinc-300">Discount (99% OFF)</span>
                    <span className="text-green-400">-₹7,955</span>
                  </div>
                  <div className="flex justify-between items-center text-xl font-bold">
                    <span className="text-white">Total</span>
                    <span className="brand-gradient text-2xl">₹45</span>
                  </div>
                </div>

                <Badge className="w-full justify-center bg-green-500/20 text-green-400 border-green-500/30 py-2">
                  <Shield className="w-4 h-4 mr-2" />
                  Secure Payment Guaranteed
                </Badge>
              </CardContent>
            </Card>
          </div>

          {/* Payment Form */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2 text-lg">
                  <Lock className="w-5 h-5" />
                  Your Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Customer Details */}
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-zinc-300 text-sm">Full Name</Label>
                      <Input
                        id="name"
                        value={customerData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="bg-zinc-800 border-zinc-700 text-white focus:border-amber-500 h-12"
                        placeholder="Enter your full name"
                      />
                      {errors.name && (
                        <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                      )}
                    </div>
                    
                    <div>
                      <Label htmlFor="phone" className="text-zinc-300 text-sm">Phone Number</Label>
                      <Input
                        id="phone"
                        value={customerData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        className="bg-zinc-800 border-zinc-700 text-white focus:border-amber-500 h-12"
                        placeholder="Enter phone number"
                      />
                      {errors.phone && (
                        <p className="text-red-400 text-sm mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-zinc-300 text-sm">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={customerData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="bg-zinc-800 border-zinc-700 text-white focus:border-amber-500 h-12"
                      placeholder="Enter your email address"
                    />
                    {errors.email && (
                      <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                    )}
                    <p className="text-zinc-400 text-sm mt-2">
                      📧 Download link will be sent to this email
                    </p>
                  </div>
                </div>

                {/* Payment Methods */}
                <div>
                  <h3 className="text-base font-semibold text-white mb-4">Payment Methods</h3>
                  <div className="grid grid-cols-3 gap-3">
                    <Card className="bg-zinc-800 border-zinc-700 p-3 text-center hover:border-amber-500/50 transition-colors">
                      <Smartphone className="w-5 h-5 mx-auto mb-2 text-amber-400" />
                      <p className="text-xs text-zinc-300">UPI</p>
                    </Card>
                    <Card className="bg-zinc-800 border-zinc-700 p-3 text-center hover:border-amber-500/50 transition-colors">
                      <CreditCard className="w-5 h-5 mx-auto mb-2 text-amber-400" />
                      <p className="text-xs text-zinc-300">Cards</p>
                    </Card>
                    <Card className="bg-zinc-800 border-zinc-700 p-3 text-center hover:border-amber-500/50 transition-colors">
                      <Banknote className="w-5 h-5 mx-auto mb-2 text-amber-400" />
                      <p className="text-xs text-zinc-300">Wallets</p>
                    </Card>
                  </div>
                </div>

                {/* Payment Button */}
                <Button
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-black font-bold py-4 text-base sm:text-lg rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  {isProcessing ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                      Processing...
                    </div>
                  ) : (
                    <>
                      <Lock className="w-5 h-5 mr-2" />
                      Pay ₹45 Securely
                    </>
                  )}
                </Button>

                <div className="text-center text-zinc-400 text-sm space-y-1">
                  <p>🔒 Your payment is secured with encryption</p>
                  <p>⚡ Instant delivery after successful payment</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
