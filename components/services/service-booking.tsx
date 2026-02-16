"use client";

import type React from "react";
import { useState } from "react";
import {
  Calendar,
  Clock,
  Mail,
  Phone,
  User,
  AlertCircle,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";
import { createBooking } from "@/actions/booking";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface Service {
  id: string;
  name: string;
  price: number;
  duration: number;
}

export default function ServiceBooking({
  service,
  isAuthenticated,
}: {
  service: Service;
  isAuthenticated: boolean;
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    reason: "",
    symptoms: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.phone ||
      !formData.date ||
      !formData.time
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);

    try {
      const result = await createBooking({
        serviceId: service.id,
        preferredDate: formData.date,
        preferredTime: formData.time,
        reason: formData.reason,
        symptoms: formData.symptoms,
        notes: formData.notes,
      });

      if (result.error || result.status !== 200) {
        toast.error("Failed to create booking. Please try again.");
        return;
      }

      const booking = result.data;

      toast.success(
        `Your appointment for ${service.name} has been booked for ${new Date(formData.date).toLocaleDateString()} at ${formData.time}.`,
      );

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        reason: "",
        symptoms: "",
        notes: "",
      });
    } catch (error) {
      console.error("Error creating booking:", error);
      toast.error("Failed to create booking. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-br from-blue-50 to-slate-50 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto md:px-6 px-2">
        <div className="mb-16">
          <p className="text-blue-600 font-semibold text-sm mb-4">
            BOOK YOUR APPOINTMENT
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-balance">
            Schedule Your Visit
          </h2>
        </div>

        {!isAuthenticated && (
          <Alert className="mb-8 border-l-4 border-yellow-400 bg-yellow-50">
            <AlertCircle className="h-5 w-5 text-yellow-600" />
            <AlertDescription>
              <div>
                <p className="text-yellow-800 font-semibold mb-2">
                  Login Required
                </p>
                <p className="text-yellow-700 text-sm mb-4">
                  Please login to your account to book an appointment. This
                  helps us maintain your medical records and appointment
                  history.
                </p>
                <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
                  Sign In
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        )}

        <Card className="overflow-hidden shadow-xl border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Form */}
            <CardContent className="p-8 md:p-12">
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label
                      htmlFor="firstName"
                      className="text-slate-900 font-semibold"
                    >
                      First Name *
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                      <Input
                        id="firstName"
                        name="firstName"
                        type="text"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="First name"
                        className="pl-10"
                        required
                        disabled={!isAuthenticated}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="lastName"
                      className="text-slate-900 font-semibold"
                    >
                      Last Name *
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                      <Input
                        id="lastName"
                        name="lastName"
                        type="text"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Last name"
                        className="pl-10"
                        required
                        disabled={!isAuthenticated}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-slate-900 font-semibold"
                  >
                    Email Address *
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="pl-10"
                      required
                      disabled={!isAuthenticated}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="phone"
                    className="text-slate-900 font-semibold"
                  >
                    Phone Number *
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="pl-10"
                      required
                      disabled={!isAuthenticated}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label
                      htmlFor="date"
                      className="text-slate-900 font-semibold"
                    >
                      Preferred Date *
                    </Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="pl-10"
                        required
                        disabled={!isAuthenticated}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="time"
                      className="text-slate-900 font-semibold"
                    >
                      Preferred Time *
                    </Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                      <Input
                        id="time"
                        name="time"
                        type="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="pl-10"
                        required
                        disabled={!isAuthenticated}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="reason"
                    className="text-slate-900 font-semibold"
                  >
                    Reason for Visit
                  </Label>
                  <Textarea
                    id="reason"
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    placeholder="Please describe the reason for your visit"
                    rows={3}
                    disabled={!isAuthenticated}
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="symptoms"
                    className="text-slate-900 font-semibold"
                  >
                    Symptoms (if any)
                  </Label>
                  <Textarea
                    id="symptoms"
                    name="symptoms"
                    value={formData.symptoms}
                    onChange={handleChange}
                    placeholder="Describe any symptoms you're experiencing"
                    rows={3}
                    disabled={!isAuthenticated}
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="notes"
                    className="text-slate-900 font-semibold"
                  >
                    Additional Notes
                  </Label>
                  <Textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Any additional information you'd like us to know"
                    rows={3}
                    disabled={!isAuthenticated}
                  />
                </div>

                <Button
                  onClick={handleSubmit}
                  disabled={isLoading || !isAuthenticated}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Booking...
                    </>
                  ) : (
                    "Book Appointment"
                  )}
                </Button>
              </div>
            </CardContent>

            {/* Info with Background Image */}
            <div className="relative p-8 md:p-12 bg-gradient-to-br from-blue-600 to-blue-700 text-white flex flex-col justify-between overflow-hidden">
              {/* Background Image Overlay */}
              <div
                className="absolute inset-0 opacity-10 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://img.freepik.com/free-photo/front-view-female-doctor-holding-stethoscope-with-copy-space_23-2148847617.jpg?uid=R94785283&ga=GA1.1.1341149691.1749741454&semt=ais_hybrid&w=740&q=80')",
                }}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/95 to-blue-700/95" />

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-6">Appointment Details</h3>
                <div className="space-y-6">
                  <div>
                    <p className="text-blue-200 text-sm mb-2">Service</p>
                    <p className="font-semibold text-lg">{service.name}</p>
                  </div>

                  <Card className="bg-white/20 backdrop-blur-sm border-white/30">
                    <CardContent className="p-4">
                      <p className="text-blue-100 text-sm mb-1">
                        Estimated Duration
                      </p>
                      <p className="font-semibold text-white">
                        {service.duration} minutes
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/20 backdrop-blur-sm border-white/30">
                    <CardContent className="p-4">
                      <p className="text-blue-100 text-sm mb-1">Cost</p>
                      <p className="font-semibold text-white">
                        ${service.price}
                      </p>
                    </CardContent>
                  </Card>

                  <div>
                    <p className="text-blue-200 text-sm mb-3">
                      Operating Hours
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex justify-between">
                        <span>Monday - Friday</span>
                        <span className="font-medium">8:00 AM - 6:00 PM</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Saturday</span>
                        <span className="font-medium">9:00 AM - 4:00 PM</span>
                      </li>
                      <li className="flex justify-between">
                        <span>Sunday</span>
                        <span className="font-medium">Emergency Only</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-8 border-t border-white/20">
                <p className="text-blue-100 text-sm mb-3">Questions?</p>
                <p className="text-white font-semibold text-lg">
                  +256779163222 HOSPITAL
                </p>
                <p className="text-blue-100 text-sm">Available 24/7</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
