import React from "react";
import { useNavigate } from "react-router-dom";
import { Doctor } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, IndianRupee, Stethoscope } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  const navigate = useNavigate();

  return (
    <Card className="glass-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16 rounded-xl border-2 border-primary/10">
            <AvatarFallback className="rounded-xl medical-gradient text-primary-foreground font-bold text-lg">
              {doctor.name.split(" ").slice(1).map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate">{doctor.name}</h3>
            <div className="flex items-center gap-1.5 mt-1">
              <Stethoscope className="w-3.5 h-3.5 text-primary" />
              <span className="text-sm text-primary font-medium">{doctor.specialization}</span>
            </div>
            <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {doctor.experience} yrs
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-medical-amber fill-medical-amber" />
                {doctor.rating}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-1 text-foreground font-semibold">
            <IndianRupee className="w-4 h-4" />
            <span>{doctor.consultancy_fee}</span>
          </div>
          <Button
            size="sm"
            className="medical-gradient medical-shadow text-xs"
            onClick={() => navigate(`/user/doctor/${doctor.id}`)}
          >
            View Profile
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default DoctorCard;
