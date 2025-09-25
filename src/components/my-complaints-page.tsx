import { Search, Filter, Eye, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

export function MyComplaintsPage() {
  const complaints = [
    {
      id: "12345",
      subject: "Water supply issue",
      description: "Irregular water supply in building A",
      status: "in-progress",
      priority: "high",
      date: "2024-01-15",
      category: "Utilities"
    },
    {
      id: "12344",
      subject: "Road maintenance",
      description: "Pothole on main street needs repair",
      status: "resolved",
      priority: "medium",
      date: "2024-01-10",
      category: "Infrastructure"
    },
    {
      id: "12343",
      subject: "Streetlight not working",
      description: "Street light near park entrance is broken",
      status: "pending",
      priority: "low",
      date: "2024-01-08",
      category: "Infrastructure"
    },
    {
      id: "12342",
      subject: "Noise complaint",
      description: "Construction noise during restricted hours",
      status: "rejected",
      priority: "medium",
      date: "2024-01-05",
      category: "Community"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800";
      case "in-progress": return "bg-blue-100 text-blue-800";
      case "resolved": return "bg-green-100 text-green-800";
      case "rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filterByStatus = (status: string) => {
    if (status === "all") return complaints;
    return complaints.filter(complaint => complaint.status === status);
  };

  return (
    <div className="flex-1 p-6 space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">My Complaints</h1>
        
        {/* Search and Filter */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search complaints..."
              className="pl-10"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        <div className="text-center">
          <div className="text-2xl font-semibold text-primary">4</div>
          <div className="text-xs text-muted-foreground">Total</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-semibold text-yellow-600">1</div>
          <div className="text-xs text-muted-foreground">Pending</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-semibold text-blue-600">1</div>
          <div className="text-xs text-muted-foreground">Progress</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-semibold text-green-600">1</div>
          <div className="text-xs text-muted-foreground">Resolved</div>
        </div>
      </div>

      {/* Complaints List with Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="in-progress">Active</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3">
          {complaints.map((complaint) => (
            <Card key={complaint.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-base">#{complaint.id}</CardTitle>
                    <CardDescription className="font-medium text-foreground">
                      {complaint.subject}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={`text-xs ${getStatusColor(complaint.status)}`}>
                      {complaint.status.replace('-', ' ')}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {complaint.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-xs">
                      {complaint.category}
                    </Badge>
                    <Badge className={`text-xs ${getPriorityColor(complaint.priority)}`}>
                      {complaint.priority}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  Filed on {new Date(complaint.date).toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="pending" className="space-y-3">
          {filterByStatus("pending").map((complaint) => (
            <Card key={complaint.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-base">#{complaint.id}</CardTitle>
                    <CardDescription className="font-medium text-foreground">
                      {complaint.subject}
                    </CardDescription>
                  </div>
                  <Badge className={`text-xs ${getStatusColor(complaint.status)}`}>
                    {complaint.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  {complaint.description}
                </p>
                <div className="text-xs text-muted-foreground">
                  Filed on {new Date(complaint.date).toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="in-progress" className="space-y-3">
          {filterByStatus("in-progress").map((complaint) => (
            <Card key={complaint.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-base">#{complaint.id}</CardTitle>
                    <CardDescription className="font-medium text-foreground">
                      {complaint.subject}
                    </CardDescription>
                  </div>
                  <Badge className={`text-xs ${getStatusColor(complaint.status)}`}>
                    in progress
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  {complaint.description}
                </p>
                <div className="text-xs text-muted-foreground">
                  Filed on {new Date(complaint.date).toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="resolved" className="space-y-3">
          {filterByStatus("resolved").map((complaint) => (
            <Card key={complaint.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-base">#{complaint.id}</CardTitle>
                    <CardDescription className="font-medium text-foreground">
                      {complaint.subject}
                    </CardDescription>
                  </div>
                  <Badge className={`text-xs ${getStatusColor(complaint.status)}`}>
                    resolved
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  {complaint.description}
                </p>
                <div className="text-xs text-muted-foreground">
                  Filed on {new Date(complaint.date).toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}