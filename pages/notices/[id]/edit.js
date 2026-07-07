import Head from "next/head";
import { useRouter } from "next/router";
import { prisma } from "../../../lib/prisma";
import NoticeForm from "../../../components/NoticeForm";

export async function getServerSideProps({ params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) return { notFound: true };

  const notice = await prisma.notice.findUnique({ where: { id } });
  if (!notice) return { notFound: true };

  return { props: { notice: JSON.parse(JSON.stringify(notice)) } };
}

export default function EditNotice({ notice }) {
  const router = useRouter();

  async function handleSubmit(values) {
    const res = await fetch(`/api/notices/${notice.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (res.ok) {
      router.push("/");
      return {};
    }

    const data = await res.json().catch(() => ({}));
    return data.errors ? { errors: data.errors } : { error: data.error || "Failed to update notice" };
  }

  return (
    <>
      <Head>
        <title>Edit Notice - Notice Board</title>
      </Head>
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Edit Notice</h1>
        <NoticeForm initialNotice={notice} onSubmit={handleSubmit} submitLabel="Save Changes" />
      </main>
    </>
  );
}
