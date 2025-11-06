import { EmployeeCard } from "../EmployeeCard";

export default function EmployeeCardExample() {
  return (
    <div className="p-4 max-w-md">
      <EmployeeCard
        id="1"
        name="Ahmed Al Mazrouei"
        position="Senior Developer"
        department="Engineering"
        email="ahmed.almazrouei@company.ae"
        phone="+971 50 123 4567"
        status="active"
        onViewProfile={() => console.log("View profile")}
        onEdit={() => console.log("Edit employee")}
      />
    </div>
  );
}
