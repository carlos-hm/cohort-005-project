import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type NoteDraft = {
  length: number;
  max: number;
  tooLong: boolean;
  canSave: boolean;
};

export function describeNoteDraft(body: string, savedBody: string): NoteDraft {
  const tooLong = body.length > MAX_NOTE_LENGTH;
  const empty = body.trim().length === 0;
  const unchanged = body === savedBody;
  return {
    length: body.length,
    max: MAX_NOTE_LENGTH,
    tooLong,
    canSave: !tooLong && !empty && !unchanged,
  };
}
