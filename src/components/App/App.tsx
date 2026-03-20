import css from "./App.module.css";
import CafeInfo from "../CafeInfo/CafeInfo";
import VoteOptions from "../VoteOptions/VoteOptions";
import { useState } from "react";
import type {VoteType } from "../../types/votes";
import VoteStats from "../VoteStats/VoteStats";
import type { VoteStatsProps } from "../VoteStats";
import Notification from "../Notification/Notification";

export default function App() {
const [counter, setCounter] = useState(
    {
      good: 0,
      neutral: 0,
      bad: 0
  });
 
  const handleVote = (type: VoteType) => {
    setCounter(counter => ({
      ...counter,
      [type]: counter[type] + 1,
    }));
  };
  const resetVotes = () => {
    setCounter({
      good: 0,
      neutral: 0,
      bad: 0,
    });

  };

  const totalVotes = counter.good + counter.neutral + counter.bad;
  const positiveRate = totalVotes > 0
      ? Math.round((counter.good / totalVotes) * 100)
    : 0;
  
  return (
    <div className={css.app}>
      <CafeInfo />
      <VoteOptions
        onVote={handleVote}
        onReset={resetVotes}
        canReset={totalVotes > 0}
      />
      {totalVotes > 0 ? (
        <VoteStats
          votes={counter}
          totalVotes={totalVotes}
          positiveRate={positiveRate} />
      ) : (
        <Notification />
      )}
    </div>
  );
}

 
