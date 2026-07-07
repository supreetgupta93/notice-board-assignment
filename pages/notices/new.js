import Head from "next/head";
import { useRouter } from "next/router";
import NoticeForm from "../../components/NoticeForm";

export default function NewNotice() {
  const router = useRouter();

  async function handleSubmit(values) {
    const res = await fetch("/api/notices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (res.ok) {
      router.push("/");
      return {};
    }

    const data = await res.json().catch(() => ({}));
    return data.errors ? { errors: data.errors } : { error: data.error || "Failed to create notice" };
  }

  return (
    <>
      <Head>
        <title>New Notice - Notice Board</title>
      </Head>
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">New Notice</h1>
        <NoticeForm onSubmit={handleSubmit} submitLabel="Create Notice" />
      </main>
    </>
  );
}
