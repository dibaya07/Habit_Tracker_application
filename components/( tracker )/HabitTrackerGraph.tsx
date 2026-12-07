// "use client";
// import React, { useEffect } from "react";
// import {
//   CartesianGrid,
//   Legend,
//   Line,
//   LineChart,
//   Tooltip,
//   usePlotArea,
//   useXAxisScale,
//   useXAxisTicks,
//   useYAxisScale,
//   useYAxisTicks,
//   XAxis,
//   YAxis,
// } from "recharts";
// // import { RechartsDevtools } from '@recharts/devtools';

// const data = [
//   { day: " " },
//   { day: "Day 1", NoOfHabits: 1, completed: 3 },
//   { day: "Day 2", NoOfHabits: 2, completed: 5 },
//   { day: "Day 3", NoOfHabits: 3, completed: 2 },
//   { day: "Day 4", NoOfHabits: 4, completed: 6 },
//   { day: "Day 5", NoOfHabits: 5, completed: 4 },
//   { day: "Day 6", NoOfHabits: 6, completed: 7 },
//   { day: "Day 7", NoOfHabits: 7, completed: 5 },
//   { day: "Day 7", NoOfHabits: 7, completed: 5 },
//   { day: "Day 7", NoOfHabits: 7, completed: 5 },
//   { day: "Day 7", NoOfHabits: 7, completed: 5 },
// ];

// const maxHabits = data.length;

// function GridIntersectionDot(){
//     const xTicks = useXAxisTicks()
//     const yTicks = useYAxisTicks()


//   const xScale = useXAxisScale();
//   const yScale = useYAxisScale();

//     if (!xTicks || !yTicks || !xScale || !yScale) {
//     return null;
//   }
//     return (
//     <g>
//       {xTicks.map((xTick, i) =>
//         yTicks.map((yTick, j) => {
//           const x = xScale(xTick.value);
//           const y = yScale(yTick.value);

//           return (
//             <circle
//               key={`${i}-${j}`}
//               cx={x}
//               cy={y}
//               r={3}
//               fill="#16a34a"
//             />
//           );
//         })
//       )}
//     </g>
//   );
// }

// export default function HabitTrackerGraph() {
//   return (
//     // <div className='bg-black text-white'>
//     <LineChart
//     //   style={{
//     //     width: "100%",
//     //     // aspectRatio: 4,
//     //     maxWidth: 900,
//     //     margin: "auto",
//     //   }}
//       width={1000}
//       height={300}
//       responsive
//       data={data}
//     >
//       <CartesianGrid 
//         strokeDasharray="3 3" 
//       />
//       <XAxis
//         dataKey="day"
//         domain={["dataMin - 1", "dataMax"]}
//         orientation="top"
//       />
//       <YAxis
//         domain={[0, maxHabits]}
//         ticks={Array.from({ length: maxHabits + 1 }, (_, i) => i)}
//         interval={0}
//       />
//       <Line
//         type="monotone"
//         dataKey="completed"
//         stroke="#16a34a"
//         dot={{ r: 4, fill: "#16a34a" }}
//       />
//       <Tooltip />

//       <GridIntersectionDot/>
//     </LineChart>
//     // </div>
//   );
// }
