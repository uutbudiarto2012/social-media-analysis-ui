export type TXScoreResponse = {
  finalScore: number
  data: {
    ageScore: number
    followerRatioScore: number
    engagementScore: number
    activityLevelScore: number
    profileScore: number
  }
}

export type TXScore = {
  normalized: number
  score: number
  calculatedAt: string
}

export type XUser = {
  id: string
  username: string
  name: string
  created_at?: string
  public_metrics?: {
    followers_count: number
    following_count: number
    tweet_count: number
  }
}