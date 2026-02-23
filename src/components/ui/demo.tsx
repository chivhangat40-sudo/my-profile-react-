import { SignIn1 } from "@/components/ui/modern-stunning-sign-in"
const Demo = () => {
  return (
    <div className="p-6">
      <SignIn1 />
    </div>
  )
}
export {Demo}
import React from "react";
import { Card, CardCanvas } from "@/components/ui/animated-glow-card";
import { XCard } from "@/components/ui/x-gradient-card";
const XCardDummyData = {
  authorName: "EaseMise",
  authorHandle: "easemize",
  authorImage:
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&auto=format",
  content: [
    "The Outer container with border and dots its the actual Card",
    "Wrap it around anything to have a cool card like this",
  ],
  isVerified: true,
  timestamp: "Today",
  reply: {
    authorName: "GoodGuy",
    authorHandle: "gdguy",
    authorImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format",
    content: "Its Easy to Use great to customize",
    isVerified: true,
    timestamp: "10 minutes ago",
  },
};
export function XCardDemoDefault() {
  return <XCard {...XCardDummyData} />;
}
export const DemoOne: React.FC = () => {
  return (
    <div className="flex w-full h-screen justify-center items-center bg-black">
      <CardCanvas>
        <Card className="w-auto p-6">
          <div className="dark">
            <XCard {...XCardDummyData} />
          </div>
        </Card>
      </CardCanvas>
    </div>
  );
};
export default DemoOne;