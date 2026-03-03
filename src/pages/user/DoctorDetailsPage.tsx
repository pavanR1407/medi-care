import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mockDoctors } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star, Clock, IndianRupee, MapPin, GraduationCap, Calendar, ArrowLeft } from "lucide-react";

const DoctorDetailsPage: React.FC = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const doctor = mockDoctors.find((d) => d.id === doctorId);

  if (!doctor) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">Doctor not found</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate("/user/dashboard")}>
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
      <Button variant="ghost" className="gap-2 text-muted-foreground" onClick={() => navigate(-1)}>
        <ArrowLeft className="w-4 h-4" /> Back
      </Button>

      {/* Doctor Profile Header */}
      <Card className="glass-card overflow-hidden">
        <div className="h-24 medical-gradient" />
        <CardContent className="relative pt-0 pb-6 px-6">
          <Avatar className="w-24 h-24 rounded-2xl border-4 border-card -mt-12 relative z-10">
            <AvatarFallback className="rounded-2xl medical-gradient text-primary-foreground font-bold text-2xl">
              {doctor.name.split(" ").slice(1).map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>

          <div className="mt-4">
            <h1 className="text-2xl font-bold text-foreground">{doctor.name}</h1>
            <p className="text-primary font-medium mt-1">{doctor.specialization}</p>

            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                {doctor.qualification}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {doctor.experience} years exp.
              </span>
              <span className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-medical-amber fill-medical-amber" />
                {doctor.rating} rating
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                {doctor.hospital_name}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
            <div className="flex items-center gap-1.5 text-lg font-bold text-foreground">
              <IndianRupee className="w-5 h-5" />
              {doctor.consultancy_fee}
              <span className="text-sm font-normal text-muted-foreground ml-1">per consultation</span>
            </div>
            <Button
              className="medical-gradient medical-shadow gap-2"
              onClick={() => navigate(`/user/book/${doctor.id}`)}
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <h2 className="font-semibold text-foreground mb-3">About</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{doctor.about}</p>
        </CardContent>
      </Card>

      {/* Available Days */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <h2 className="font-semibold text-foreground mb-3">Available Days</h2>
          <div className="flex flex-wrap gap-2">
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
              <Badge
                key={day}
                variant={doctor.available_days.includes(day) ? "default" : "outline"}
                className={doctor.available_days.includes(day) ? "medical-gradient border-0" : "text-muted-foreground"}
              >
                {day.slice(0, 3)}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Time Slots */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <h2 className="font-semibold text-foreground mb-4">Available Time Slots</h2>
          {(["Morning", "Afternoon", "Evening"] as const).map((period) => {
            const slots = doctor.available_slots.filter((s) => s.period === period);
            if (slots.length === 0) return null;
            return (
              <div key={period} className="mb-4 last:mb-0">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">{period}</p>
                <div className="flex flex-wrap gap-2">
                  {slots.map((slot) => (
                    <Badge key={slot.time} variant="outline" className="text-foreground">
                      {slot.time}
                    </Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
};

export default DoctorDetailsPage;
