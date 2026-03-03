import React, { useState } from "react";
import { mockAppointments } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Calendar, Clock, Stethoscope, XCircle } from "lucide-react";
import { Appointment } from "@/types";

const statusStyles: Record<string, string> = {
  pending: "bg-medical-amber/10 text-medical-amber border-medical-amber/20",
  completed: "bg-medical-green/10 text-medical-green border-medical-green/20",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
};

const UserAppointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);

  const handleCancel = (id: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "cancelled" as const } : a))
    );
    toast.success("Appointment cancelled");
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
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground">{apt.doctor_name}</h3>
                  <div className="flex items-center gap-1.5 text-sm text-primary">
                    <Stethoscope className="w-3.5 h-3.5" />
                    {apt.doctor_specialization}
                  </div>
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
                <div className="flex flex-col items-end gap-2">
                  <Badge variant="outline" className={statusStyles[apt.status]}>
                    {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                  </Badge>
                  {apt.status === "pending" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:bg-destructive/10 gap-1 text-xs"
                      onClick={() => handleCancel(apt.id)}
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Cancel
                    </Button>
                  )}
                </div>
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
        <h1 className="text-2xl font-bold text-foreground">My Appointments</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your appointments</p>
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

export default UserAppointments;
