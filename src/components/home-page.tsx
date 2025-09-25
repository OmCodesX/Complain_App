import { Plus, MessageSquarePlus } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function HomePage() {
  return (
    <div className="flex-1 p-6 space-y-6">
      {/* Welcome Section */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-semibold">Welcome</h1>
        <p className="text-muted-foreground">How can we help you today?</p>
      </div>

      {/* Main Complaint Button */}
      <div className="flex justify-center">
        <Dialog>
          <DialogTrigger asChild>
            <Button size="lg" className="h-16 px-8 rounded-full shadow-lg">
              <Plus className="w-6 h-6 mr-3" />
              File a Complaint
            </Button>
          </DialogTrigger>
          <DialogContent className="w-[90vw] max-w-md">
            <DialogHeader>
              <DialogTitle>File a Complaint</DialogTitle>
              <DialogDescription>
                Please provide details about your complaint. We'll get back to you soon.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="Brief description of your complaint"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Please describe your complaint in detail..."
                  className="min-h-[100px]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact">Contact Number</Label>
                <Input
                  id="contact"
                  placeholder="Your phone number"
                  type="tel"
                />
              </div>
              <Button className="w-full">
                Submit Complaint
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center">
              <MessageSquarePlus className="w-5 h-5 mr-2" />
              Quick Report
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-sm">
              Report an urgent issue
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Track Status</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-sm">
              Check your complaint status
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="space-y-3">
        <h2 className="text-lg font-medium">Recent Activity</h2>
        <div className="space-y-2">
          <Card>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-sm">Complaint #12345</p>
                  <p className="text-sm text-muted-foreground">Water supply issue</p>
                </div>
                <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                  In Progress
                </span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-medium text-sm">Complaint #12344</p>
                  <p className="text-sm text-muted-foreground">Road maintenance</p>
                </div>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                  Resolved
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}