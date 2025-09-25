import { MessageCircle, Phone, Mail, ExternalLink, Search, ChevronRight, Book, Users, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Badge } from "./ui/badge";

export function HelpPage() {
  const faqItems = [
    {
      question: "How do I file a complaint?",
      answer: "To file a complaint, tap the 'File a Complaint' button on the home page. Fill in all required fields including subject, description, and contact information. Submit the form and you'll receive a complaint ID for tracking."
    },
    {
      question: "How can I track my complaint status?",
      answer: "You can track your complaint status by going to 'My Complaints' section from the bottom navigation. Each complaint shows its current status: Pending, In Progress, Resolved, or Rejected."
    },
    {
      question: "What information do I need to provide?",
      answer: "When filing a complaint, provide a clear subject line, detailed description of the issue, your contact number, and any relevant location information. The more details you provide, the better we can assist you."
    },
    {
      question: "How long does it take to resolve complaints?",
      answer: "Resolution time varies depending on the complexity and type of complaint. Urgent issues are typically addressed within 24-48 hours, while standard complaints may take 3-7 business days."
    },
    {
      question: "Can I update or add information to my complaint?",
      answer: "Yes, you can add comments or additional information to your complaint by viewing it in 'My Complaints' and tapping the message icon. This helps provide updates or clarifications."
    },
    {
      question: "What if my complaint is rejected?",
      answer: "If your complaint is rejected, you'll receive a notification with the reason. You can file a new complaint with additional information or contact our support team for clarification."
    }
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: "Phone Support",
      description: "Call us for immediate assistance",
      contact: "+1 (555) 123-HELP",
      availability: "Mon-Fri, 8 AM - 6 PM"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us an email for detailed inquiries",
      contact: "support@complaintapp.com",
      availability: "Response within 24 hours"
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team",
      contact: "Available in app",
      availability: "Mon-Fri, 9 AM - 5 PM"
    }
  ];

  const helpCategories = [
    {
      icon: Book,
      title: "User Guide",
      description: "Step-by-step instructions",
      items: "12 articles"
    },
    {
      icon: Users,
      title: "Community",
      description: "Connect with other users",
      items: "Join forum"
    },
    {
      icon: AlertCircle,
      title: "Report Issues",
      description: "Technical problems and bugs",
      items: "Report now"
    }
  ];

  return (
    <div className="flex-1 p-6 space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Help & Support</h1>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search help articles..."
            className="pl-10"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-3">
        {helpCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{category.title}</p>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="text-xs">
                      {category.items}
                    </Badge>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Frequently Asked Questions</CardTitle>
          <CardDescription>
            Find answers to common questions about using the app
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="space-y-2">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-4">
                <AccordionTrigger className="text-left hover:no-underline">
                  <span className="font-medium text-sm">{item.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground pb-4">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      {/* Contact Support */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Contact Support</CardTitle>
          <CardDescription>
            Need additional help? Reach out to our support team
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <div key={index} className="flex items-start space-x-3 p-3 border rounded-lg">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="font-medium">{method.title}</p>
                  <p className="text-sm text-muted-foreground">{method.description}</p>
                  <p className="text-sm font-medium text-primary">{method.contact}</p>
                  <p className="text-xs text-muted-foreground">{method.availability}</p>
                </div>
                <Button variant="ghost" size="sm">
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Quick Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Quick Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p className="text-sm">Include photos or videos with your complaint for faster resolution.</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p className="text-sm">Check your complaint status regularly for updates and responses.</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p className="text-sm">Provide accurate contact information for timely communication.</p>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
            <p className="text-sm">Use the search feature to find answers quickly in help articles.</p>
          </div>
        </CardContent>
      </Card>

      {/* App Information */}
      <Card>
        <CardContent className="p-4 text-center space-y-2">
          <p className="text-sm font-medium">ComplaintApp v1.2.3</p>
          <p className="text-xs text-muted-foreground">
            For technical support, email us at tech@complaintapp.com
          </p>
          <div className="flex justify-center space-x-4 pt-2">
            <Button variant="ghost" size="sm" className="text-xs">
              Terms of Service
            </Button>
            <Button variant="ghost" size="sm" className="text-xs">
              Privacy Policy
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}