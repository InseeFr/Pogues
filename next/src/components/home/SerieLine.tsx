import { Link } from '@tanstack/react-router'

import ChevronRightIcon from '@/components/ui/icons/ChevronRightIcon'
import { SerieItem } from '@/models/series'

interface SerieLineProps {
  serie: SerieItem
}

/**
 * Display informations about a single serie in a line of a table.
 *
 * @see {@link SerieOverview}
 */
export default function SerieLine({ serie }: Readonly<SerieLineProps>) {
  return (
    <Link
      className="flex w-full items-center justify-between gap-3 p-3 bg-default odd:bg-main cursor-pointer hover:bg-accent"
      to={'/questionnaires/serie'}
      search={{ serieId: serie.id }}
    >
      <span className="min-w-0">{serie.label}</span>
      <ChevronRightIcon className="shrink-0" />
    </Link>
  )
}
