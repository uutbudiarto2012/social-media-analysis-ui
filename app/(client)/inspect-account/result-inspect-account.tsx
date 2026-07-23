'use client'

import { Icon } from "@/components/icon"
import { Button } from "@/components/ui/button"
import { TAnalyzeAccountResponse } from "@/features/inspect-account/inspect-account.dto"
import Image from "next/image"
import Link from "next/link"
import ResultLastPost from "./result-last-post"
import { formatCompactNumber } from "@/lib/format-compact-number"

export default function ResultInspectAccount({ result }: { result: TAnalyzeAccountResponse }) {
  const image = result.account.profile_image_url || '/images/result/2.png'
  return (
    <div>
      <div className="grid grid-cols-4 my-6 gap-3">
        <div className="bg-background border p-3 rounded-xl">
          <div className="w-full aspect-square">
            <Image
              alt="name"
              src={image}
              width={600}
              height={600}
              className="h-full w-full object-cover rounded-md"
            />
          </div>
          <div className="space-y-2 mt-3">
            <div>
              <div className="flex gap-1 items-start">
                {
                  result.account.verified && (
                    <Icon className="text-2xl text-sky-500" icon="bitcoin-icons:verify-filled" />
                  )
                }
                <div>
                  <h2 className="text-lg">{result.account.name || 'Jhone Doe'}</h2>
                  <div className="text-xs"> {result.account.username || ''}</div>
                </div>
              </div>
            </div>
            <div className="mt-3 border-t pt-3">
              <div className="flex justify-between text-sm">
                <div>Follower</div>
                <div>
                  {formatCompactNumber(result.account.public_metrics.followers_count)}
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <div>Following</div>
                <div>
                  {formatCompactNumber(result.account.public_metrics.following_count)}
                </div>
              </div>
            </div>
            <div>
              <Button
                size={'sm'}
                className={'w-full'}
                render={
                  <Link href={`https://x.com/${result.account.username}`} target="_blank" rel="noopener noreferrer">View Account</Link>
                }
              />
            </div>
          </div>
        </div>
        <div className="lg:col-span-3">
          <div>
            <div className="mb-2">
              <h2 className="text-2xl font-bold">Account Summary</h2>
            </div>
            <div className="space-y-3">
              <div>
                {result.score.details.data.map((item, index) => (
                  <ScoreListItem
                    key={index}
                    label={item.category}
                    value={item.score} />
                ))}
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">Score</h2>
                <ScoreListItem label="Reputation" value={result.score.totalScore} />
                {/* <ScoreListItem label="DeFi" value="95%" /> */}
                {/* <ScoreListItem label="Launchpad" value="98%" /> */}
              </div>
            </div>
            <div className="mt-4">
              <h2 className="text-xl font-semibold">Reputation Analysis</h2>
              <p className="text-sm">
                This account consistently contributes to conversations about Web3, blockchain, and cryptocurrency, with a particular emphasis on Bitcoin and Ethereum. Their audience is highly aligned with digital asset and blockchain topics, making them a strong candidate for promoting token launches, increasing project awareness, and supporting strategic Web3 marketing campaigns.
              </p>
            </div>
          </div>
        </div>
      </div>
      <ResultLastPost result={result} />
    </div>
  )
}

const ScoreListItem = (props: {
  label: string;
  value: string | number;
}) => {
  return (
    <div className="flex items-center gap-2 py-1">
      <div className="w-32 lg:w-56 text-sm">{props.label}</div>
      <div>:</div>
      <h2 className="font-bold"> {props.value} </h2>
    </div>
  )
}
