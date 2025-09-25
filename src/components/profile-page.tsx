import { Edit2, Phone, Mail, MapPin, Calendar, Camera } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";

export function ProfilePage() {
  const userStats = [
    { label: "Total Complaints", value: "4", color: "text-primary" },
    { label: "Resolved", value: "1", color: "text-green-600" },
    { label: "In Progress", value: "1", color: "text-blue-600" },
    { label: "Pending", value: "1", color: "text-yellow-600" }
  ];

  const recentActivity = [
    {
      action: "Complaint Filed",
      description: "Water supply issue #12345",
      date: "2 days ago",
      status: "in-progress"
    },
    {
      action: "Complaint Resolved",
      description: "Road maintenance #12344", 
      date: "5 days ago",
      status: "resolved"
    },
    {
      action: "Comment Added",
      description: "Additional details for #12343",
      date: "1 week ago",
      status: "pending"
    }
  ];

  return (
    <div className="flex-1 p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Profile</h1>
        <Button variant="outline" size="sm">
          <Edit2 className="w-4 h-4 mr-2" />
          Edit
        </Button>
      </div>

      {/* Profile Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <Avatar className="w-20 h-20">
                <AvatarImage src="" />
                <AvatarFallback className="text-xl">AB</AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                variant="secondary"
                className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full"
              >
                <Camera className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="text-center space-y-1">
              <h2 className="text-xl font-semibold">Alex Brown</h2>
              <p className="text-muted-foreground">Resident ID: R123456</p>
              <Badge variant="secondary" className="mt-2">
                Verified User
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-3">
            <Phone className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-medium">+1 (555) 123-4567</p>
              <p className="text-sm text-muted-foreground">Primary phone</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Mail className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-medium">alex.brown@email.com</p>
              <p className="text-sm text-muted-foreground">Primary email</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <MapPin className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Building A, Apt 204</p>
              <p className="text-sm text-muted-foreground">123 Main Street, City</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="font-medium">Member since January 2023</p>
              <p className="text-sm text-muted-foreground">Account created</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Complaint Statistics</CardTitle>
          <CardDescription>Your complaint activity overview</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {userStats.map((stat, index) => (
              <div key={index} className="text-center space-y-1">
                <div className={`text-2xl font-semibold ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent Activity</CardTitle>
          <CardDescription>Your latest actions and updates</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index}>
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className="font-medium text-sm">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">
                    {activity.description}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">{activity.date}</p>
                  <Badge 
                    variant="outline" 
                    className={`text-xs mt-1 ${
                      activity.status === 'resolved' ? 'text-green-600' :
                      activity.status === 'in-progress' ? 'text-blue-600' :
                      'text-yellow-600'
                    }`}
                  >
                    {activity.status.replace('-', ' ')}
                  </Badge>
                </div>
              </div>
              {index < recentActivity.length - 1 && (
                <Separator className="mt-4" />
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Account Actions */}
      <div className="space-y-3">
        <Button variant="outline" className="w-full justify-start">
          <Edit2 className="w-4 h-4 mr-2" />
          Edit Personal Information
        </Button>
        <Button variant="outline" className="w-full justify-start">
          <Phone className="w-4 h-4 mr-2" />
          Update Contact Details
        </Button>
        <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
          <Mail className="w-4 h-4 mr-2" />
          Request Account Deletion
        </Button>
      </div>
    </div>
  );
}