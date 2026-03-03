import React, { useState, useMemo } from "react";
import { mockDoctors } from "@/data/mockData";
import DoctorCard from "@/components/DoctorCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";

const specializations = ["All", "Cardiologist", "Dermatologist", "Neurologist", "Orthopedic", "General Physician"];

const UserDashboard: React.FC = () => {
  const [searchSpec, setSearchSpec] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("rating");

  const filteredDoctors = useMemo(() => {
    let docs = [...mockDoctors];

    if (searchSpec !== "All") {
      docs = docs.filter((d) => d.specialization === searchSpec);
    }

    if (searchText) {
      const lower = searchText.toLowerCase();
      docs = docs.filter(
        (d) =>
          d.name.toLowerCase().includes(lower) ||
          d.specialization.toLowerCase().includes(lower) ||
          d.hospital_name.toLowerCase().includes(lower)
      );
    }

    if (sortBy === "rating") docs.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "experience") docs.sort((a, b) => b.experience - a.experience);
    else if (sortBy === "fee-low") docs.sort((a, b) => a.consultancy_fee - b.consultancy_fee);
    else if (sortBy === "fee-high") docs.sort((a, b) => b.consultancy_fee - a.consultancy_fee);

    return docs;
  }, [searchSpec, searchText, sortBy]);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Find Doctors</h1>
        <p className="text-muted-foreground text-sm mt-1">Book appointments with top specialists</p>
      </div>

      {/* Filters */}
      <div className="glass-card p-4">
        <div className="flex items-center gap-2 mb-3 text-sm font-medium text-foreground">
          <Filter className="w-4 h-4 text-primary" />
          Filters
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search doctors..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="pl-10 bg-background/50"
            />
          </div>
          <Select value={searchSpec} onValueChange={setSearchSpec}>
            <SelectTrigger className="bg-background/50">
              <SelectValue placeholder="Specialization" />
            </SelectTrigger>
            <SelectContent>
              {specializations.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="bg-background/50">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rating">Top Rated</SelectItem>
              <SelectItem value="experience">Most Experienced</SelectItem>
              <SelectItem value="fee-low">Fee: Low to High</SelectItem>
              <SelectItem value="fee-high">Fee: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Specialization chips */}
      <div className="flex flex-wrap gap-2">
        {specializations.map((spec) => (
          <button
            key={spec}
            onClick={() => setSearchSpec(spec)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              searchSpec === spec
                ? "medical-gradient text-primary-foreground medical-shadow"
                : "bg-card text-muted-foreground hover:bg-secondary border border-border"
            }`}
          >
            {spec}
          </button>
        ))}
      </div>

      {/* Doctor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDoctors.map((doctor) => (
          <DoctorCard key={doctor.id} doctor={doctor} />
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p className="text-lg font-medium">No doctors found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
