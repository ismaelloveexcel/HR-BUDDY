import { DocumentCard } from "../DocumentCard";

export default function DocumentCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <DocumentCard
        id="1"
        name="Employment Certificate"
        type="Official Letter"
        employee="Ahmed Al Mazrouei"
        date="Nov 5, 2025"
        language="both"
        onView={() => console.log("View document")}
        onDownload={() => console.log("Download document")}
      />
    </div>
  );
}
