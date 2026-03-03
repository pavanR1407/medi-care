import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Stethoscope, Plus, X, Clock, Save } from "lucide-react";

const allDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const specializations = ["Cardiologist", "Dermatologist", "Neurologist", "Orthopedic", "General Physician", "Pediatrician", "ENT Specialist", "Ophthalmologist"];

const DoctorProfile: React.FC = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [specialization, setSpecialization] = useState("Cardiologist");
  const [experience, setExperience] = useState("15");
  const [qualification, setQualification] = useState("MBBS, MD");
  const [hospitalName, setHospitalName] = useState("");
  const [consultancyFee, setConsultancyFee] = useState("500");
  const [about, setAbout] = useState("");
  const [selectedDays, setSelectedDays] = useState<string[]>(["Monday", "Tuesday", "Wednesday", "Friday"]);
  const [slots, setSlots] = useState<string[]>(["09:00 AM", "09:30 AM", "10:00 AM", "02:00 PM", "05:00 PM"]);
  const [newSlot, setNewSlot] = useState("");

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const addSlot = () => {
    if (newSlot && !slots.includes(newSlot)) {
      setSlots([...slots, newSlot]);
      setNewSlot("");
    }
  };

  const removeSlot = (slot: string) => {
    setSlots((prev) => prev.filter((s) => s !== slot));
  };

  const handleSave = () => {
    toast.success("Profile updated successfully! Changes will reflect immediately.");
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Doctor Profile</h1>
        <p className="text-muted-foreground text-sm mt-1">Update your professional details</p>
      </div>

      {/* Basic Info */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-primary" />
            Professional Information
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label>Specialization</Label>
              <Select value={specialization} onValueChange={setSpecialization}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {specializations.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Experience (years)</Label>
              <Input type="number" value={experience} onChange={(e) => setExperience(e.target.value)} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label>Qualification</Label>
              <Input value={qualification} onChange={(e) => setQualification(e.target.value)} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label>Hospital Name</Label>
              <Input value={hospitalName} onChange={(e) => setHospitalName(e.target.value)} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label>Consultancy Fee (₹)</Label>
              <Input type="number" value={consultancyFee} onChange={(e) => setConsultancyFee(e.target.value)} className="bg-background/50" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>About</Label>
              <Textarea value={about} onChange={(e) => setAbout(e.target.value)} className="bg-background/50 min-h-[100px]" placeholder="Tell patients about yourself..." />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Available Days */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <h2 className="font-semibold text-foreground mb-4">Available Days</h2>
          <div className="flex flex-wrap gap-2">
            {allDays.map((day) => (
              <button
                key={day}
                onClick={() => toggleDay(day)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all border ${
                  selectedDays.includes(day)
                    ? "medical-gradient text-primary-foreground border-transparent medical-shadow"
                    : "border-border text-muted-foreground hover:border-primary/30"
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Time Slots */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Time Slots
          </h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {slots.map((slot) => (
              <Badge key={slot} variant="outline" className="text-foreground gap-1 pl-3 pr-1 py-1.5">
                {slot}
                <button onClick={() => removeSlot(slot)} className="ml-1 hover:text-destructive transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="e.g. 11:00 AM"
              value={newSlot}
              onChange={(e) => setNewSlot(e.target.value)}
              className="bg-background/50 max-w-xs"
            />
            <Button variant="outline" size="sm" onClick={addSlot} className="gap-1">
              <Plus className="w-4 h-4" /> Add
            </Button>
          </div>
        </CardContent>
      </Card>

      <Button className="medical-gradient medical-shadow gap-2" onClick={handleSave}>
        <Save className="w-4 h-4" />
        Save Profile
      </Button>
    </div>
  );
};

export default DoctorProfile;
