export enum JobStatus {
  OUVERTE = 'OUVERTE',
  FERMEE = 'FERMEE'
}

export interface JobOffer {
  id?: number;
  titre: string;
  description: string;
  lieu: string;
  salaire: number;
  dateCreation?: string;
  statut: JobStatus;
}
