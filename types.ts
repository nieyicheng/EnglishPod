export interface DialogueLine {
  speaker: string;
  text: string;
  patternIds?: string[];
}

export interface VocabularyItem {
  term: string;
  type: string;
  def: string;
  dialogueForms?: string[];
}

export interface Episode {
  id: string;
  title: string;
  category: string;
  description: string;
  dialogue: DialogueLine[];
  vocabulary: VocabularyItem[];
  supplementaryVocabulary?: VocabularyItem[];
  commonPatterns: PatternItem[];
}

export interface PatternItem {
  id: string;
  text: string;
  meaningZh: string;
  usageZh: string;
  examples: string[];
  lineRefs: number[];
  tags: string[];
}

export interface SemanticChunk {
  text: string;
  meaning: string;
}

export interface RoleplayResponse {
  feedback: string | null;
  response: string;
  chunks: SemanticChunk[] | null;
}

export interface SelectionData {
  text: string;
  rect: {
    top: number;
    left: number;
  };
}
