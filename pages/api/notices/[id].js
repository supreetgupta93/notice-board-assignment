import { prisma } from "../../../lib/prisma";
import { validateNotice } from "../../../lib/validateNotice";

export const config = {
  api: {
    bodyParser: { sizeLimit: "4mb" },
  },
};

export default async function handler(req, res) {
  const id = Number(req.query.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Invalid notice id" });
  }

  if (req.method === "GET") {
    const notice = await prisma.notice.findUnique({ where: { id } });
    if (!notice) return res.status(404).json({ error: "Notice not found" });
    return res.status(200).json(notice);
  }

  if (req.method === "PUT" || req.method === "PATCH") {
    const { valid, errors, data } = validateNotice(req.body);
    if (!valid) {
      return res.status(400).json({ errors });
    }

    try {
      const notice = await prisma.notice.update({ where: { id }, data });
      return res.status(200).json(notice);
    } catch (err) {
      if (err.code === "P2025") {
        return res.status(404).json({ error: "Notice not found" });
      }
      throw err;
    }
  }

  if (req.method === "DELETE") {
    try {
      await prisma.notice.delete({ where: { id } });
      return res.status(204).end();
    } catch (err) {
      if (err.code === "P2025") {
        return res.status(404).json({ error: "Notice not found" });
      }
      throw err;
    }
  }

  res.setHeader("Allow", ["GET", "PUT", "PATCH", "DELETE"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed` });
}
