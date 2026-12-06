import React from "react";
import { CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from "recharts";
// import { RechartsDevtools } from '@recharts/devtools';

const data = [
  { day: " "},
  { day: "Day 1", NoOfHabits: 1, completed: 3 },
  { day: "Day 2", NoOfHabits: 2, completed: 5 },
  { day: "Day 3", NoOfHabits: 3, completed: 2 },
  { day: "Day 4", NoOfHabits: 4, completed: 6 },
  { day: "Day 5", NoOfHabits: 5, completed: 4 },
  { day: "Day 6", NoOfHabits: 6, completed: 7 },
  { day: "Day 7", NoOfHabits: 7, completed: 5 },
];

const maxHabits = data.length 

export default function HabitTrackerGraph() {
  return (
    // <div className='bg-black text-white'>
    <LineChart
      style={{
        width: "100%",
        aspectRatio: 1.618,
        maxWidth: 800,
        margin: "auto",
      }}
      responsive
      data={data}
    >
      <CartesianGrid strokeDasharray="5 5" />
      <XAxis 
        dataKey="day" 
        // type="number"
        domain={['dataMin - 1', 'dataMax']}
        // allowDataOverflow={false}
        // tickCount={8} 
        // padding={{ left: 20, right: 20 }}
        />
      <YAxis 
        // width="auto"
        // dataKey="NoOfHabits"
        domain={[0, maxHabits]}
        ticks={Array.from({ length: maxHabits + 1 }, (_, i) => i)}
        // tickCount={data.length}
        // allowDecimals={false}
        interval={0}
      />
      <Line 
      type="monotone" 
      dataKey="completed" 
      stroke="#16a34a" 
      />
      <Tooltip/>
      {/* <Line type= NoOfHabits:1 ,"monotone"  /> */}
      {/* <Legend position="insideTopRight" offset={20} /> */}
      {/* <RechartsDevtools /> */}
    </LineChart>
    // </div>
  );
}
