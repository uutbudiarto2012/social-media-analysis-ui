'use client'
import BtnConnectX from '@/components/btn-connect-x';
import { BtnDisConnectX } from '@/components/btn-disconnect-x';
import ConnectButton from '@/components/btn-wallet';
import { useScoringX } from '@/hooks/scoring.hook';
import { useXUser } from '@/hooks/use-x-user';
import { useAppKitAccount } from '@reown/appkit/react';
import dayjs from 'dayjs';
import { motion } from "framer-motion";
import { useState } from 'react';
import { CircularProgress } from './ciscural-progres';

type ScoreTier = {
  label: string
  color: string
  className: string
}

function getScoreTier(score: number): ScoreTier {
  if (score <= 13) {
    return {
      label: 'Unqualified',
      color: '#ee3a11',
      className:
        'border border-red-500/20 bg-red-500/5 text-red-400',
    }
  }

  if (score <= 80) {
    return {
      label: 'Bronze',
      color: '#dc7523',
      className:
        'border border-orange-500/20 bg-orange-500/5 text-orange-400',
    }
  }

  return {
    label: 'Gold',
    color: '#f69d09',
    className:
      'border border-yellow-500/20 bg-yellow-500/5 text-yellow-400',
  }
}

function ScoreBadge({ score, }: { score: number }) {
  const tier = getScoreTier(score)
  return (
    <div className={`max-w-min mt-6 rounded-2xl px-4 py-2 ${tier.className}`} >
      {tier.label}
    </div>
  )
}

export default function CheckMyAccount() {
  const [sample, setSample] = useState({ score: 87 })
  const { isConnected, address } = useAppKitAccount()
  const { user, connected, loading, disconnect } = useXUser()

  const { data, isError } = useScoringX(
    user?.id,
    address
  )

  // const isEligible = data?.normalized && data.normalized >= 50
  if (isError) { disconnect() }

  const sampleTier = getScoreTier(sample.score)
  const userTier = getScoreTier(data?.score ?? 0)
  function handleChangeSample(score: number) {
    setSample({ score })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      viewport={{ once: false, amount: 0.25 }}
    >
      <div className="max-w-3xl mx-auto py-6 px-2">
        <div className="text-center px-3">
          <h2 className="text-2xl lg:text-4xl font-semibold">
            Score your reputation
          </h2>
          <p>
            Connect your X account for a real
            score, or try a sample profile.
          </p>
        </div>

        <div className="border rounded-xl my-8 p-6 md:p-10">
          <div className="flex gap-2 pb-6">
            <ConnectButton
              variant="primary"
              className="flex-1 h-12"
            />

            {!connected ? (
              <BtnConnectX
                disabled={
                  !isConnected ||
                  connected ||
                  loading
                }
                variant="primary"
                className="flex-1 h-12"
                size="lg"
                label={
                  user
                    ? user.name
                    : 'Connect X'
                }
              />
            ) : (
              <BtnDisConnectX
                user={user}
                loading={loading}
                disconnect={disconnect}
                className="flex-1 h-12"
              />
            )}
          </div>

          <div className="border-t pt-6">{
            address && connected ? (
              <div className="flex flex-col items-center gap-4 md:flex-row">
                <CircularProgress
                  value={data?.normalized ?? 0}
                  color={userTier.color}
                  bgColor="#EAEAEA"
                />
                <div>
                  <div className="flex gap-2 text-base md:text-2xl">
                    <div className="w-32 shrink-0 md:w-56">
                      Score
                    </div>
                    <div className="w-2">:</div>
                    <div className="flex-1">
                      {data?.score}
                    </div>
                  </div>

                  <div className="flex gap-2 text-base md:text-xl">
                    <div className="w-32 shrink-0 md:w-56">
                      Calculate Time
                    </div>

                    <div className="w-2">:</div>

                    <div className="flex-1">
                      {dayjs(
                        data?.calculatedAt
                      ).format(
                        'DD MMM YYYY HH:mm:ss'
                      )}
                    </div>
                  </div>

                  {data && (
                    <ScoreBadge
                      score={data.score}
                    />
                  )}
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-6 flex flex-col md:flex-row items-center justify-center gap-4">
                  <div>Sample Result</div>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        handleChangeSample(13)
                      }
                      className="text-xs md:text-base rounded-full border px-4 py-1 transition hover:border-red-400"
                    >
                      Bot / Farm
                    </button>

                    <button
                      onClick={() =>
                        handleChangeSample(50)
                      }
                      className="text-xs md:text-base rounded-full border px-4 py-1 transition hover:border-orange-400"
                    >
                      Rising Creator
                    </button>

                    <button
                      onClick={() =>
                        handleChangeSample(87)
                      }
                      className="text-xs md:text-base rounded-full border px-4 py-1 transition hover:border-yellow-400"
                    >
                      Established KOL
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-4 md:flex-row">
                  <CircularProgress
                    value={sample.score}
                    color={sampleTier.color}
                    bgColor="#EAEAEA"
                  />

                  <div>
                    <div className="flex gap-2 text-base md:text-2xl">
                      <div className="w-32 shrink-0 md:w-56">
                        Score
                      </div>

                      <div className="w-2">:</div>

                      <div className="flex-1">
                        {sample.score}
                      </div>
                    </div>

                    <div className="flex gap-2 text-base md:text-xl">
                      <div className="w-32 shrink-0 md:w-56">
                        Calculate Time
                      </div>

                      <div className="w-2">:</div>

                      <div className="flex-1">
                        Sample Data
                      </div>
                    </div>

                    <ScoreBadge
                      score={sample.score}
                    />
                  </div>
                </div>
              </div>
            )
          }
          </div>
        </div>
      </div>
    </motion.div>
  )
}