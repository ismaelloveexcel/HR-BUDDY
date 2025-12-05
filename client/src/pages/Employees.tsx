import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { queryClient, apiRequest } from "@/lib/queryClient";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search, Loader2, Users } from "lucide-react";
import type { Employee, InsertEmployee } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

const employeeFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  position: z.string().min(2, "Position is required"),
  department: z.string().min(1, "Department is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(8, "Phone number is required"),
  status: z.string().default("active"),
  nationality: z.string().optional(),
  dateOfBirth: z.string().optional(),
  joinDate: z.string().optional(),
  passportNumber: z.string().optional(),
  passportExpiry: z.string().optional(),
  emiratesIdNumber: z.string().optional(),
  emiratesIdExpiry: z.string().optional(),
  visaNumber: z.string().optional(),
  visaExpiry: z.string().optional(),
  laborCardNumber: z.string().optional(),
  laborCardExpiry: z.string().optional(),
});

type EmployeeFormValues = z.infer<typeof employeeFormSchema>;

export default function Employees() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showDialog, setShowDialog] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [viewingEmployee, setViewingEmployee] = useState<Employee | null>(null);

  const { data: employees = [], isLoading } = useQuery<Employee[]>({
    queryKey: ["/api/employees"],
  });

  const form = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeFormSchema),
    defaultValues: {
      name: "",
      position: "",
      department: "",
      email: "",
      phone: "",
      status: "active",
      nationality: "",
      dateOfBirth: "",
      joinDate: "",
      passportNumber: "",
      passportExpiry: "",
      emiratesIdNumber: "",
      emiratesIdExpiry: "",
      visaNumber: "",
      visaExpiry: "",
      laborCardNumber: "",
      laborCardExpiry: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertEmployee) => {
      return await apiRequest("POST", "/api/employees", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/employees"] });
      setShowDialog(false);
      form.reset();
      toast({
        title: "Employee added",
        description: "The employee has been successfully added",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add employee",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<InsertEmployee> }) => {
      return await apiRequest("PATCH", `/api/employees/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/employees"] });
      setShowDialog(false);
      setEditingEmployee(null);
      form.reset();
      toast({
        title: "Employee updated",
        description: "The employee has been successfully updated",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update employee",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/employees/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/employees"] });
      toast({
        title: "Employee deleted",
        description: "The employee has been successfully removed",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete employee",
        variant: "destructive",
      });
    },
  });

  const handleOpenAdd = () => {
    setEditingEmployee(null);
    form.reset({
      name: "",
      position: "",
      department: "",
      email: "",
      phone: "",
      status: "active",
      nationality: "",
      dateOfBirth: "",
      joinDate: "",
      passportNumber: "",
      passportExpiry: "",
      emiratesIdNumber: "",
      emiratesIdExpiry: "",
      visaNumber: "",
      visaExpiry: "",
      laborCardNumber: "",
      laborCardExpiry: "",
    });
    setShowDialog(true);
  };

  const handleOpenEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    form.reset({
      name: employee.name,
      position: employee.position,
      department: employee.department,
      email: employee.email,
      phone: employee.phone,
      status: employee.status,
      nationality: employee.nationality || "",
      dateOfBirth: employee.dateOfBirth ? format(new Date(employee.dateOfBirth), "yyyy-MM-dd") : "",
      joinDate: employee.joinDate ? format(new Date(employee.joinDate), "yyyy-MM-dd") : "",
      passportNumber: employee.passportNumber || "",
      passportExpiry: employee.passportExpiry ? format(new Date(employee.passportExpiry), "yyyy-MM-dd") : "",
      emiratesIdNumber: employee.emiratesIdNumber || "",
      emiratesIdExpiry: employee.emiratesIdExpiry ? format(new Date(employee.emiratesIdExpiry), "yyyy-MM-dd") : "",
      visaNumber: employee.visaNumber || "",
      visaExpiry: employee.visaExpiry ? format(new Date(employee.visaExpiry), "yyyy-MM-dd") : "",
      laborCardNumber: employee.laborCardNumber || "",
      laborCardExpiry: employee.laborCardExpiry ? format(new Date(employee.laborCardExpiry), "yyyy-MM-dd") : "",
    });
    setShowDialog(true);
  };

  const handleViewProfile = (employee: Employee) => {
    setViewingEmployee(employee);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this employee?")) {
      deleteMutation.mutate(id);
    }
  };

  const onSubmit = (values: EmployeeFormValues) => {
    const data: InsertEmployee = {
      name: values.name,
      position: values.position,
      department: values.department,
      email: values.email,
      phone: values.phone,
      status: values.status,
      nationality: values.nationality || null,
      dateOfBirth: values.dateOfBirth ? new Date(values.dateOfBirth) : null,
      joinDate: values.joinDate ? new Date(values.joinDate) : new Date(),
      passportNumber: values.passportNumber || null,
      passportExpiry: values.passportExpiry ? new Date(values.passportExpiry) : null,
      emiratesIdNumber: values.emiratesIdNumber || null,
      emiratesIdExpiry: values.emiratesIdExpiry ? new Date(values.emiratesIdExpiry) : null,
      visaNumber: values.visaNumber || null,
      visaExpiry: values.visaExpiry ? new Date(values.visaExpiry) : null,
      laborCardNumber: values.laborCardNumber || null,
      laborCardExpiry: values.laborCardExpiry ? new Date(values.laborCardExpiry) : null,
    };

    if (editingEmployee) {
      updateMutation.mutate({ id: editingEmployee.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      !searchQuery ||
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDepartment =
      filterDepartment === "all" ||
      emp.department.toLowerCase() === filterDepartment.toLowerCase();
    
    const matchesStatus =
      filterStatus === "all" ||
      emp.status === filterStatus;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const departments = Array.from(new Set(employees.map((e) => e.department)));

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-3xl font-semibold">Employees</h1>
          <p className="text-muted-foreground mt-1">
            Manage your team of {employees.length} employees
          </p>
        </div>
        <Button onClick={handleOpenAdd} data-testid="button-add-employee">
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
            {departments.map((dept) => (
              <SelectItem key={dept} value={dept.toLowerCase()}>
                {dept}
              </SelectItem>
            ))}
            <SelectItem value="engineering">Engineering</SelectItem>
            <SelectItem value="hr">Human Resources</SelectItem>
            <SelectItem value="product">Product</SelectItem>
            <SelectItem value="design">Design</SelectItem>
            <SelectItem value="marketing">Marketing</SelectItem>
            <SelectItem value="finance">Finance</SelectItem>
            <SelectItem value="operations">Operations</SelectItem>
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

      {filteredEmployees.length === 0 ? (
        <div className="text-center py-16">
          <Users className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-lg font-medium mb-2">No employees found</h3>
          <p className="text-muted-foreground mb-4">
            {employees.length === 0 
              ? "Get started by adding your first employee"
              : "Try adjusting your search or filter criteria"}
          </p>
          <Button onClick={handleOpenAdd} data-testid="button-add-first-employee">
            <Plus className="w-4 h-4 mr-2" />
            Add Employee
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              id={employee.id}
              name={employee.name}
              position={employee.position}
              department={employee.department}
              email={employee.email}
              phone={employee.phone}
              avatar={employee.avatar || undefined}
              status={employee.status as "active" | "on-leave" | "probation"}
              onViewProfile={() => handleViewProfile(employee)}
              onEdit={() => handleOpenEdit(employee)}
            />
          ))}
        </div>
      )}

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingEmployee ? "Edit Employee" : "Add New Employee"}
            </DialogTitle>
            <DialogDescription>
              {editingEmployee 
                ? "Update the employee's information below"
                : "Fill in the details to add a new employee to your team"}
            </DialogDescription>
          </DialogHeader>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <Tabs defaultValue="basic" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="basic" data-testid="tab-basic">Basic Info</TabsTrigger>
                  <TabsTrigger value="personal" data-testid="tab-personal">Personal</TabsTrigger>
                  <TabsTrigger value="documents" data-testid="tab-documents">Documents</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basic" className="space-y-4 mt-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Ahmed Al Mazrouei" {...field} data-testid="input-employee-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="position"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Position</FormLabel>
                          <FormControl>
                            <Input placeholder="Software Engineer" {...field} data-testid="input-employee-position" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="department"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Department</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-employee-department">
                                <SelectValue placeholder="Select department" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Engineering">Engineering</SelectItem>
                              <SelectItem value="Human Resources">Human Resources</SelectItem>
                              <SelectItem value="Product">Product</SelectItem>
                              <SelectItem value="Design">Design</SelectItem>
                              <SelectItem value="Marketing">Marketing</SelectItem>
                              <SelectItem value="Finance">Finance</SelectItem>
                              <SelectItem value="Operations">Operations</SelectItem>
                              <SelectItem value="Sales">Sales</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="ahmed@company.ae" {...field} data-testid="input-employee-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="+971 50 123 4567" {...field} data-testid="input-employee-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Status</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-employee-status">
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="on-leave">On Leave</SelectItem>
                            <SelectItem value="probation">Probation</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </TabsContent>
                
                <TabsContent value="personal" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="nationality"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nationality</FormLabel>
                          <FormControl>
                            <Input placeholder="UAE" {...field} data-testid="input-employee-nationality" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="dateOfBirth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Date of Birth</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} data-testid="input-employee-dob" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <FormField
                    control={form.control}
                    name="joinDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Join Date</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} data-testid="input-employee-join-date" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </TabsContent>
                
                <TabsContent value="documents" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="passportNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Passport Number</FormLabel>
                          <FormControl>
                            <Input placeholder="ABC123456" {...field} data-testid="input-passport-number" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="passportExpiry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Passport Expiry</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} data-testid="input-passport-expiry" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="emiratesIdNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Emirates ID Number</FormLabel>
                          <FormControl>
                            <Input placeholder="784-XXXX-XXXXXXX-X" {...field} data-testid="input-emirates-id" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="emiratesIdExpiry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Emirates ID Expiry</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} data-testid="input-emirates-id-expiry" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="visaNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Visa Number</FormLabel>
                          <FormControl>
                            <Input placeholder="Visa number" {...field} data-testid="input-visa-number" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="visaExpiry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Visa Expiry</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} data-testid="input-visa-expiry" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="laborCardNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Labor Card Number</FormLabel>
                          <FormControl>
                            <Input placeholder="Labor card number" {...field} data-testid="input-labor-card" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="laborCardExpiry"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Labor Card Expiry</FormLabel>
                          <FormControl>
                            <Input type="date" {...field} data-testid="input-labor-card-expiry" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </TabsContent>
              </Tabs>
              
              <DialogFooter className="pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowDialog(false)}
                  data-testid="button-cancel-employee"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  data-testid="button-save-employee"
                >
                  {(createMutation.isPending || updateMutation.isPending) ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : editingEmployee ? (
                    "Update Employee"
                  ) : (
                    "Add Employee"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewingEmployee} onOpenChange={() => setViewingEmployee(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Employee Profile</DialogTitle>
          </DialogHeader>
          {viewingEmployee && (
            <div className="space-y-4">
              <div className="text-center pb-4 border-b">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-xl font-semibold text-primary">
                    {viewingEmployee.name.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-semibold text-lg">{viewingEmployee.name}</h3>
                <p className="text-muted-foreground">{viewingEmployee.position}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Department</p>
                  <p className="font-medium">{viewingEmployee.department}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Status</p>
                  <p className="font-medium capitalize">{viewingEmployee.status}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Email</p>
                  <p className="font-medium">{viewingEmployee.email}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Phone</p>
                  <p className="font-medium">{viewingEmployee.phone}</p>
                </div>
                {viewingEmployee.nationality && (
                  <div>
                    <p className="text-muted-foreground">Nationality</p>
                    <p className="font-medium">{viewingEmployee.nationality}</p>
                  </div>
                )}
                {viewingEmployee.joinDate && (
                  <div>
                    <p className="text-muted-foreground">Join Date</p>
                    <p className="font-medium">{format(new Date(viewingEmployee.joinDate), "MMM dd, yyyy")}</p>
                  </div>
                )}
              </div>
              
              {(viewingEmployee.passportExpiry || viewingEmployee.emiratesIdExpiry || viewingEmployee.visaExpiry) && (
                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-3">Document Expiry Dates</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {viewingEmployee.passportExpiry && (
                      <div>
                        <p className="text-muted-foreground">Passport</p>
                        <p className="font-medium">{format(new Date(viewingEmployee.passportExpiry), "MMM dd, yyyy")}</p>
                      </div>
                    )}
                    {viewingEmployee.emiratesIdExpiry && (
                      <div>
                        <p className="text-muted-foreground">Emirates ID</p>
                        <p className="font-medium">{format(new Date(viewingEmployee.emiratesIdExpiry), "MMM dd, yyyy")}</p>
                      </div>
                    )}
                    {viewingEmployee.visaExpiry && (
                      <div>
                        <p className="text-muted-foreground">Visa</p>
                        <p className="font-medium">{format(new Date(viewingEmployee.visaExpiry), "MMM dd, yyyy")}</p>
                      </div>
                    )}
                    {viewingEmployee.laborCardExpiry && (
                      <div>
                        <p className="text-muted-foreground">Labor Card</p>
                        <p className="font-medium">{format(new Date(viewingEmployee.laborCardExpiry), "MMM dd, yyyy")}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setViewingEmployee(null)} data-testid="button-close-profile">
              Close
            </Button>
            <Button 
              onClick={() => {
                if (viewingEmployee) {
                  setViewingEmployee(null);
                  handleOpenEdit(viewingEmployee);
                }
              }}
              data-testid="button-edit-from-profile"
            >
              Edit Employee
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
