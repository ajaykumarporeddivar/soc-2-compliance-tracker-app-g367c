import { NextApiRequest, NextApiResponse } from 'next';
import { categories, controls } from '@/lib/data';

export async function GET(req: NextApiRequest, res: NextApiResponse) {
  const onboardedCompany = req.query.company;
  if (!onboardedCompany) {
    return res.status(400).json({ error: 'Company not found' });
  }
  const tailoredChecklist = controls.filter((control) => {
    return control.category === 'CC6' || control.category === 'CC7';
  });
  return res.status(200).json(tailoredChecklist);
}

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  const companyData = req.body;
  const companyId = companyData.id;
  const companyName = companyData.name;
  const targetAuditDate = companyData.targetAuditDate;
  const newCompany = { id: companyId, name: companyName, targetAuditDate };
  return res.status(201).json(newCompany);
}