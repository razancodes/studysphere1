"use client"
import { Trophy } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import AppLayout from "@/components/app-layout"

const leaderboardData = {
  thisWeek: [
    { rank: 1, name: "Alex Johnson", xp: 1250, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
    { rank: 2, name: "Sam Lee", xp: 1120, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam" },
    { rank: 3, name: "Jordan Chen", xp: 980, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan" },
    { rank: 4, name: "Emma Davis", xp: 890, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma" },
    { rank: 5, name: "Marcus Brown", xp: 750, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" },
    { rank: 6, name: "Sofia Rodriguez", xp: 620, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia" },
    { rank: 7, name: "Chris Taylor", xp: 540, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chris" },
    { rank: 8, name: "Isabella Martinez", xp: 480, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Isabella" },
  ],
  allTime: [
    { rank: 1, name: "Alex Johnson", xp: 4200, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" },
    { rank: 2, name: "Jordan Chen", xp: 3850, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan" },
    { rank: 3, name: "Sam Lee", xp: 3650, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam" },
    { rank: 4, name: "Emma Davis", xp: 3420, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma" },
    { rank: 5, name: "Marcus Brown", xp: 3200, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" },
    { rank: 6, name: "Sofia Rodriguez", xp: 2950, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia" },
    { rank: 7, name: "Chris Taylor", xp: 2840, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chris" },
    { rank: 8, name: "Isabella Martinez", xp: 2650, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Isabella" },
  ],
}

function MedalIcon({ rank }: { rank: number }) {
  if (rank === 1) return <Trophy size={20} className="text-yellow-500" />
  if (rank === 2) return <Trophy size={20} className="text-gray-400" />
  if (rank === 3) return <Trophy size={20} className="text-orange-600" />
  return null
}

function LeaderboardRow({ item }: { item: (typeof leaderboardData.thisWeek)[0] }) {
  return (
    <Card className="glass-card p-4 mb-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <div className="w-8 flex justify-center">
            {[1, 2, 3].includes(item.rank) ? (
              <MedalIcon rank={item.rank} />
            ) : (
              <span className="font-bold text-lg text-muted-foreground">#{item.rank}</span>
            )}
          </div>
          <Avatar className="h-10 w-10">
            <AvatarImage src={item.image || "/placeholder.svg"} />
            <AvatarFallback>{item.name.substring(0, 2)}</AvatarFallback>
          </Avatar>
          <span className="font-semibold">{item.name}</span>
        </div>
        <span className="font-bold text-lg text-primary">{item.xp.toLocaleString()} XP</span>
      </div>
    </Card>
  )
}

export default function LeaderboardPage() {
  return (
    <AppLayout>
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold mb-8">Student Leaderboard</h1>

        <Tabs defaultValue="thisWeek" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-8">
            <TabsTrigger value="thisWeek">This Week</TabsTrigger>
            <TabsTrigger value="allTime">All-Time</TabsTrigger>
          </TabsList>

          <TabsContent value="thisWeek" className="space-y-3">
            {leaderboardData.thisWeek.map((item) => (
              <LeaderboardRow key={item.rank} item={item} />
            ))}
          </TabsContent>

          <TabsContent value="allTime" className="space-y-3">
            {leaderboardData.allTime.map((item) => (
              <LeaderboardRow key={item.rank} item={item} />
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
