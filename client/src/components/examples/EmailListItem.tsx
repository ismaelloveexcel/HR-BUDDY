import { EmailListItem } from "../EmailListItem";

export default function EmailListItemExample() {
  return (
    <div className="max-w-2xl border rounded-lg overflow-hidden">
      <EmailListItem
        id="1"
        from="hr@mohre.gov.ae"
        subject="Labor Card Renewal Reminder"
        preview="This is a reminder that the labor card for employee Ahmed Al Mazrouei will expire on..."
        date="2 hours ago"
        unread={true}
        hasAttachment={true}
        onClick={() => console.log("Email clicked")}
      />
      <EmailListItem
        id="2"
        from="finance@company.ae"
        subject="Salary Review for Q4"
        preview="Please find attached the salary review spreadsheet for the fourth quarter..."
        date="Yesterday"
        unread={false}
        hasAttachment={true}
        onClick={() => console.log("Email clicked")}
      />
    </div>
  );
}
