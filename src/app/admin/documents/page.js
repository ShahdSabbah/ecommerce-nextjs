import { apiFetch } from "@/lib/api";
import DocumentsManagerClient from "@/components/admin/DocumentsManagerClient";

export const metadata = {
  title: "المستندات والملفات",
};

export default async function AdminDocumentsPage() {
  const res = await apiFetch("/admin/documents", { withAuth: true, cache: "no-store" });
  const docs = Array.isArray(res.data?.data) ? res.data.data : [];

  return <DocumentsManagerClient initialDocuments={docs} />;
}
