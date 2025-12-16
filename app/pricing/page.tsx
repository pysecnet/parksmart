import Link from "next/link"
import { Check, HelpCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PricingPage() {
  const plans = [
    {
      name: "Basic",
      description: "Essential features for occasional parking",
      price: {
        monthly: 9.99,
        yearly: 99.99,
      },
      features: [
        { name: "Real-time parking availability", included: true },
        { name: "Basic booking functionality", included: true },
        { name: "Email confirmations", included: true },
        { name: "Standard customer support", included: true },
        { name: "Up to 5 bookings per month", included: true },
        { name: "Booking history (30 days)", included: true },
        { name: "Priority parking spaces", included: false },
        { name: "Flexible cancellations", included: false },
        { name: "Premium customer support", included: false },
        { name: "Loyalty rewards program", included: false },
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Premium",
      description: "Perfect for regular commuters and business travelers",
      price: {
        monthly: 19.99,
        yearly: 199.99,
      },
      features: [
        { name: "Real-time parking availability", included: true },
        { name: "Advanced booking functionality", included: true },
        { name: "Email & SMS confirmations", included: true },
        { name: "Priority customer support", included: true },
        { name: "Unlimited bookings", included: true },
        { name: "Booking history (1 year)", included: true },
        { name: "Priority parking spaces", included: true },
        { name: "Flexible cancellations", included: true },
        { name: "Premium customer support", included: false },
        { name: "Loyalty rewards program", included: true },
      ],
      cta: "Get Premium",
      popular: true,
    },
    {
      name: "Enterprise",
      description: "Custom solutions for businesses and organizations",
      price: {
        monthly: 49.99,
        yearly: 499.99,
      },
      features: [
        { name: "Real-time parking availability", included: true },
        { name: "Advanced booking functionality", included: true },
        { name: "Email & SMS confirmations", included: true },
        { name: "Dedicated account manager", included: true },
        { name: "Unlimited bookings", included: true },
        { name: "Complete booking history", included: true },
        { name: "Priority parking spaces", included: true },
        { name: "Flexible cancellations", included: true },
        { name: "Premium customer support", included: true },
        { name: "Loyalty rewards program", included: true },
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ]

  const faqs = [
    {
      question: "Can I change my plan later?",
      answer:
        "Yes, you can upgrade or downgrade your plan at any time. Changes will take effect at the start of your next billing cycle.",
    },
    {
      question: "Is there a free trial available?",
      answer: "We offer a 7-day free trial for our Premium plan. No credit card required to start your trial.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, PayPal, and Apple Pay. For Enterprise plans, we also offer invoice payment options.",
    },
    {
      question: "How do cancellations work?",
      answer:
        "Basic plan users can cancel up to 2 hours before their booking time for a full refund. Premium and Enterprise users can cancel up to 30 minutes before their booking time.",
    },
    {
      question: "Are there any hidden fees?",
      answer:
        "No, the price you see is the price you pay. There are no hidden fees or additional charges beyond what's listed in our pricing plans.",
    },
    {
      question: "Do you offer discounts for non-profits or educational institutions?",
      answer:
        "Yes, we offer special pricing for non-profits, educational institutions, and government organizations. Please contact our sales team for more information.",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-gray-900 to-gray-950 relative">
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.png')] bg-center opacity-10"></div>
        <div className="container px-4 md:px-6 relative">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Simple, Transparent Pricing
              </h1>
              <p className="max-w-[700px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Choose the plan that works best for your parking needs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-950">
        <div className="container px-4 md:px-6">
          <Tabs defaultValue="monthly" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="bg-gray-900 border border-gray-800">
                <TabsTrigger value="monthly" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white">
                  Monthly Billing
                </TabsTrigger>
                <TabsTrigger value="yearly" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white">
                  Yearly Billing
                  <span className="ml-2 rounded-full bg-green-900/30 px-2 py-0.5 text-xs text-green-400">Save 15%</span>
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="monthly" className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {plans.map((plan) => (
                  <Card
                    key={plan.name}
                    className={`border ${
                      plan.popular
                        ? "border-green-500 bg-gray-900/70 shadow-lg shadow-green-500/10"
                        : "border-gray-800 bg-gray-900/50"
                    } backdrop-blur-sm relative overflow-hidden`}
                  >
                    {plan.popular && (
                      <div className="absolute top-0 right-0">
                        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-1 rounded-bl-lg text-sm font-medium">
                          Most Popular
                        </div>
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-2xl font-bold text-white">{plan.name}</CardTitle>
                      <CardDescription className="text-gray-400">{plan.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <div className="text-4xl font-bold text-white">${plan.price.monthly}</div>
                        <div className="text-sm text-gray-400">per month, billed monthly</div>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-gray-300 border-b border-gray-800 pb-2">
                          What's included:
                        </h4>
                        <ul className="space-y-2">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-start">
                              {feature.included ? (
                                <Check className="h-5 w-5 text-green-400 mr-2 shrink-0" />
                              ) : (
                                <X className="h-5 w-5 text-gray-600 mr-2 shrink-0" />
                              )}
                              <span className={feature.included ? "text-gray-300" : "text-gray-500"}>
                                {feature.name}
                              </span>
                              {feature.name === "Flexible cancellations" && (
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <HelpCircle className="h-4 w-4 text-gray-500 ml-1 cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent className="bg-gray-800 text-gray-200 border-gray-700">
                                      <p className="max-w-xs">
                                        Cancel up to 30 minutes before your booking for a full refund.
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        className={`w-full ${
                          plan.popular
                            ? "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0"
                            : "bg-gray-800 hover:bg-gray-700 text-white"
                        }`}
                      >
                        {plan.cta}
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="yearly" className="w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {plans.map((plan) => (
                  <Card
                    key={plan.name}
                    className={`border ${
                      plan.popular
                        ? "border-green-500 bg-gray-900/70 shadow-lg shadow-green-500/10"
                        : "border-gray-800 bg-gray-900/50"
                    } backdrop-blur-sm relative overflow-hidden`}
                  >
                    {plan.popular && (
                      <div className="absolute top-0 right-0">
                        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-1 rounded-bl-lg text-sm font-medium">
                          Most Popular
                        </div>
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-2xl font-bold text-white">{plan.name}</CardTitle>
                      <CardDescription className="text-gray-400">{plan.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <div className="text-4xl font-bold text-white">${plan.price.yearly}</div>
                        <div className="text-sm text-gray-400">per year, billed annually</div>
                        <div className="text-sm text-green-400">
                          ${(plan.price.monthly * 12 - plan.price.yearly).toFixed(2)} savings per year
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-gray-300 border-b border-gray-800 pb-2">
                          What's included:
                        </h4>
                        <ul className="space-y-2">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-start">
                              {feature.included ? (
                                <Check className="h-5 w-5 text-green-400 mr-2 shrink-0" />
                              ) : (
                                <X className="h-5 w-5 text-gray-600 mr-2 shrink-0" />
                              )}
                              <span className={feature.included ? "text-gray-300" : "text-gray-500"}>
                                {feature.name}
                              </span>
                              {feature.name === "Flexible cancellations" && (
                                <TooltipProvider>
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <HelpCircle className="h-4 w-4 text-gray-500 ml-1 cursor-help" />
                                    </TooltipTrigger>
                                    <TooltipContent className="bg-gray-800 text-gray-200 border-gray-700">
                                      <p className="max-w-xs">
                                        Cancel up to 30 minutes before your booking for a full refund.
                                      </p>
                                    </TooltipContent>
                                  </Tooltip>
                                </TooltipProvider>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button
                        className={`w-full ${
                          plan.popular
                            ? "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0"
                            : "bg-gray-800 hover:bg-gray-700 text-white"
                        }`}
                      >
                        {plan.cta}
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Enterprise Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-900 relative">
        <div className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] bg-center opacity-5"></div>
        <div className="container px-4 md:px-6 relative">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                  Need a Custom Solution?
                </h2>
                <p className="text-gray-400 md:text-xl/relaxed">
                  Our Enterprise plan offers tailored solutions for businesses of all sizes. Get in touch with our sales
                  team to discuss your specific requirements.
                </p>
              </div>
              <div className="space-y-4">
                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="text-xl font-bold text-white">Dedicated Account Manager</h3>
                  <p className="text-gray-400">
                    Work with a dedicated account manager who understands your business needs.
                  </p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="text-xl font-bold text-white">Custom Integration</h3>
                  <p className="text-gray-400">Integrate ParkSmart Vision with your existing systems and workflows.</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="text-xl font-bold text-white">Volume Discounts</h3>
                  <p className="text-gray-400">Special pricing for businesses with high volume parking needs.</p>
                </div>
              </div>
              <div className="pt-4">
                <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0">
                  Contact Our Sales Team
                </Button>
              </div>
            </div>
            <div className="space-y-4 p-6 border border-gray-800 rounded-xl bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5">
              <h3 className="text-2xl font-bold text-white">Enterprise Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-400" />
                  <span className="text-gray-300">Bulk booking capabilities</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-400" />
                  <span className="text-gray-300">Employee management</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-400" />
                  <span className="text-gray-300">Custom reporting</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-400" />
                  <span className="text-gray-300">API access</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-400" />
                  <span className="text-gray-300">SSO integration</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-400" />
                  <span className="text-gray-300">24/7 priority support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-400" />
                  <span className="text-gray-300">Custom contracts</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-green-400" />
                  <span className="text-gray-300">SLA guarantees</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-950">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                Frequently Asked Questions
              </h2>
              <p className="max-w-[700px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Find answers to common questions about our pricing and plans
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:gap-12">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="space-y-2 p-6 border border-gray-800 rounded-lg bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5 hover:shadow-green-500/10 hover:border-gray-700 transition-all"
              >
                <h3 className="text-xl font-bold text-white">{faq.question}</h3>
                <p className="text-gray-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-green-900/50 to-emerald-900/50 relative">
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.png')] bg-center opacity-10"></div>
        <div className="container px-4 md:px-6 text-center relative">
          <div className="flex flex-col items-center space-y-4 text-white">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Ready to Get Started?</h2>
            <p className="max-w-[600px] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed text-gray-300">
              Join thousands of drivers who save time and reduce stress with ParkSmart Vision.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center">
              <Link href="/auth/register">
                <Button size="lg" className="bg-white text-green-800 hover:bg-gray-200">
                  Create an Account
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
