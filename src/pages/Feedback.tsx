import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  MessageSquare,
  Star,
  ThumbsUp,
  ThumbsDown,
  Reply,
  Filter,
  Send,
} from "lucide-react";

const feedbackData = [
  {
    id: "F001",
    patient: "Alice Thompson",
    date: "Dec 15, 2024",
    rating: 5,
    category: "Service",
    message: "Excellent care and attention from Dr. Wilson. The staff was very friendly and professional. Highly recommend!",
    status: "Responded",
    response: "Thank you for your kind words! We're glad you had a positive experience.",
  },
  {
    id: "F002",
    patient: "James Wilson",
    date: "Dec 14, 2024",
    rating: 4,
    category: "Wait Time",
    message: "Good service overall, but had to wait longer than expected for my appointment. Otherwise everything was great.",
    status: "Pending",
    response: null,
  },
  {
    id: "F003",
    patient: "Sophie Brown",
    date: "Dec 13, 2024",
    rating: 5,
    category: "Facility",
    message: "The new wing of the hospital is beautiful and very clean. Modern equipment and comfortable waiting areas.",
    status: "Responded",
    response: "We're thrilled you appreciate our facility upgrades!",
  },
  {
    id: "F004",
    patient: "Michael Lee",
    date: "Dec 12, 2024",
    rating: 3,
    category: "Billing",
    message: "Had some confusion with my billing statement. Would appreciate clearer itemization of services.",
    status: "Pending",
    response: null,
  },
  {
    id: "F005",
    patient: "Emma Davis",
    date: "Dec 11, 2024",
    rating: 5,
    category: "Doctor",
    message: "Dr. Davis is amazing with children! My daughter was so comfortable during her visit. Thank you!",
    status: "Responded",
    response: "Thank you! Dr. Davis loves working with children and we're glad your daughter felt at ease.",
  },
];

const Feedback = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [replyText, setReplyText] = useState("");

  const filteredFeedback = feedbackData.filter(
    (feedback) =>
      feedback.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      feedback.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const avgRating = (
    feedbackData.reduce((sum, f) => sum + f.rating, 0) / feedbackData.length
  ).toFixed(1);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-warning fill-warning" : "text-muted-foreground"
        }`}
      />
    ));
  };

  return (
    <AppLayout title="Feedback & Support" subtitle="View patient feedback and respond to inquiries">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="stat-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-warning/20 flex items-center justify-center">
                <Star className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Rating</p>
                <p className="text-2xl font-bold text-foreground">{avgRating}/5</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Feedback</p>
                <p className="text-2xl font-bold text-foreground">{feedbackData.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-success/20 flex items-center justify-center">
                <ThumbsUp className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Positive</p>
                <p className="text-2xl font-bold text-foreground">
                  {feedbackData.filter((f) => f.rating >= 4).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <Reply className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Response</p>
                <p className="text-2xl font-bold text-foreground">
                  {feedbackData.filter((f) => f.status === "Pending").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search feedback..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
      </div>

      {/* Feedback List */}
      <Tabs defaultValue="all" className="stat-card">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Feedback</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="responded">Responded</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredFeedback.map((feedback, index) => (
            <Card
              key={feedback.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Patient Info */}
                  <div className="flex items-start gap-4 flex-1">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {feedback.patient
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-foreground">
                          {feedback.patient}
                        </h4>
                        <Badge variant="outline">{feedback.category}</Badge>
                        <span
                          className={
                            feedback.status === "Responded"
                              ? "badge-success"
                              : "badge-warning"
                          }
                        >
                          {feedback.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        {renderStars(feedback.rating)}
                        <span className="text-sm text-muted-foreground ml-2">
                          {feedback.date}
                        </span>
                      </div>
                      <p className="text-muted-foreground mb-4">{feedback.message}</p>

                      {/* Response */}
                      {feedback.response && (
                        <div className="bg-muted/50 rounded-lg p-4 mt-3">
                          <p className="text-sm font-medium text-foreground mb-1">
                            Admin Response:
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {feedback.response}
                          </p>
                        </div>
                      )}

                      {/* Reply Button */}
                      {feedback.status === "Pending" && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="mt-3 gap-2">
                              <Reply className="w-4 h-4" />
                              Reply
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Reply to {feedback.patient}</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="bg-muted/50 rounded-lg p-4">
                                <p className="text-sm text-muted-foreground">
                                  "{feedback.message}"
                                </p>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="reply">Your Response</Label>
                                <Textarea
                                  id="reply"
                                  placeholder="Type your response..."
                                  value={replyText}
                                  onChange={(e) => setReplyText(e.target.value)}
                                  rows={4}
                                />
                              </div>
                              <Button className="w-full gap-2">
                                <Send className="w-4 h-4" />
                                Send Response
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="pending">
          <p className="text-muted-foreground text-center py-8">Pending feedback view</p>
        </TabsContent>
        <TabsContent value="responded">
          <p className="text-muted-foreground text-center py-8">Responded feedback view</p>
        </TabsContent>
      </Tabs>
    </AppLayout>
  );
};

export default Feedback;
