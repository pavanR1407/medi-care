import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Heart, Stethoscope, User, Phone, Lock, UserPlus } from "lucide-react";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [isDoctor, setIsDoctor] = useState(false);
  const [loading, setLoading] = useState(false);

  // Login state
  const [loginMobile, setLoginMobile] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register state
  const [regName, setRegName] = useState("");
  const [regMobile, setRegMobile] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");

  const role = isDoctor ? "doctor" : "user";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginMobile || !loginPassword) {
      toast.error("Please fill all fields");
      return;
    }
    setLoading(true);
    try {
      const success = await login(loginMobile, loginPassword, role);
      if (success) {
        toast.success("Login successful!");
        navigate(isDoctor ? "/doctor/dashboard" : "/user/dashboard");
      }
    } catch {
      toast.error("Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regMobile || !regPassword || !regConfirmPassword) {
      toast.error("Please fill all fields");
      return;
    }
    if (regPassword !== regConfirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const success = await register({ name: regName, mobile: regMobile, password: regPassword, role });
      if (success) {
        toast.success("Registration successful!");
        navigate(isDoctor ? "/doctor/dashboard" : "/user/dashboard");
      }
    } catch {
      toast.error("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 medical-gradient-soft">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10 animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl medical-gradient medical-shadow-lg mb-4">
            <Heart className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">MedBook</h1>
          <p className="text-muted-foreground text-sm mt-1">Your Health, Our Priority</p>
        </div>

        {/* Role Toggle */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${!isDoctor ? "text-primary" : "text-muted-foreground"}`}>
            <User className="w-4 h-4" />
            User
          </div>
          <Switch
            checked={isDoctor}
            onCheckedChange={setIsDoctor}
            className="data-[state=checked]:bg-primary"
          />
          <div className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${isDoctor ? "text-primary" : "text-muted-foreground"}`}>
            <Stethoscope className="w-4 h-4" />
            Doctor
          </div>
        </div>

        <Card className="glass-card border-0">
          <CardHeader className="pb-4">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-muted/50">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="register">Register</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="mt-6">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-mobile" className="text-sm font-medium">Mobile Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="login-mobile"
                        type="tel"
                        placeholder="Enter mobile number"
                        value={loginMobile}
                        onChange={(e) => setLoginMobile(e.target.value)}
                        className="pl-10 bg-background/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="text-sm font-medium">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="login-password"
                        type="password"
                        placeholder="Enter password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="pl-10 bg-background/50"
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full medical-gradient medical-shadow" disabled={loading}>
                    {loading ? "Logging in..." : `Login as ${isDoctor ? "Doctor" : "User"}`}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-3">
                    Demo: User (9876543210 / user123) · Doctor (9876543211 / doc123)
                  </p>
                </form>
              </TabsContent>

              <TabsContent value="register" className="mt-6">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="reg-name" className="text-sm font-medium">Full Name</Label>
                    <div className="relative">
                      <UserPlus className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="reg-name"
                        placeholder={isDoctor ? "Dr. Full Name" : "Full Name"}
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        className="pl-10 bg-background/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-mobile" className="text-sm font-medium">Mobile Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="reg-mobile"
                        type="tel"
                        placeholder="Enter mobile number"
                        value={regMobile}
                        onChange={(e) => setRegMobile(e.target.value)}
                        className="pl-10 bg-background/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-password" className="text-sm font-medium">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="reg-password"
                        type="password"
                        placeholder="Create password"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        className="pl-10 bg-background/50"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reg-confirm" className="text-sm font-medium">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="reg-confirm"
                        type="password"
                        placeholder="Confirm password"
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        className="pl-10 bg-background/50"
                      />
                    </div>
                  </div>
                  <Button type="submit" className="w-full medical-gradient medical-shadow" disabled={loading}>
                    {loading ? "Registering..." : `Register as ${isDoctor ? "Doctor" : "User"}`}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
