import PageWrapper from "@/components/containers/page-wrapper";
import PageHeader from "../components/page-header";
import FormSearchCandidate from "./form-search-candidate";
export default async function CandidatePage() {
  return (
    <>
      <PageHeader
        icon="wpf:search"
        title="Search Candidate"
        subtitle="Find your candidate for your bussiness or product"
      />
      <PageWrapper>
        <FormSearchCandidate />
      </PageWrapper>
    </>
  )
}