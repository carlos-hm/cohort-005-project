/**
 * What the note editor shows for the text in the box: the character count
 * against the limit, whether it is over, and whether Save does anything.
 * Save is off for an empty note (the action would reject it) and for one that
 * matches what is already saved.
 */
export { describeNoteDraft, type NoteDraft } from "./lib/note-draft";
