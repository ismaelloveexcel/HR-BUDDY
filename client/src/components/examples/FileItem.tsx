import { FileItem } from "../FileItem";

export default function FileItemExample() {
  return (
    <div className="p-4 max-w-sm space-y-4">
      <FileItem
        id="1"
        name="Employee_Passports"
        type="folder"
        modifiedDate="Nov 1, 2025"
        onView={() => console.log("View folder")}
      />
      <FileItem
        id="2"
        name="Ahmed_Passport.pdf"
        type="file"
        size="2.4 MB"
        modifiedDate="Oct 28, 2025"
        onView={() => console.log("View file")}
        onDownload={() => console.log("Download file")}
      />
      <FileItem
        id="3"
        name="Fatima_VisaCopy.pdf"
        type="file"
        size="1.8 MB"
        modifiedDate="Sep 15, 2025"
        missing={true}
        onView={() => console.log("View file")}
        onDownload={() => console.log("Download file")}
      />
    </div>
  );
}
