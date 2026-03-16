export type Phase = 'home' | 'brainstorm' | 'animate' | 'reflect' | 'board';

export type ElementType = 'word' | 'object' | 'image';

export interface CreativeElement {
  id: string;
  type: ElementType;
  content: string;
  x: number;
  y: number;
  selected: boolean;
}

export interface PastIdea {
  id: string;
  elements: CreativeElement[];
  phrase: string;
  reflection: string;
  date: string;
}
