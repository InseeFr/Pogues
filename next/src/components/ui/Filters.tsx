import { useTranslation } from 'react-i18next'

import { Dispatch, SetStateAction, useMemo, useState } from 'react'

import { Filter as FilterModel } from '@/models/filters'

import Filter from './Filter'

type ActiveFilter<T> = FilterModel<T> & {
  value?: string | string[]
}

interface Props<T> {
  data: T[]
  filters: FilterModel<T>[]
  resultCount?: number
  setFilteredData: Dispatch<SetStateAction<T[]>>
}

/**
 * Display various filters as inputs and trigger the associated filtering
 * functions.
 */
export default function Filters<T>({
  data,
  filters,
  setFilteredData,
}: Readonly<Props<T>>) {
  const { t } = useTranslation()

  const [activeFilters, setActiveFilters] = useState<
    Map<string, ActiveFilter<T>>
  >(new Map())

  /** Set the new filter as active, with the provided value. */
  function onActiveFilter(
    filter: FilterModel<T>,
    value: string | boolean | string[],
  ) {
    const newMap = new Map(activeFilters)

    if ((typeof value === 'string' || Array.isArray(value)) && value) {
      newMap.set(filter.label, { ...filter, value })
    } else if (typeof value === 'boolean' && value) {
      /** Bolean filter */
      newMap.set(filter.label, filter)
    } else {
      newMap.delete(filter.label)
    }

    setActiveFilters(newMap)
  }

  const filteredData = useMemo(() => {
    let newData = [...data]
    activeFilters.forEach(({ onFilter, value }: ActiveFilter<T>) => {
      // @ts-expect-error value type is based on the filter type
      newData = newData.filter((v) => onFilter(v, value))
    })
    return newData
  }, [activeFilters, data])

  // Sync derived list to the parent without an effect (avoids
  // react-hooks/set-state-in-effect after the React Compiler lint rules).
  const [prevFilteredData, setPrevFilteredData] = useState(filteredData)
  if (filteredData !== prevFilteredData) {
    setPrevFilteredData(filteredData)
    setFilteredData(filteredData)
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-row gap-x-3 items-end">
        {filters.map((filter) => (
          <Filter
            key={filter.label}
            filter={filter}
            onActiveFilter={onActiveFilter}
          />
        ))}
      </div>
      <p
        role="status"
        aria-live="polite"
        className="font-medium text-base/10 text-right"
      >
        {t('filter.result', { count: filteredData.length })}
      </p>
    </div>
  )
}
