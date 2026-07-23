import PageWrapper from "@/components/containers/page-wrapper";
import PageHeader from "../components/page-header";
import FormInspectAccount from "./form-inspect-account";

export default function InspectAccountPage() {
  return (
    <>
      <PageHeader
        icon="material-symbols:frame-inspect"
        title="Check account"
        subtitle="Incpect social media account to show score and specialist"
      />
      <PageWrapper>
        <FormInspectAccount />
      </PageWrapper>
    </>
  )
}
