export interface HeaderInfo {
  university: string;
  location: string;
  dateStr: string;
}

export interface DayProgram {
  dayNum: number;
  date: string;
  title: string;
  intro: string;
  schedule: string[];
  clothes: {
    men: string[];
    women: string[];
  };
  additionalInstructions?: {
    men?: string[];
    women?: string[];
  };
  attention: string;
  notes?: string[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
  category: string;
}
