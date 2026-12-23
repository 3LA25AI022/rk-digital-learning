import { useState } from 'react';
import { Download, Printer } from 'lucide-react';
import { ALL_NOTES } from '../data/catalog';
import { SUBJECTS } from '../data/curriculumMeta';
import { UIStrings, pickList, pickText } from '../i18n/translations';
import { ClassLevel, Language, StudyNote } from '../types/learning';

interface NotesViewProps {
  lang: Language;
  selectedClass: ClassLevel;
  strings: UIStrings;
  onNoteDownloaded: (noteId: string) => void;
}

export function NotesView({ lang, selectedClass, strings, onNoteDownloaded }: NotesViewProps) {
  const [showAll, setShowAll] = useState(true);
  const [previewNote, setPreviewNote] = useState<StudyNote | null>(null);

  const notes = showAll ? ALL_NOTES : ALL_NOTES.filter((n) => n.classLevel === selectedClass);

  const handleDownloadHtml = (note: StudyNote) => {
    const title = pickText(note.title, lang);
    const summary = pickText(note.summary, lang);
    const bullets = pickList(note.bullets, lang).map((b) => `<li>${b}</li>`).join('');
    const questions = pickList(note.practiceQuestions, lang).map((q) => `<li>${q}</li>`).join('');
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><style>body{font-family:sans-serif;max-width:720px;margin:2rem auto;padding:0 1rem;color:#0f172a;line-height:1.6}h1{color:#0f766e}ul,ol{margin-top:.5rem}</style></head><body><p><strong>${strings.brandName} · ${strings.classLabel} ${note.classLevel}</strong></p><h1>${title}</h1><p>${summary}</p><h2>${strings.keyPoints}</h2><ul>${bullets}</ul><h2>${strings.practiceHeading}</h2><ol>${questions}</ol></body></html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${note.id}-${lang}.html`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    onNoteDownloaded(note.id);
  };

  const handleDownload = (note: StudyNote) => {
    const title = pickText(note.title, lang);
    const summary = pickText(note.summary, lang);
    const bullets = pickList(note.bullets, lang).map((b) => `• ${b}`).join('\n');
    const questions = pickList(note.practiceQuestions, lang).map((q, i) => `${i + 1}. ${q}`).join('\n');
    const content = [
      `RK DIGITAL LEARNING — ${strings.classLabel.toUpperCase()} ${note.classLevel}`,
      title,
      '='.repeat(50),
      '',
      summary,
      '',
      strings.keyPoints.toUpperCase(),
      bullets,
      '',
      strings.practiceHeading.toUpperCase(),
      questions,
      '',
      `— ${strings.brandName}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${note.id}-${lang}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    onNoteDownloaded(note.id);
  };

  if (previewNote) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 no-print">
          <button
            type="button"
            onClick={() => setPreviewNote(null)}
            className="text-sm font-semibold text-[#0F766E] hover:underline min-h-[40px] cursor-pointer"
          >
            ← {strings.backToList}
          </button>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleDownload(previewNote)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[42px] cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {strings.downloadNote}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[42px] cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              {strings.printNote}
            </button>
          </div>
        </div>

        <article className="print-area rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-medium text-slate-500">
              {strings.brandName} · {strings.classLabel} {previewNote.classLevel}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">
              {pickText(previewNote.title, lang)}
            </h1>
            <p className="mt-2 text-base text-slate-600">{pickText(previewNote.summary, lang)}</p>
          </div>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">{strings.keyPoints}</h2>
            <ul className="space-y-2 text-base text-slate-700 list-disc list-inside leading-relaxed">
              {pickList(previewNote.bullets, lang).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </section>

          <section className="border-t border-slate-100 pt-5">
            <h2 className="text-lg font-semibold text-slate-900 mb-3">{strings.practiceHeading}</h2>
            <ol className="space-y-2 text-base text-slate-700 list-decimal list-inside leading-relaxed">
              {pickList(previewNote.practiceQuestions, lang).map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ol>
          </section>
        </article>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            {strings.notesHeading}
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600">{strings.notesSubtitle}</p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold min-h-[42px] cursor-pointer ${
              showAll ? 'bg-[#0F766E] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {strings.classLabel} 1–7
          </button>
          <button
            type="button"
            onClick={() => setShowAll(false)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold min-h-[42px] cursor-pointer ${
              !showAll ? 'bg-[#D97706] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {strings.classLabel} {selectedClass}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => {
          const subj = SUBJECTS.find((s) => s.id === note.subject);
          return (
            <div
              key={note.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <p className="text-xs font-medium text-slate-500 tabular-nums">
                  {strings.classLabel} {note.classLevel} · {subj ? pickText(subj.name, lang) : note.subject} · {note.pages} {strings.pagesLabel}
                </p>
                <h2 className="mt-2 text-lg font-semibold text-slate-900">
                  {pickText(note.title, lang)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pickText(note.summary, lang)}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleDownload(note)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D5E58] min-h-[44px] whitespace-nowrap cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {strings.downloadNote}
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadHtml(note)}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 min-h-[44px] whitespace-nowrap cursor-pointer"
                >
                  {strings.downloadHtmlNote}
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewNote(note)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 min-h-[44px] cursor-pointer"
                  aria-label={strings.printNote}
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
