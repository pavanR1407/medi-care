import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { UserCircle, Phone, FileText, Upload, Trash2 } from "lucide-react";

const documentTypes = [
  { key: "bill", label: "Bills", icon: "💳" },
  { key: "report", label: "Lab Reports", icon: "🔬" },
  { key: "prescription", label: "Prescriptions", icon: "💊" },
  { key: "test", label: "Test Reports", icon: "📋" },
];

const UserProfile: React.FC = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [age, setAge] = useState(user?.age?.toString() || "");
  const [gender, setGender] = useState(user?.gender || "");
  const [address, setAddress] = useState(user?.address || "");
  const [bloodGroup, setBloodGroup] = useState(user?.blood_group || "");
  const [emergencyContact, setEmergencyContact] = useState(user?.emergency_contact || "");

  const handleSave = () => {
    toast.success("Profile updated successfully");
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your personal details</p>
      </div>

      {/* Info Card */}
      <Card className="glass-card">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
            <div className="w-12 h-12 rounded-xl medical-gradient flex items-center justify-center">
              <UserCircle className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <p className="font-semibold text-foreground">{user?.name}</p>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" />
                {user?.mobile}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input value={name} onChange={(e) => setName(e.target.value)} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label>Mobile Number</Label>
              <Input value={user?.mobile} readOnly className="bg-muted/50 cursor-not-allowed" />
            </div>
            <div className="space-y-2">
              <Label>Age</Label>
              <Input type="number" value={age} onChange={(e) => setAge(e.target.value)} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label>Gender</Label>
              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label>Address</Label>
              <Input value={address} onChange={(e) => setAddress(e.target.value)} className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label>Blood Group</Label>
              <Select value={bloodGroup} onValueChange={setBloodGroup}>
                <SelectTrigger className="bg-background/50">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                    <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Emergency Contact</Label>
              <Input value={emergencyContact} onChange={(e) => setEmergencyContact(e.target.value)} className="bg-background/50" />
            </div>
          </div>

          <Button className="mt-6 medical-gradient medical-shadow" onClick={handleSave}>
            Save Changes
          </Button>
        </CardContent>
      </Card>

      {/* Documents */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          Documents
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {documentTypes.map((doc) => (
            <Card key={doc.key} className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{doc.icon}</span>
                    <h3 className="font-medium text-foreground text-sm">{doc.label}</h3>
                  </div>
                </div>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/30 transition-colors cursor-pointer">
                  <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Click to upload</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
