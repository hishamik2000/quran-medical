
export interface GroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  };
}

export interface Flashcard {
  term: string;
  definition: string;
}

export interface ResearchResult {
  text: string;
  sources: GroundingChunk[];
  flashcards?: Flashcard[];
  tafsir?: string;
}

export interface Category {
  id: string;
  title: string;
  icon: string;
  description: string;
}
