import { NextApiRequest, NextApiResponse } from 'next';
import { controls, teamMembers, evidenceTemplates } from '@/lib/data';

export async function GET(req: NextApiRequest, res: NextApiResponse) {
  const controlId = req.query.control;
  if (!controlId) {
    return res.status(400).json({ error: 'Control not found' });
  }
  const controlEvidence = {
    control: controlId,
    assignedTo: teamMembers[0].id,
    dueDate: '2024-01-15',
    evidence: evidenceTemplates[0].id,
  };
  return res.status(200).json(controlEvidence);
}

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  const controlData = req.body;
  const controlId = controlData.control;
  const assignedTo = controlData.assignedTo;
  const dueDate = controlData.dueDate;
  const evidence = controlData.evidence;
  const updatedControlEvidence = {
    control: controlId,
    assignedTo,
    dueDate,
    evidence,
  };
  return res.status(201).json(updatedControlEvidence);
}