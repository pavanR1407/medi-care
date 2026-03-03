import React, { useState } from "react";
import { mockAppointments } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Calendar, Clock, Users, CheckCircle2 } from "lucide-react";
import { Appointment } from "@/types";

const statusStyles: Record<string, string> = {
  pending: "bg-medical-amber/10 text-medical-amber border-medical-amber/20",
  completed: "bg-medical-green/10 text-medical-green border-medical-green/20",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
};

const DoctorAppointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);

  const handleComplete = (id: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "completed" as const } : a))
    );
    toast.success("Appointment marked as completed");
  };

  const renderAppointments = (status: Appointment["status"]) => {
    const filtered = appointments.filter((a) => a.status === status);
    if (filtered.length === 0) {
      return <p className="text-center py-8 text-muted-foreground text-sm">No {status} appointments</p>;
    }
    return (
      <div className="space-y-3">
        {filtered.map((apt) => (
          <Card key={apt.id} className="glass-card">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  {apt.patient_name}
                </h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {apt.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {apt.time}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={statusStyles[apt.status]}>
                  {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                </Badge>
                {apt.status === "pending" && (
                  <Button
                    size="sm"
                    className="medical-gradient gap-1 text-xs"
                    onClick={() => handleComplete(apt.id)}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Complete
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Appointments</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage patient appointments</p>
      </div>

      <Tabs defaultValue="pending">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>
        <TabsContent value="pending" className="mt-4">{renderAppointments("pending")}</TabsContent>
        <TabsContent value="completed" className="mt-4">{renderAppointments("completed")}</TabsContent>
        <TabsContent value="cancelled" className="mt-4">{renderAppointments("cancelled")}</TabsContent>
      </Tabs>
    </div>
  );
};

export default DoctorAppointments;
