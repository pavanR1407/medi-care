import React, { useState } from "react";
import { mockAppointments } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { CalendarDays, Clock, Users, CheckCircle2, XCircle, AlertCircle, TrendingUp } from "lucide-react";
import { Appointment } from "@/types";

const DoctorDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);

  const stats = [
    { label: "Total", value: appointments.length, icon: CalendarDays, color: "text-primary" },
    { label: "Pending", value: appointments.filter((a) => a.status === "pending").length, icon: AlertCircle, color: "text-medical-amber" },
    { label: "Completed", value: appointments.filter((a) => a.status === "completed").length, icon: CheckCircle2, color: "text-medical-green" },
    { label: "Cancelled", value: appointments.filter((a) => a.status === "cancelled").length, icon: XCircle, color: "text-destructive" },
  ];

  const handleComplete = (id: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "completed" as const } : a))
    );
    toast.success("Appointment marked as completed");
  };

  const pendingAppointments = appointments.filter((a) => a.status === "pending");

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Doctor Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Overview of your appointments</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="glass-card">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl bg-muted flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upcoming Appointments */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Upcoming Appointments
        </h2>
        {pendingAppointments.length === 0 ? (
          <p className="text-muted-foreground text-sm text-center py-8">No pending appointments</p>
        ) : (
          <div className="space-y-3">
            {pendingAppointments.map((apt) => (
              <Card key={apt.id} className="glass-card">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-foreground flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary" />
                      {apt.patient_name}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="w-3.5 h-3.5" />
                        {apt.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {apt.time}
                      </span>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    className="medical-gradient gap-1 text-xs"
                    onClick={() => handleComplete(apt.id)}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Complete
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
