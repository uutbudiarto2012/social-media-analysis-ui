import PageWrapper from "@/components/containers/page-wrapper";
import PageHeader from "../components/page-header";
import RecommendationContent from "./recommendation-content";

export default function RecomendationPage() {
  return (
    <>
      <PageHeader
        icon="ix:analyze"
        title="Recommendation"
        subtitle="Reputable accounts recommend partnering with to grow your business."
      />
      <PageWrapper>
        <RecommendationContent />
      </PageWrapper>
    </>
  )
}

