import { ReputationCard } from './reputation-card'
const reputation = {
  score: 87,
  level: "Established KOL",
  confidence: 96,

  description:
    "This account demonstrates authentic engagement, a strong reputation, and consistent influence within its niche.",

  badges: [
    {
      id: "1",
      label: "Established KOL",
    },
    {
      id: "2",
      label: "Organic Audience",
    },
    {
      id: "3",
      label: "High Engagement",
    },
  ],
}

export default function ScoringContent() {
  return (
    <ReputationCard
      className='max-w-xl mx-auto'
      title="Reputation Analysis"
      score={reputation.score}
      level={reputation.level}
      confidence={reputation.confidence}
      description={reputation.description}
      badges={reputation.badges}
      color="#F59E0B"
      // walletConnected
      // xConnected
    />
  )
}
