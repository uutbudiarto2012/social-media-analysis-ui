'use client'

import { Separator } from '@/components/ui/separator'
import { TAnalyzeAccountResponse } from '@/features/inspect-account/inspect-account.dto'
import { formatCompactNumber } from '@/lib/format-compact-number'

export default function ResultLastPost({ result }: { result: TAnalyzeAccountResponse }) {
  return (
    <div className="mt-8 space-y-5">
      <div>
        <h2 className="text-2xl font-bold">
          Recent Posts Analysis
        </h2>

        <p className="text-muted-foreground">
          Latest posts analyzed by the Reputation Engine.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {result.result.map((post) => (
          <div
            key={post.id}
            className="p-6 border rounded-xl"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {new Date(post.created_at).toLocaleDateString()}
              </span>
            </div>
            <p className="mt-4 leading-7">
              {post.text}
            </p>
            <Separator className="my-5" />

            <div className="grid grid-cols-3 gap-4">

              <div>
                <div className="text-xs text-muted-foreground">
                  Likes
                </div>

                <div className="font-semibold">
                  {formatCompactNumber(post.public_metrics.like_count)}
                </div>
              </div>

              <div>
                <div className="text-xs text-muted-foreground">
                  Replies
                </div>

                <div className="font-semibold">
                  {formatCompactNumber(post.public_metrics.reply_count)}
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">
                  Impression
                </div>
                <div className="font-semibold">
                  {formatCompactNumber(post.public_metrics.impression_count)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}