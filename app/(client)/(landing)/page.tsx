
import CheckMyAccount from "./check-accounts/check-my-account";
import HomeHero from "./home-hero";
import CardUseCase from "./use-cases/card-usecase";
export default function Home() {
  return (
    <>
      <HomeHero />
      <CheckMyAccount />
      <CardUseCase />
    </>
  )
}
