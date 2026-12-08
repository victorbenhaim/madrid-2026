// Grand titre d'écran, façon iOS (34/41 gras), avec une ligne d'accompagnement facultative.
import type { ReactNode } from 'react';
import { Revele } from './Revele';

export function EnTete({ titre, sous, droite }: { titre: string; sous?: ReactNode; droite?: ReactNode }) {
  return (
    <Revele as="header" className="flex items-end justify-between gap-4 px-[var(--marge)] pt-2.5">
      <div className="min-w-0">
        <h1 className="text-grand-titre font-bold tracking-[-0.03em] [text-wrap:balance]">{titre}</h1>
        {sous ? <p className="mt-0.5 text-legende text-encre-2">{sous}</p> : null}
      </div>
      {droite}
    </Revele>
  );
}
