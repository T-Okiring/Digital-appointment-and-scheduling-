"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HelpCircle } from "lucide-react"

export default function DoctorFAQSection() {
  const faqs = [
    {
      id: "1",
      question: "How do I book an appointment?",
      answer:
        'You can book an appointment by clicking the "Book Appointment Now" button at the top of this page. Select your preferred date and time from the available slots.',
    },
    {
      id: "2",
      question: "What is the cancellation policy?",
      answer:
        "Appointments can be cancelled up to 24 hours in advance for a full refund. Cancellations within 24 hours may incur a 50% fee.",
    },
    {
      id: "3",
      question: "Do you offer online consultations?",
      answer: 'Yes, online consultations are available. You can select "Online" when booking your appointment.',
    },
    {
      id: "4",
      question: "How long is a consultation?",
      answer:
        "Each consultation is typically 30 minutes. Complex cases may require additional time, which will be communicated during booking.",
    },
    {
      id: "5",
      question: "What documents should I bring?",
      answer:
        "Please bring your ID, insurance card (if applicable), and any relevant medical records or previous test reports.",
    },
    {
      id: "6",
      question: "Is my medical information confidential?",
      answer: "Yes, all your medical information is completely confidential and protected by healthcare privacy laws.",
    },
  ]

  return (
    <section className="py-16 px-6 bg-card border-t border-border">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 rounded-lg bg-primary/10">
            <HelpCircle className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground">Frequently Asked Questions</h2>
            <p className="text-muted-foreground mt-2">
              Find answers to common questions about booking and consultations
            </p>
          </div>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="border border-border rounded-lg px-6 hover:bg-background transition-colors"
            >
              <AccordionTrigger className="py-4 text-left font-semibold text-foreground hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-4 text-muted-foreground">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
