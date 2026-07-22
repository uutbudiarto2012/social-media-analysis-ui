import React from 'react'
import PageHeader from '../components/page-header'
import PageWrapper from '@/components/containers/page-wrapper'
import ScoringContent from './scoring-content'

export default function ScoringPage() {
  return (
    <>
      <PageHeader
        icon="line-md:account"
        title="Check account"
        subtitle="Incpect social media account to show score and specialist"
      />
      <PageWrapper>
        <ScoringContent />
      </PageWrapper>
    </>
  )
}
