import { createSignal, onMount, For } from "solid-js";
import { getDocuments } from "../lib/api";
import type { Document } from "../types";

export function Documents() {
  const [documents, setDocuments] = createSignal<Document[]>([]);
  const [isLoading, setIsLoading] = createSignal(true);
  const [uploadingFile, setUploadingFile] = createSignal<string | null>(null);

  onMount(async () => {
    try {
      const docs = await getDocuments();
      setDocuments(docs);
    } catch (error) {
      console.error("Failed to load documents:", error);
    } finally {
      setIsLoading(false);
    }
  });

  const handleFileUpload = async (type: string, file: File) => {
    setUploadingFile(type);
    
    try {
      // TODO: Implement actual file upload to YetiForce
      // const formData = new FormData();
      // formData.append('file', file);
      // formData.append('type', type);
      // await uploadDocument(formData);
      
      // Mock upload
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const newDoc: Document = {
        id: String(Date.now()),
        name: file.name,
        type: type as Document["type"],
        url: `/mock/${file.name}`,
        uploadDate: new Date().toISOString().split('T')[0]
      };
      
      setDocuments(prev => [...prev, newDoc]);
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setUploadingFile(null);
    }
  };

  const documentTypes = [
    { key: "passport", label: "Passport", description: "Main passport document" },
    { key: "visa", label: "Visa", description: "Current visa document" },
    { key: "marriage_certificate", label: "Marriage Certificate", description: "Official marriage document" },
    { key: "birth_certificate", label: "Birth Certificate", description: "Birth certificates for children" },
  ];

  const getDocumentsByType = (type: string) => {
    return documents().filter(doc => doc.type === type);
  };

  return (
    <div>
      {isLoading() ? (
        <div class="card">
          <p>Loading documents...</p>
        </div>
      ) : (
        <For each={documentTypes}>
          {(docType) => (
            <div class="card">
              <div style="display: flex; justify-content: between; align-items: center; margin-bottom: 16px;">
                <div>
                  <h3 style="color: #007bff; margin-bottom: 4px;">{docType.label}</h3>
                  <p style="color: #666; font-size: 14px;">{docType.description}</p>
                </div>
              </div>

              <div style="display: grid; gap: 12px;">
                <For each={getDocumentsByType(docType.key)}>
                  {(doc) => (
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; border: 1px solid #ddd; border-radius: 4px; background-color: #f8f9fa;">
                      <div>
                        <strong>{doc.name}</strong>
                        <p style="font-size: 14px; color: #666; margin-top: 4px;">
                          Uploaded: {doc.uploadDate}
                        </p>
                      </div>
                      <div style="display: flex; gap: 8px;">
                        <button class="btn" style="padding: 6px 12px; background: #17a2b8;">
                          View
                        </button>
                        <button class="btn" style="padding: 6px 12px; background: #28a745;">
                          Download
                        </button>
                      </div>
                    </div>
                  )}
                </For>

                {getDocumentsByType(docType.key).length === 0 && (
                  <div style="border: 2px dashed #ddd; border-radius: 4px; padding: 32px; text-align: center;">
                    <p style="color: #666; margin-bottom: 16px;">
                      No {docType.label.toLowerCase()} uploaded yet
                    </p>
                    
                    <label 
                      class="btn" 
                      style={`cursor: pointer; ${uploadingFile() === docType.key ? 'background: #6c757d;' : ''}`}
                    >
                      {uploadingFile() === docType.key ? 'Uploading...' : `Upload ${docType.label}`}
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png,.pdf"
                        style="display: none;"
                        disabled={uploadingFile() === docType.key}
                        onChange={(e) => {
                          const file = e.currentTarget.files?.[0];
                          if (file) {
                            handleFileUpload(docType.key, file);
                          }
                        }}
                      />
                    </label>
                  </div>
                )}
              </div>
            </div>
          )}
        </For>
      )}

      <div class="card" style="background-color: #fff3cd; border-left: 4px solid #ffc107;">
        <h4 style="color: #856404; margin-bottom: 8px;">Important Notes</h4>
        <ul style="color: #856404; padding-left: 20px; margin: 0;">
          <li>Accepted formats: JPG, PNG, PDF</li>
          <li>Maximum file size: 10MB per document</li>
          <li>Once uploaded, documents cannot be deleted - only replaced</li>
          <li>All documents are securely stored and encrypted</li>
        </ul>
      </div>
    </div>
  );
}