"use client"
import { motion } from "framer-motion";
const data = [
  {
    icon: '🎯',
    title: 'Brand campaign vetting',
    description: 'Hire by objective score, not follower counts.',
    level: 'Marketing'
  },
  {
    icon: '💸',
    title: 'Creator rate cards',
    description: 'A benchmarked, fair price for sponsored posts.',
    level: 'Monetization'
  },
  {
    icon: '🤝',
    title: 'Ambassador programs',
    description: 'Gate ambassador tiers & commissions by score.',
    level: 'Growth'
  },
  {
    icon: '🧾',
    title: 'Recruiting & credentials',
    description: 'A trust signal for marketing & community hiring.',
    level: 'Hiring'
  },
  {
    icon: '🏦',
    title: 'Creator financing',
    description: 'Advances underwritten against reputation.',
    level: 'Finance'
  },
  {
    icon: '🎟️',
    title: 'Events & access',
    description: 'Invites, perks & speaker slots by tier.',
    level: 'Access'
  },
]

export default function CardUseCase() {
  return (
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 55 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: false, amount: 0.25 }}
        className="py-8 lg:py-16 px-2">
        <div className="max-w-5xl mx-auto">
          <div className="text-center space-y-4">
            <h2 className="text-2xl lg:text-5xl font-semibold">
              From online reputation <br /> to real-world value
            </h2>
            <p>
              A verifiable X score is a portable credential — spendable across the web2 economy.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-8 md:mt-16">
            {
              data.map((item, index) => (
                <CardUseCaseItem key={index} {...item} />
              ))
            }
          </div>
        </div>
      </motion.div>
    </div>
  )
}

const CardUseCaseItem = (props: {
  icon: string;
  title: string;
  description: string;
  level: string;
}) => {
  return (
    <div className="border p-4 md:p-6 rounded-xl hover:border-sky-300/50 duration-300 bg-linear-to-b from-sky-100/5 to-sky-500/5">
      <div className="space-y-2 mb-4">
        <div className="bg-sky-300/20 h-8 w-8 flex items-center justify-center rounded-lg">
          {props.icon}
        </div>
        <h2 className="text-sm sm:text-base md:text-xl font-semibold">
          {props.title}
        </h2>
        <p className="text-xs md:text-sm">
          {props.description}
        </p>
      </div>
      <div className="uppercase px-3 py-1.5 border max-w-min text-xs font-semibold rounded-full bg-sky-300/10 text-sky-400 border-sky-400/50">{props.level}</div>
    </div>
  )
}
