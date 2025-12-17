import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  MessageSquare,
  Star,
  ThumbsUp,
  Reply,
  Filter,
  Send,
  Plus,
} from "lucide-react";
import { dataService, Feedback as FeedbackType, Patient } from "@/services/dataService";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

const Feedback = () => {
  const [feedback, setFeedback] = useState<FeedbackType[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [replyDialogOpen, setReplyDialogOpen] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [formData, setFormData] = useState({
    patientId: "",
    rating: 5,
    category: "Service" as "Service" | "Wait Time" | "Facility" | "Billing" | "Doctor" | "Other",
    message: "",
  });
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setFeedback(dataService.getFeedback());
    setPatients(dataService.getPatients());
  };

  const filteredFeedback = feedback.filter(
    (item) =>
      item.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const avgRating =
    feedback.length > 0
      ? (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(1)
      : "0.0";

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

  const handleAdd = () => {
    setFormData({
      patientId: "",
      rating: 5,
      category: "Service",
      message: "",
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = () => {
    if (!formData.patientId || !formData.message) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    try {
      const patient = patients.find(p => p.id === formData.patientId);
      if (!patient) {
        toast({
          title: "Error",
          description: "Patient not found",
          variant: "destructive",
        });
        return;
      }

      dataService.addFeedback({
        patientId: formData.patientId,
        patientName: patient.name,
        date: new Date().toISOString().split('T')[0],
        rating: formData.rating,
        category: formData.category,
        message: formData.message,
        status: "Pending",
      });

      toast({
        title: "Success",
        description: "Feedback submitted successfully",
      });
      loadData();
      setIsDialogOpen(false);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit feedback",
        variant: "destructive",
      });
    }
  };

  const handleReply = (feedbackId: string) => {
    if (!replyText.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a response",
        variant: "destructive",
      });
      return;
    }

    try {
      const updated = dataService.updateFeedback(feedbackId, {
        status: "Responded",
        response: replyText,
        respondedBy: user?.name || "Admin",
        respondedAt: new Date().toISOString(),
      });

      if (updated) {
        toast({
          title: "Success",
          description: "Response sent successfully",
        });
        loadData();
        setReplyDialogOpen(null);
        setReplyText("");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send response",
        variant: "destructive",
      });
    }
  };

  const pendingFeedback = feedback.filter(f => f.status === "Pending");
  const respondedFeedback = feedback.filter(f => f.status === "Responded");
  const positiveFeedback = feedback.filter(f => f.rating >= 4).length;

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
                <p className="text-2xl font-bold text-foreground">{feedback.length}</p>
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
                <p className="text-2xl font-bold text-foreground">{positiveFeedback}</p>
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
                <p className="text-2xl font-bold text-foreground">{pendingFeedback.length}</p>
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
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Submit Feedback
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Submit Feedback</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="patient">Patient *</Label>
                <Select
                  value={formData.patientId}
                  onValueChange={(value) => setFormData({ ...formData, patientId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select patient" />
                  </SelectTrigger>
                  <SelectContent>
                    {patients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.id}>
                        {patient.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value: FeedbackType['category']) =>
                    setFormData({ ...formData, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Service">Service</SelectItem>
                    <SelectItem value="Wait Time">Wait Time</SelectItem>
                    <SelectItem value="Facility">Facility</SelectItem>
                    <SelectItem value="Billing">Billing</SelectItem>
                    <SelectItem value="Doctor">Doctor</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Rating *</Label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: star })}
                      className="focus:outline-none"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= formData.rating
                            ? "text-warning fill-warning"
                            : "text-muted-foreground"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  placeholder="Share your feedback..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSubmit}>Submit</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Feedback List */}
      <Tabs defaultValue="all" className="stat-card">
        <TabsList className="mb-4">
          <TabsTrigger value="all">All Feedback</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="responded">Responded</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredFeedback.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No feedback found</div>
          ) : (
            filteredFeedback.map((item, index) => (
              <Card
                key={item.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    {/* Patient Info */}
                    <div className="flex items-start gap-4 flex-1">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {item.patientName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-semibold text-foreground">{item.patientName}</h4>
                          <Badge variant="outline">{item.category}</Badge>
                          <span
                            className={
                              item.status === "Responded"
                                ? "badge-success"
                                : "badge-warning"
                            }
                          >
                            {item.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                          {renderStars(item.rating)}
                          <span className="text-sm text-muted-foreground ml-2">
                            {format(new Date(item.date), "MMM dd, yyyy")}
                          </span>
                        </div>
                        <p className="text-muted-foreground mb-4">{item.message}</p>

                        {/* Response */}
                        {item.response && (
                          <div className="bg-muted/50 rounded-lg p-4 mt-3">
                            <p className="text-sm font-medium text-foreground mb-1">
                              Admin Response ({item.respondedBy}):
                            </p>
                            <p className="text-sm text-muted-foreground">{item.response}</p>
                            {item.respondedAt && (
                              <p className="text-xs text-muted-foreground mt-2">
                                {format(new Date(item.respondedAt), "MMM dd, yyyy 'at' h:mm a")}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Reply Button */}
                        {item.status === "Pending" && (
                          <Dialog open={replyDialogOpen === item.id} onOpenChange={(open) => {
                            setReplyDialogOpen(open ? item.id : null);
                            if (!open) setReplyText("");
                          }}>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm" className="mt-3 gap-2">
                                <Reply className="w-4 h-4" />
                                Reply
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Reply to {item.patientName}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4 py-4">
                                <div className="bg-muted/50 rounded-lg p-4">
                                  <p className="text-sm text-muted-foreground">
                                    "{item.message}"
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
                                <Button
                                  className="w-full gap-2"
                                  onClick={() => handleReply(item.id)}
                                >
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
            ))
          )}
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {pendingFeedback.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No pending feedback</div>
          ) : (
            pendingFeedback.map((item, index) => (
              <Card key={item.id} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {item.patientName.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-foreground">{item.patientName}</h4>
                        <Badge variant="outline">{item.category}</Badge>
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        {renderStars(item.rating)}
                        <span className="text-sm text-muted-foreground ml-2">
                          {format(new Date(item.date), "MMM dd, yyyy")}
                        </span>
                      </div>
                      <p className="text-muted-foreground mb-4">{item.message}</p>
                      <Dialog open={replyDialogOpen === item.id} onOpenChange={(open) => {
                        setReplyDialogOpen(open ? item.id : null);
                        if (!open) setReplyText("");
                      }}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="gap-2">
                            <Reply className="w-4 h-4" />
                            Reply
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Reply to {item.patientName}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="bg-muted/50 rounded-lg p-4">
                              <p className="text-sm text-muted-foreground">"{item.message}"</p>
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
                            <Button className="w-full gap-2" onClick={() => handleReply(item.id)}>
                              <Send className="w-4 h-4" />
                              Send Response
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>

        <TabsContent value="responded" className="space-y-4">
          {respondedFeedback.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No responded feedback</div>
          ) : (
            respondedFeedback.map((item, index) => (
              <Card key={item.id} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {item.patientName.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-foreground">{item.patientName}</h4>
                        <Badge variant="outline">{item.category}</Badge>
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        {renderStars(item.rating)}
                        <span className="text-sm text-muted-foreground ml-2">
                          {format(new Date(item.date), "MMM dd, yyyy")}
                        </span>
                      </div>
                      <p className="text-muted-foreground mb-4">{item.message}</p>
                      {item.response && (
                        <div className="bg-muted/50 rounded-lg p-4 mt-3">
                          <p className="text-sm font-medium text-foreground mb-1">
                            Admin Response ({item.respondedBy}):
                          </p>
                          <p className="text-sm text-muted-foreground">{item.response}</p>
                          {item.respondedAt && (
                            <p className="text-xs text-muted-foreground mt-2">
                              {format(new Date(item.respondedAt), "MMM dd, yyyy 'at' h:mm a")}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </AppLayout>
  );
};

export default Feedback;

