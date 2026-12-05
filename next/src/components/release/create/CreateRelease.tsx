import { useTranslation } from 'react-i18next'

import { useContext } from 'react'

import { SerieDetailDTO } from '@/api/models/questionnaireDetailsDTO'
import Banner, { BannerStyle } from '@/components/ui/Banner.tsx'
import FormComponent from '@/components/ui/form/FormComponent'
import { QuestionnairePermissionContext } from '@/context/QuestionnairePermissionContext.ts'
import { TargetModes } from '@/models/questionnaires'

import CreateReleaseForm from './CreateReleaseForm'

type Props = {
  questionnaireId: string
  targetModes: TargetModes[]
  serie?: SerieDetailDTO
  isPublishDisabled: boolean
}

const hasPublishableMode = (modes: TargetModes[]): boolean =>
  modes.some((mode) => mode !== TargetModes.PAPI)

export default function CreateRelease({
  questionnaireId,
  targetModes,
  serie,
  isPublishDisabled,
}: Readonly<Props>) {
  const { t } = useTranslation()
  const { permissions } = useContext(QuestionnairePermissionContext)
  const isReadonly = !permissions.WRITE
  return (
    <div>
      {isReadonly ? null : (
        <div className="grid gap-3">
          {isPublishDisabled ? (
            <Banner
              message={t('release.create.alreadyPublished')}
              type={BannerStyle.Error}
            />
          ) : (
            <Banner
              message={t('release.form.introduction')}
              type={BannerStyle.Info}
            />
          )}
          {hasPublishableMode(targetModes) ? (
            <FormComponent>
              <CreateReleaseForm
                questionnaireId={questionnaireId}
                seriesId={serie ? serie.label : ''}
                seriesLabel={serie ? serie.altLabel : ''}
                targetModes={targetModes}
                isPublishDisabled={isPublishDisabled}
              />
            </FormComponent>
          ) : (
            <Banner
              message={t('release.form.collectMode.noMatch')}
              type={BannerStyle.Warning}
            />
          )}
        </div>
      )}
    </div>
  )
}
