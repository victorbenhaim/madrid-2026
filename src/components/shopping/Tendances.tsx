// « Tendances » : la mode homme de l'automne-hiver 2026-2027, d'après la presse de mode (sources citées),
// avec pour chaque tendance comment la porter à Madrid en décembre puis à Tel Aviv.
import { TENDANCES, COULEURS, COULEUR_ANNEE } from '../../data/shopping';
import { PiedSource } from '../PiedSource';

export function Tendances() {
  if (!TENDANCES.length) {
    return <p className="mx-[var(--marge)] text-legende text-encre-2">Les tendances de la saison arrivent avec la prochaine mise à jour.</p>;
  }
  return (
    <div>
      {COULEURS.length ? (
        <section className="mx-[var(--marge)]">
          <h2 className="mb-2.5 text-titre-3 font-bold tracking-[-0.02em]">Les couleurs de l’hiver</h2>
          <ul className="grid grid-cols-3 gap-2">
            {COULEURS.map((c) => (
              <li key={c.nom} className="flex flex-col items-center gap-1.5 rounded-carte bg-surface px-1.5 py-3 text-center shadow-carte">
                <span aria-hidden className="h-11 w-11 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)]" style={{ background: c.hex }} />
                <span className="text-note font-semibold leading-tight">{c.nom}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-mini text-encre-3">Teintes approchées pour l’écran.</p>
        </section>
      ) : null}
      {COULEUR_ANNEE ? (
        <p className="mx-[var(--marge)] mt-3 text-note text-encre-2">
          Couleur Pantone de l’année {COULEUR_ANNEE.annee} : <b className="font-semibold text-encre">{COULEUR_ANNEE.nom}</b>.{' '}
          {COULEUR_ANNEE.sources.map((s, i) => (
            <span key={s.url}>{i ? ', ' : ''}<a href={s.url} target="_blank" rel="noopener" className="underline decoration-[var(--filet-fort)] underline-offset-2">{s.nom}</a></span>
          ))}
        </p>
      ) : null}
      <h2 className="mx-[var(--marge)] mb-2.5 mt-7 text-titre-3 font-bold tracking-[-0.02em]">Les tendances</h2>
      <ul className="mx-[var(--marge)] space-y-3">
        {TENDANCES.map((t) => (
          <li key={t.id} className="rounded-carte bg-surface p-4 shadow-carte">
            <h3 className="text-titre-3 font-bold tracking-[-0.02em]">{t.titre}</h3>
            <p className="mt-1 text-legende leading-[1.45]">{t.quoi}</p>
            {t.commentLePorter ? (
              <p className="mt-2.5 rounded-[12px] bg-surface-2 px-3 py-2.5 text-legende leading-[1.45]">
                <b className="font-semibold">Pour toi : </b>{t.commentLePorter}
              </p>
            ) : null}
            {t.pieces.length ? (
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Pièces clés">
                {t.pieces.map((p) => <li key={p} className="rounded-full px-3 py-1 text-note font-medium shadow-[inset_0_0_0_1px_var(--filet-fort)]">{p}</li>)}
              </ul>
            ) : null}
            {t.ouChercher.length ? <p className="mt-2.5 text-note text-encre-2">À chercher chez {t.ouChercher.join(', ')}.</p> : null}
            <PiedSource statut={t.statut} sources={t.sources} />
          </li>
        ))}
      </ul>
    </div>
  );
}
