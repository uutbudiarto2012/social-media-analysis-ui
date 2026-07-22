'use client'

import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { DialogSubscribe } from "../candidate/dialog-subscibe";

export default function RecommendationContent() {
  return (
    <div className="space-y-8">
      <div>
        <div className="mb-3">
          <div className="flex gap-2 items-center">
            <Icon className="text-xl" icon="ic:baseline-tiktok" />
            <div className="font-semibold">Tiktok</div>
          </div>
          <h3 className="text-sm">Fashion Influencer Candidate</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          <ResultItem
            accountUrl="https://x.com/blknoiz06"
            image="/images/result/1.png"
            name="Ansem"
            username="blknoiz06"
            score={90}
          />
          <ResultItem
            accountUrl="https://x.com/blknoiz06"
            image="/images/result/2.png"
            name="Jhon Doe"
            username="jhondoe"
            score={83}
          />
          <ResultItem
            accountUrl="https://x.com/blknoiz06"
            image="/images/result/3.png"
            name="Sujiwo"
            username="sujiwo"
            score={78}
          />
        </div>
      </div>
      <div>
        <div className="mb-3">
          <div className="flex gap-2 items-center">
            <Icon className="text-xl" icon="ri:twitter-x-line" />
            <div className="font-semibold">X</div>
          </div>
          <h3 className="text-sm">Crypto & Web3 Influencer Candidate</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          <ResultItem
            accountUrl="https://x.com/blknoiz06"
            image="/images/result/1.png"
            name="Ansem"
            username="blknoiz06"
            score={90}
          />
          <ResultItem
            accountUrl="https://x.com/blknoiz06"
            image="/images/result/2.png"
            name="Jhon Doe"
            username="jhondoe"
            score={83}
          />
          <ResultItem
            accountUrl="https://x.com/blknoiz06"
            image="/images/result/3.png"
            name="Sujiwo"
            username="sujiwo"
            score={78}
          />

          <ResultItem
            accountUrl="https://x.com/blknoiz06"
            image="/images/result/4.png"
            name="Jhon Doe"
            username="jhondoe"
            score={83}
          />
          <ResultItem
            accountUrl="https://x.com/blknoiz06"
            image="/images/result/5.png"
            name="Sujiwo"
            username="sujiwo"
            score={78}
          />
          <ResultItem
            accountUrl="https://x.com/blknoiz06"
            image="/images/result/6.png"
            name="Ansem"
            username="blknoiz06"
            score={90}
          />
        </div>
      </div>

      <div>
        <div className="mb-3">
          <div className="flex gap-2 items-center">
            <Icon className="text-xl" icon="mdi:instagram" />
            <div className="font-semibold">Instagram</div>
          </div>
          <h3 className="text-sm">Food & Beverage Influencer Candidate</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          <ResultItem
            accountUrl="https://x.com/blknoiz06"
            image="/images/result/4.png"
            name="Jhon Doe"
            username="jhondoe"
            score={83}
          />
          <ResultItem
            accountUrl="https://x.com/blknoiz06"
            image="/images/result/5.png"
            name="Sujiwo"
            username="sujiwo"
            score={78}
          />
          <ResultItem
            accountUrl="https://x.com/blknoiz06"
            image="/images/result/6.png"
            name="Ansem"
            username="blknoiz06"
            score={90}
          />
        </div>
      </div>

      <div className="flex justify-center mt-3">
        <DialogSubscribe />
      </div>
    </div>
  )
}


const ResultItem = (props: {
  name: string;
  username: string;
  isVerified?: boolean
  image: string;
  accountUrl: string;
  score: number;
}) => {
  return (
    <div className="flex items-center p-2 border border-sky-200 bg-sky-200/10 gap-2 rounded-xl relative overflow-hidden hover:border-sky-300">
      <div className="w-20 h-20 bg-slate-100 rounded-lg overflow-hidden shrink-0">
        <Image
          alt="name"
          src={props.image}
          width={100}
          height={100}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex-1 flex items-center">
        <div className="flex-1">
          <div>
            <div className="flex items-center gap-0.5">
              <Icon className="text-xl text-sky-500" icon="bitcoin-icons:verify-filled" />
              <h2 className="text-lg font-bold">
                {props.name}
              </h2>
            </div>
            <div className="text-sm italic">
              @{props.username}
            </div>
          </div>
          <Button
            className={'mt-2'}
            size={'xs'}
            render={
              <Link href={props.accountUrl || '/'} target="_blank" rel="noopener noreferrer">View Account</Link>
            }
          />
        </div>
        <div className="flex gap-2 items-center absolute top-1 right-1">
          <div className="text-sm bg-sky-400/20 text-sky-500 rounded-lg flex items-center justify-center px-2 py-1 font-bold">
            Score: {props.score}
          </div>
        </div>
      </div>
    </div>
  )
}
