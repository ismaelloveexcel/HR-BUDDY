import { useState } from "react";
import { EmployeeCard } from "@/components/EmployeeCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Search } from "lucide-react";

export default function Employees() {
  // TODO: remove mock functionality - replace with real data
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");

  const employees = [
    {
      id: "1",
      name: "Ahmed Al Mazrouei",
      position: "Senior Developer",
      department: "Engineering",
      email: "ahmed.almazrouei@company.ae",
      phone: "+971 50 123 4567",
      status: "active" as const,
    },
    {
      id: "2",
      name: "Fatima Hassan",
      position: "HR Manager",
      department: "Human Resources",
      email: "fatima.hassan@company.ae",
      phone: "+971 50 234 5678",
      status: "active" as const,
    },
    {
      id: "3",
      name: "Mohammed Ali",
      position: "Product Manager",
      department: "Product",
      email: "mohammed.ali@company.ae",
      phone: "+971 50 345 6789",
      status: "on-leave" as const,
    },
    {
      id: "4",
      name: "Sara Ahmed",
      position: "Junior Designer",
      department: "Design",
      email: "sara.ahmed@company.ae",
      phone: "+971 50 456 7890",
      status: "probation" as const,
    },
    {
      id: "5",
      name: "Khalid Ibrahim",
      position: "Backend Developer",
      department: "Engineering",
      email: "khalid.ibrahim@company.ae",
      phone: "+971 50 567 8901",
      status: "active" as const,
    },
    {
      id: "6",
      name: "Layla Mohammed",
      position: "Marketing Specialist",
      department: "Marketing",
      email: "layla.mohammed@company.ae",
      phone: "+971 50 678 9012",
      status: "active" as const,
    },
  ];

  const handleViewProfile = (id: string) => {
    console.log("View profile:", id);
  };

  const handleEdit = (id: string) => {
    console.log("Edit employee:", id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold">Employees</h1>
          <p className="text-muted-foreground mt-1">
            Manage your team of 60 employees
          </p>
        </div>
        <Button data-testid="button-add-employee">
          <Plus className="w-4 h-4 mr-2" />
          Add Employee
        </Button>
      </div>

      <div className="flex gap-4 flex-wrap">
        <div className="relative flex-1 min-w-[250px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search employees..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
            data-testid="input-search-employees"
          />
        </div>
        <Select value={filterDepartment} onValueChange={setFilterDepartment}>
          <SelectTrigger className="w-[180px]" data-testid="select-department">
            <SelectValue placeholder="Department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            <SelectItem value="engineering">Engineering</SelectItem>
            <SelectItem value="hr">Human Resources</SelectItem>
            <SelectItem value="product">Product</SelectItem>
            <SelectItem value="design">Design</SelectItem>
            <SelectItem value="marketing">Marketing</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[180px]" data-testid="select-status">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="on-leave">On Leave</SelectItem>
            <SelectItem value="probation">Probation</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            {...employee}
            onViewProfile={() => handleViewProfile(employee.id)}
            onEdit={() => handleEdit(employee.id)}
          />
        ))}
      </div>
    </div>
  );
}
