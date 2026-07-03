import { NextApiRequest, NextApiResponse } from 'next';
import { controls, companies } from '@/lib/data';

export async function GET(req: NextApiRequest, res: NextApiResponse) {
  const companyId = req.query.company;
  if (!companyId) {
    return res.status(400).json({ error: 'Company not found' });
  }
  const auditReport = {
    company: companyId,
    controls: controls.map((control) => {
      return {
        control: control.id,
        status: 'complete',
      };
    }),
  };
  return res.status(200).json(auditReport);
}

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  const reportData = req.body;
  const companyId = reportData.company;
  const report = {
    company: companyId,
    controls: reportData.controls,
  };
  return res.status(201).json(report);
}