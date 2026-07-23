import z from "zod";
import { formInspectAccountSchema } from "./inspect-account.schema";

export type FormInspectAccountDto = z.infer<typeof formInspectAccountSchema>

export type ScoreCategory =
  | "ACCOUNT_AGE"
  | "VERIFIED"
  | "FOLLOWER_RATIO"
  | "PINNED"
  | "ENGAGEMENT"
  | "ACTIVITY"
  | "MEDIA"
  | "RESPONSIVENESS"
  | "SELF_REPLY"
  | "PROFILE";

export type ScoreDetail = {
  category: ScoreCategory;
  score: number;
  value: string;
  maxScore: number;
};

export type Score = {
  maxScore: number;
  totalScore: number;
  details: {
    data: ScoreDetail[];
  };
};

export type TweetMetrics = {
  bookmark_count: number;
  impression_count: number;
  like_count: number;
  quote_count: number;
  reply_count: number;
  retweet_count: number;
};

export type TweetAttachment = {
  media_keys: string[];
};

export type Tweet = {
  id: string;
  author_id: string;
  created_at: string;
  text: string;

  edit_history_tweet_ids: string[];

  in_reply_to_user_id?: string;

  attachments?: TweetAttachment;

  public_metrics: TweetMetrics;
};


export type VerifiedType =
  | "blue"
  | "business"
  | "government"
  | "none";

export type AccountPublicMetrics = {
  followers_count: number;
  following_count: number;
  like_count: number;
  listed_count: number;
  media_count: number;
  tweet_count: number;
};

export type SocialAccount = {
  id: string;

  username: string;

  name: string;

  description: string;

  location: string;

  url: string;

  profile_image_url: string;

  created_at: string;

  most_recent_tweet_id: string;

  verified: boolean;

  is_identity_verified: boolean;

  verified_type: VerifiedType;

  public_metrics: AccountPublicMetrics;
};

export type TAnalyzeAccountResponse = {
  score: Score;
  result: Tweet[];
  account: SocialAccount
};