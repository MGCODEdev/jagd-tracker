import { createRouter } from 'next-connect';
import multer from 'multer';
import path from 'path';
import { PrismaClient } from '@prisma/client';
import { getSession } from 'next-auth/react';

const prisma = new PrismaClient();
const upload = multer({
  storage: multer.diskStorage({
    destination: './public/uploads',
    filename: (_req, file, cb) => cb(null, `${Date.now()}${path.extname(file.originalname)}`)
  })
});

const handler = createRouter<any, any>();
handler.use(upload.single('photo'));

handler.post(async (req, res) => {
  const session = await getSession({ req });
  if (!session) return res.status(401).json({ error: 'Unauthorized' });

  const { date, count, shooter, weight, area } = req.body;
  const photoPath = req.file ? `/uploads/${req.file.filename}` : null;

  const kill = await prisma.kill.create({
    data: {
      date: new Date(date),
      count: Number(count),
      shooter,
      weight: parseFloat(weight),
      area,
      photo: photoPath || "",
      createdById: Number((session.user as any).id),
    }
  });
  res.status(200).json(kill);
});

handler.get(async (req, res) => {
  const session = await getSession({ req });
  if (!session) return res.status(401).json({ error: 'Unauthorized' });

  const kills = await prisma.kill.findMany({
    where: { createdById: Number((session.user as any).id) },
    orderBy: { date: 'desc' }
  });
  res.status(200).json(kills);
});

export const config = { api: { bodyParser: false } };
export default handler.handler();
