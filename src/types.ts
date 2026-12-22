/** Shared content and learner types. Course content and learner state never mix. */
export type SectionId = 'foundation' | 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';
export type Modality = 'reading' | 'listening' | 'speaking' | 'writing' | 'vocab' | 'grammar';
export type ErrorTag =
  | 'gender' | 'number' | 'verb-person' | 'tense' | 'preposition' | 'pronoun' | 'word-order'
  | 'spelling' | 'accent' | 'listening' | 'vocabulary' | 'register' | 'missing-word' | 'ser-estar' | 'meaning';

export interface Line { who?: string; es: string; en?: string }
export interface Stim {
  text?: string; lang?: 'es' | 'en'; audio?: string; image?: string;
  passage?: string; dialogue?: Line[]; /** dialogue or passage is heard, not shown, until answered */ hidden?: boolean;
}
interface Base {
  id: string; unitId: string;
  /** original ID in the exercise catalog (1–122); 0 for teaching cards */ type: number;
  concept: string; mod: Modality; diff: 1 | 2 | 3 | 4 | 5;
  prompt: string; stim?: Stim; why?: string; hint?: string; tag?: ErrorTag; word?: string;
}
export interface Option { t?: string; audio?: string; img?: string; ok?: boolean; why?: string }
export interface Choice extends Base { kind: 'choice'; options: Option[]; fixed?: boolean; lang?: 'es' | 'en' }
export interface Multi extends Base { kind: 'multi'; options: Option[] }
export interface Tiles extends Base { kind: 'tiles'; answers: string[]; tiles: string[]; lang: 'es' | 'en' }
export interface Typed extends Base { kind: 'typed'; answers: string[]; lang: 'es' | 'en'; strict?: boolean }
export interface Gap { answers: string[]; options?: string[] }
export interface Gaps extends Base { kind: 'gaps'; parts: (string | Gap)[]; mode: 'type' | 'pick' | 'bank' | 'audio'; bank?: string[]; strict?: boolean }
export interface Side { t?: string; audio?: string; img?: string }
export interface Match extends Base { kind: 'match'; pairs: { a: Side; b: Side }[]; seconds?: number; continuous?: boolean }
export interface Speak extends Base { kind: 'speak'; accept: string[]; sample: string; open?: boolean; cues?: string[] }
export interface Flash extends Base { kind: 'flash'; front: Side; back: string; note?: string }
export interface Write extends Base { kind: 'write'; minWords: number; rubric: string[]; sample: string; use?: string[] }
export interface Tap extends Base { kind: 'tap'; sentence: string; target: string }
export interface DialogOption { es: string; en?: string; next: string; ok?: boolean; fb?: string }
export interface DialogState {
  npc: Line; options?: DialogOption[];
  /** free typed or spoken turn: every group needs at least one match */
  ask?: { goal: string; need: string[][]; sample: string; next: string }; end?: string;
}
export interface Dialog extends Base { kind: 'dialog'; scene: string; voice?: boolean; start: string; states: Record<string, DialogState> }
export interface Teach extends Base { kind: 'teach'; title: string; body: string[]; examples: Line[]; table?: string[][]; /** a video step inside a lesson */ video?: MediaRef }
export type Exercise = Choice | Multi | Tiles | Typed | Gaps | Match | Speak | Flash | Write | Tap | Dialog | Teach;
export type Kind = Exercise['kind'];

export type NodeType = 'lesson' | 'guide' | 'think' | 'story' | 'listen' | 'talk' | 'review' | 'checkpoint' | 'sounds';
export interface PathNode {
  id: string; unitId: string; type: NodeType; title: string; goal: string; minutes: number;
  exercises: string[]; /** kinds of hand-made items in it */ kinds: Exercise['kind'][]; story?: Line[];
}
export interface Word {
  id: string; es: string; en: string; pos: string; gender?: 'm' | 'f'; /** plural-only nouns such as las gafas */ plural?: 'm' | 'f'; img?: string;
  example: Line; note?: string; def?: string; also?: string[]; unitId: string; concept: string;
}
export interface GuideSection { h: string; p?: string[]; examples?: Line[]; table?: string[][]; warn?: string }
export interface SourceRef { src: string; loc: string; url?: string; topic: string }
export interface MediaRef {
  id: string; /** key of the lesson it is part of */ at: string; /** our short title for this step */ topic: string; title: string; channel: string; seconds: number; level: SectionId; lang: 'es' | 'en';
  why: string; before: string; after: string[];
}
export interface Unit {
  id: string; section: SectionId; title: string; titleEs: string; scenario: string; goals: string[];
  concepts: string[]; guide: GuideSection[]; refs: SourceRef[]; media: MediaRef[]; nodes: PathNode[]; words: Word[];
}
export interface Concept {
  id: string; name: string; def: string; prereqs: string[]; unit: string; confusions?: string[]; cando?: string;
}
export interface Pack { units: Unit[]; exercises: Exercise[] }

export type Verdict = 'correct' | 'minor' | 'partial' | 'wrong' | 'self-good' | 'self-again' | 'skipped';
export interface Result { verdict: Verdict; note?: string; tag?: ErrorTag; expected?: string }
