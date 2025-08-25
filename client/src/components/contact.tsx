import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MessageSquare, Briefcase, Calendar, Zap, Send } from "lucide-react";
import type { InsertContact } from "@shared/schema";

export default function Contact() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [quickForm, setQuickForm] = useState({
    fullName: "",
    email: "",
    message: ""
  });

  const [detailedForm, setDetailedForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    services: [] as string[],
    budget: "",
    timeline: "",
    message: "",
    additionalInfo: ""
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
    },
    onError: () => {
      toast({
        title: "Error sending message",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate({
      ...quickForm,
      isQuickForm: true,
      services: [],
    });
    setQuickForm({ fullName: "", email: "", message: "" });
  };

  const handleDetailedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate({
      ...detailedForm,
      isQuickForm: false,
    });
    setDetailedForm({
      fullName: "",
      email: "",
      phone: "",
      company: "",
      projectType: "",
      services: [],
      budget: "",
      timeline: "",
      message: "",
      additionalInfo: ""
    });
  };

  const handleServiceToggle = (service: string) => {
    setDetailedForm(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const scheduleCall = () => {
    toast({
      title: "Scheduling feature",
      description: "Calendar booking system would open here.",
    });
  };

  const openWhatsApp = () => {
    toast({
      title: "WhatsApp integration",
      description: "WhatsApp chat would open here.",
    });
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-light-gray border border-border-gray rounded-full px-4 py-2 text-sm text-brand-blue font-semibold mb-6">
            <Mail className="w-4 h-4" />
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="contact-heading">
            Let's Build Something <span className="text-brand-blue">Amazing</span>
          </h2>
          <p className="text-xl text-brand-gray max-w-3xl mx-auto">
            Ready to start your project? Get in touch with us and let's discuss how we can help bring your ideas to life.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Quick Contact */}
          <Card className="bg-light-gray border-gray-100 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-brand-blue rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Quick Contact</h3>
                <p className="text-brand-gray text-sm">Get a response within 24 hours</p>
              </div>

              <form onSubmit={handleQuickSubmit} className="space-y-4" data-testid="quick-contact-form">
                <div className="flex gap-3">
                  <Input
                    type="text"
                    placeholder="Your name"
                    value={quickForm.fullName}
                    onChange={(e) => setQuickForm(prev => ({ ...prev, fullName: e.target.value }))}
                    required
                    data-testid="quick-form-name"
                  />
                  <Input
                    type="email"
                    placeholder="Email"
                    value={quickForm.email}
                    onChange={(e) => setQuickForm(prev => ({ ...prev, email: e.target.value }))}
                    required
                    data-testid="quick-form-email"
                  />
                </div>
                <Textarea
                  placeholder="Brief message..."
                  rows={3}
                  value={quickForm.message}
                  onChange={(e) => setQuickForm(prev => ({ ...prev, message: e.target.value }))}
                  required
                  data-testid="quick-form-message"
                />
                <Button
                  type="submit"
                  className="w-full bg-brand-blue hover:bg-blue-700"
                  disabled={contactMutation.isPending}
                  data-testid="quick-form-submit"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
                <p className="text-xs text-brand-gray text-center">We'll get back to you within 24 hours</p>
              </form>
            </CardContent>
          </Card>

          {/* Schedule Meeting */}
          <Card className="bg-light-gray border-gray-100 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-brand-blue rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Schedule Meeting</h3>
                <p className="text-brand-gray text-sm">Book a consultation call</p>
              </div>

              <div className="space-y-4">
                <Button
                  variant="outline"
                  className="w-full justify-between text-left"
                  onClick={scheduleCall}
                  data-testid="schedule-phone-call"
                >
                  📞 Phone Call (30 min)
                  <span>→</span>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-between text-left"
                  onClick={scheduleCall}
                  data-testid="schedule-video-call"
                >
                  💻 Video Call (45 min)
                  <span>→</span>
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-between text-left"
                  onClick={scheduleCall}
                  data-testid="schedule-in-person"
                >
                  🏢 In-Person Meeting
                  <span>→</span>
                </Button>
              </div>

              <div className="mt-6 space-y-2 text-center">
                <p className="text-xs text-brand-gray">Available Times:</p>
                <p className="text-xs text-brand-gray">Mon-Fri: 9:00 AM - 6:00 PM EST</p>
                <p className="text-xs text-brand-gray">Weekend: By appointment</p>
              </div>
            </CardContent>
          </Card>

          {/* Direct Contact */}
          <Card className="bg-light-gray border-gray-100 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-brand-blue rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Direct Contact</h3>
                <p className="text-brand-gray text-sm">Reach us directly</p>
              </div>

              <div className="space-y-4">
                <a
                  href="mailto:hello@sparkbubble.com"
                  className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-brand-blue hover:bg-blue-50 transition-all duration-200 group"
                  data-testid="contact-email"
                >
                  <span className="text-xl">📧</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 group-hover:text-brand-blue">Email</div>
                    <div className="text-sm text-brand-gray truncate">hello@sparkbubble.com</div>
                  </div>
                </a>

                <a
                  href="tel:+1234567890"
                  className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-brand-blue hover:bg-blue-50 transition-all duration-200 group"
                  data-testid="contact-phone"
                >
                  <span className="text-xl">📱</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 group-hover:text-brand-blue">Phone</div>
                    <div className="text-sm text-brand-gray">+1 (234) 567-8900</div>
                  </div>
                </a>

                <button
                  onClick={openWhatsApp}
                  className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:border-brand-blue hover:bg-blue-50 transition-all duration-200 group w-full text-left"
                  data-testid="contact-whatsapp"
                >
                  <span className="text-xl">💬</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-gray-900 group-hover:text-brand-blue">WhatsApp</div>
                    <div className="text-sm text-brand-gray">Instant messaging</div>
                  </div>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Contact Form */}
        <Card className="bg-light-gray border-gray-100">
          <CardContent className="p-8 lg:p-12">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Tell Us About Your Project</h3>
                <p className="text-brand-gray">The more details you provide, the better we can help you achieve your goals.</p>
              </div>

              <form onSubmit={handleDetailedSubmit} className="space-y-6" data-testid="detailed-contact-form">
                {/* Personal Info Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="fullName" className="text-sm font-semibold text-gray-900 mb-2">Full Name *</Label>
                    <Input
                      id="fullName"
                      type="text"
                      value={detailedForm.fullName}
                      onChange={(e) => setDetailedForm(prev => ({ ...prev, fullName: e.target.value }))}
                      required
                      data-testid="detailed-form-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-sm font-semibold text-gray-900 mb-2">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={detailedForm.email}
                      onChange={(e) => setDetailedForm(prev => ({ ...prev, email: e.target.value }))}
                      required
                      data-testid="detailed-form-email"
                    />
                  </div>
                </div>

                {/* Contact & Company Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="phone" className="text-sm font-semibold text-gray-900 mb-2">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={detailedForm.phone}
                      onChange={(e) => setDetailedForm(prev => ({ ...prev, phone: e.target.value }))}
                      data-testid="detailed-form-phone"
                    />
                  </div>
                  <div>
                    <Label htmlFor="company" className="text-sm font-semibold text-gray-900 mb-2">Company/Organization</Label>
                    <Input
                      id="company"
                      type="text"
                      value={detailedForm.company}
                      onChange={(e) => setDetailedForm(prev => ({ ...prev, company: e.target.value }))}
                      data-testid="detailed-form-company"
                    />
                  </div>
                </div>

                {/* Project Type */}
                <div>
                  <Label htmlFor="projectType" className="text-sm font-semibold text-gray-900 mb-2">Project Type *</Label>
                  <Select value={detailedForm.projectType} onValueChange={(value) => setDetailedForm(prev => ({ ...prev, projectType: value }))}>
                    <SelectTrigger data-testid="detailed-form-project-type">
                      <SelectValue placeholder="Select project type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="web-development">Web Development</SelectItem>
                      <SelectItem value="mobile-app">Mobile App</SelectItem>
                      <SelectItem value="backend-api">Backend & API</SelectItem>
                      <SelectItem value="ai-integration">AI Integration</SelectItem>
                      <SelectItem value="cloud-solutions">Cloud Solutions</SelectItem>
                      <SelectItem value="devops">DevOps & Maintenance</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Services Needed */}
                <div>
                  <Label className="text-sm font-semibold text-gray-900 mb-4">Services Needed (Select all that apply)</Label>
                  <div className="grid md:grid-cols-3 gap-3">
                    {[
                      "Frontend Development",
                      "Backend Development", 
                      "Database Design",
                      "UI/UX Design",
                      "Cloud Deployment",
                      "Ongoing Support"
                    ].map((service) => (
                      <div key={service} className="flex items-center space-x-2 p-3 bg-white rounded-lg border border-gray-200 hover:border-brand-blue hover:bg-blue-50 transition-all duration-200">
                        <Checkbox
                          id={service}
                          checked={detailedForm.services.includes(service)}
                          onCheckedChange={() => handleServiceToggle(service)}
                          data-testid={`service-${service.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        />
                        <Label htmlFor={service} className="text-sm font-medium text-gray-900 cursor-pointer">
                          {service}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Budget & Timeline */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="budget" className="text-sm font-semibold text-gray-900 mb-2">Budget Range</Label>
                    <Select value={detailedForm.budget} onValueChange={(value) => setDetailedForm(prev => ({ ...prev, budget: value }))}>
                      <SelectTrigger data-testid="detailed-form-budget">
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                        <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                        <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                        <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                        <SelectItem value="100k+">$100,000+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="timeline" className="text-sm font-semibold text-gray-900 mb-2">Timeline</Label>
                    <Select value={detailedForm.timeline} onValueChange={(value) => setDetailedForm(prev => ({ ...prev, timeline: value }))}>
                      <SelectTrigger data-testid="detailed-form-timeline">
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asap">ASAP (Rush project)</SelectItem>
                        <SelectItem value="1-2months">1-2 months</SelectItem>
                        <SelectItem value="3-6months">3-6 months</SelectItem>
                        <SelectItem value="6months+">6+ months</SelectItem>
                        <SelectItem value="flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <Label htmlFor="message" className="text-sm font-semibold text-gray-900 mb-2">Project Description *</Label>
                  <Textarea
                    id="message"
                    rows={5}
                    placeholder="Please describe your project, goals, target audience, and any specific requirements or features you have in mind..."
                    value={detailedForm.message}
                    onChange={(e) => setDetailedForm(prev => ({ ...prev, message: e.target.value }))}
                    required
                    data-testid="detailed-form-message"
                  />
                </div>

                {/* Additional Info */}
                <div>
                  <Label htmlFor="additionalInfo" className="text-sm font-semibold text-gray-900 mb-2">Additional Information</Label>
                  <Textarea
                    id="additionalInfo"
                    rows={3}
                    placeholder="Any additional information, questions, or specific requirements..."
                    value={detailedForm.additionalInfo}
                    onChange={(e) => setDetailedForm(prev => ({ ...prev, additionalInfo: e.target.value }))}
                    data-testid="detailed-form-additional-info"
                  />
                </div>

                {/* Submit Button */}
                <div className="text-center pt-4">
                  <Button
                    type="submit"
                    className="bg-brand-blue hover:bg-blue-700 px-12 py-4 text-lg font-semibold inline-flex items-center gap-2"
                    disabled={contactMutation.isPending}
                    data-testid="detailed-form-submit"
                  >
                    {contactMutation.isPending ? "Sending..." : "Send Project Details"}
                    <Send className="w-5 h-5" />
                  </Button>
                  <p className="text-sm text-brand-gray mt-4">
                    We'll review your project details and get back to you within 24 hours with a customized proposal.
                  </p>
                </div>
              </form>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
