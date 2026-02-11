
export enum ChessPieceType {
  KING = 'KING',
  QUEEN = 'QUEEN',
  ROOK = 'ROOK',
  KNIGHT = 'KNIGHT',
  PAWN = 'PAWN',
  NONE = 'NONE'
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface Poem {
  text: string;
  author: string;
}
