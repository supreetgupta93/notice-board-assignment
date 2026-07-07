import { prisma } from "../../../lib/prisma";
import { validateNotice } from "../../../lib/validateNotice";

export const config = {
  api: {
    bodyParser: { sizeLimit: "4mb" },
  },
};

export default async function handler(req, res) {
  if (req.method === "GET") {
    // "Urgent" > "Normal" alphabetically, so ordering priority desc puts Urgent notices
    // first without needing a computed sort key.
    const notices = await prisma.notice.findMany({
      orderBy: [{ priority: "desc" }, { publishDate: "desc" }],
    });
    return res.status(200).json(notices);
  }

  if (req.method === "POST") {
    const { valid, errors, data } = validateNotice(req.body);
    if (!valid) {
      return res.status(400).json({ errors });
    }

    const notice = await prisma.notice.create({ data });
    return res.status(201).json(notice);
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed` });
}
