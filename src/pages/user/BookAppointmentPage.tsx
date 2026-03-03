import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockDoctors } from "@/data/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";
import { ArrowLeft, CalendarDays, Clock, CheckCircle2 } from "lucide-react";
import { format, isAfter, startOfToday } from "date-fns";

const BookAppointmentPage: React.FC = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const doctor = mockDoctors.find((d) => d.id === doctorId);

  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [booked, setBooked] = useState(false);

  if (!doctor) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">Doctor not found</p>
      </div>
    );
  }

  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const isAvailableDay = (date: Date) => {
    const dayName = dayNames[date.getDay()];
    return doctor.available_days.includes(dayName) && isAfter(date, startOfToday());
  };

  const handleBook = () => {
    if (!selectedDate || !selectedSlot) {
      toast.error("Please select a date and time slot");
      return;
    }
    // Mock booking
    setBooked(true);
    toast.success("Appointment booked successfully!");
  };

  if (booked) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
        <div className="w-20 h-20 rounded-full bg-medical-green/10 flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-medical-green" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Appointment Booked!</h2>
        <p className="text-muted-foreground text-center max-w-sm">
          Your appointment with {doctor.name} on {selectedDate && format(selectedDate, "PPP")} at {selectedSlot} has been confirmed.
        </p>
        <div className="flex gap-3 mt-6">
          <Button variant="outline" onClick={() => navigate("/user/appointments")}>
            My Appointments
          </Button>
          <Button className="medical-gradient" onClick={() => navigate("/user/dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
      <Button variant="ghost" className="gap-2 text-muted-foreground" onClick={() => navigate(-1)}>
        <ArrowLeft className="w-4 h-4" /> Back
      </Button>

      <h1 className="text-2xl font-bold text-foreground">Book Appointment</h1>

      {/* Doctor summary */}
      <Card className="glass-card">
        <CardContent className="p-4 flex items-center gap-4">
          <Avatar className="w-14 h-14 rounded-xl">
            <AvatarFallback className="rounded-xl medical-gradient text-primary-foreground font-bold">
              {doctor.name.split(" ").slice(1).map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold text-foreground">{doctor.name}</h3>
            <p className="text-sm text-primary">{doctor.specialization}</p>
          </div>
        </CardContent>
      </Card>

      {/* Date Picker */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <CalendarDays className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-foreground">Select Date</h2>
          </div>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => { setSelectedDate(date); setSelectedSlot(null); }}
            disabled={(date) => !isAvailableDay(date)}
            className="rounded-lg border border-border pointer-events-auto"
          />
          {selectedDate && (
            <p className="text-sm text-primary mt-3 font-medium">
              Selected: {format(selectedDate, "EEEE, MMMM d, yyyy")}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Time Slots */}
      {selectedDate && (
        <Card className="glass-card animate-fade-in">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-primary" />
              <h2 className="font-semibold text-foreground">Select Time</h2>
            </div>
            {(["Morning", "Afternoon", "Evening"] as const).map((period) => {
              const slots = doctor.available_slots.filter((s) => s.period === period);
              if (slots.length === 0) return null;
              return (
                <div key={period} className="mb-4 last:mb-0">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">{period}</p>
                  <div className="flex flex-wrap gap-2">
                    {slots.map((slot) => (
                      <button
                        key={slot.time}
                        onClick={() => setSelectedSlot(slot.time)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all border ${
                          selectedSlot === slot.time
                            ? "medical-gradient text-primary-foreground border-transparent medical-shadow"
                            : "border-border text-foreground hover:border-primary/30 hover:bg-primary/5"
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* Confirm */}
      {selectedDate && selectedSlot && (
        <div className="animate-fade-in">
          <Button className="w-full medical-gradient medical-shadow-lg py-6 text-base" onClick={handleBook}>
            Confirm Appointment — {format(selectedDate, "MMM d")} at {selectedSlot}
          </Button>
        </div>
      )}
    </div>
  );
};

export default BookAppointmentPage;
