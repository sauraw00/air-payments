import apiMobilityIcon from '../assets/apiMobilityIcon.svg';
import searchBar from '../assets/searchBar.svg';
import exclamation from '../assets/exclamation.svg';
import check from '../assets/check.svg';
import timer from '../assets/timer.svg';
import pending from '../assets/pending.svg';
import resolution from '../assets/resolution.svg';
import solved from '../assets/solved.svg';
import star from '../assets/star.svg';

export const PRODUCTS = [
  { id: 'api-mobility', name: 'API Mobility', icon: apiMobilityIcon },
  { id: 'ride-buddy', name: 'Ride Buddy', icon: '🚕' },
  { id: 'kawach', name: 'Kawach', icon: '🛡️' }
];

export const QUERY_STATS = [
  { label: 'Total Queries', value: 512, change: '+48%', icon: searchBar, trend: 'up' },
  { label: 'Unsolved Queries', value: 102, change: '+4.3%', icon: exclamation, trend: 'down' },
  { label: 'Solved Queries', value: 301, change: '+4.8%', icon: check, trend: 'up'  }, 
  { label: 'Pending Queries', value: 109, change: '+2.8%', icon: timer, trend: 'down' } 
];

export const SOLVED_QUERY_STATS = [
  { label: 'Total Solved Queries', value: 512, change: '+48% from the last month', icon: check, trend: 'up' },
  { label: 'Average Resolution Time', value: 102, change: '+4.3% improvement', icon: resolution, trend: 'down' },
  { label: 'Customer Satisfaction', value: 301, change: '+4.8% increase', icon: star, trend: 'up'  }, 
  { label: 'Solved Today', value: 109, change: '+2.8% more than yesterday', icon: solved, trend: 'down' } 
];

export const PENDING_QUERY_STATS = [
  { label: 'Total Pending Queries', value: 512,  icon: timer  },
  { label: 'Pending Today', value: 102, icon: pending  },
  { label: 'Average Waiting Time', value: 301,  icon: star}, 
  { label: 'Solved Today', value: 109, icon: solved} 
];


export const WEEK_DATA = [
  {
    day: "Mon",
    solved: 220,
    unsolved: 130,
    grid: [
      ["green", "green", "green", "gray", "gray", "gray", "gray", "gray"],
      ["red", "red", "gray", "gray", "gray", "gray", "gray", "gray"],
    ],
  },
  {
    day: "Tue",
    solved: 200,
    unsolved: 150,
    grid: [
      ["green", "green", "green", "green", "gray", "gray", "gray", "gray"],
      ["red", "red", "red", "gray", "gray", "gray", "gray", "gray"],
    ],
  },
  {
    day: "Wed",
    solved: 240,
    unsolved: 110,
    grid: [
      ["green", "green", "green", "green", "green", "gray", "gray", "gray"],
      ["red", "red", "gray", "gray", "gray", "gray", "gray", "gray"],
    ],
  },
  {
    day: "Thu",
    solved: 210,
    unsolved: 140,
    grid: [
      ["green", "green", "green", "gray", "gray", "gray", "gray", "gray"],
      ["red", "red", "red", "gray", "gray", "gray", "gray", "gray"],
    ],
  },
  {
    day: "Fri",
    solved: 230,
    unsolved: 120,
    grid: [
      ["green", "green", "green", "green", "gray", "gray", "gray", "gray"],
      ["red", "red", "gray", "gray", "gray", "gray", "gray", "gray"],
    ],
  },
  {
    day: "Sat",
    solved: 180,
    unsolved: 160,
    grid: [
      ["green", "green", "gray", "gray", "gray", "gray", "gray", "gray"],
      ["red", "red", "red", "red", "gray", "gray", "gray", "gray"],
    ],
  },
  {
    day: "Sun",
    solved: 260,
    unsolved: 90,
    grid: [
      ["green", "green", "green", "green", "green", "gray", "gray", "gray"],
      ["red", "gray", "gray", "gray", "gray", "gray", "gray", "gray"],
    ],
  },
];

//Solved Queries Data

export const SOLVED_QUERIES = ([
    { id: '160542124545', name: 'Shivam', email: 'abhigu2178@gmail.com', status: 'Solved', created: '5 Months ago' },
    { id: '165465212454', name: 'Abhi', email: 'rohigu2178@gmail.com', status: 'Solved', created: '1 Months ago' },
    { id: '164742124545', name: 'Harsh', email: 'abhsfu218@gmail.com', status: 'Solved', created: '2 Months ago' },
    { id: '160542124545', name: 'Ani', email: 'anihigu458@gmail.com', status: 'Solved', created: '7 Months ago' },
    { id: '160542124545', name: 'Nikki', email: 'nikkigu2178@gmail.com', status: 'Solved', created: '5 Months ago' },
    { id: '160542124545', name: 'Rajot', email: 'rajhigu2178@gmail.com', status: 'Solved', created: '3 Months ago' },
    { id: '160542124545', name: 'Pawan', email: 'pawigu2178@gmail.com', status: 'Solved', created: '2 Months ago' },
    { id: '160542124545', name: 'Kumar', email: 'kumagu2178@gmail.com', status: 'Solved', created: '4 Months ago' },
    { id: '160542124545', name: 'Saif', email: 'saiigu2178@gmail.com', status: 'Solved', created: '9 Months ago' },
    { id: '160542124545', name: 'Raghav', email: 'ragiigu2178@gmail.com', status: 'Solved', created: '4 Months ago' },
    { id: '160542124545', name: 'Rachit', email: 'racigu2183@gmail.com', status: 'Solved', created: '5 Months ago' },
  ]);

  //Pending Queries Data

  export const PENDING_QUERIES = ([
    { id: '160542124545', name: 'Shivam', email: 'abhigu2178@gmail.com', status: 'Pending', waiting: '5 Months ago' },
    { id: '165465212454', name: 'Abhi', email: 'rohigu2178@gmail.com', status: 'Pending', waiting: '1 Months ago' },
    { id: '164742124545', name: 'Harsh', email: 'abhsfu218@gmail.com', status: 'Pending', waiting: '2 Months ago' },
    { id: '160542124545', name: 'Ani', email: 'anihigu458@gmail.com', status: 'Pending', waiting: '7 Months ago' },
    { id: '160542124545', name: 'Nikki', email: 'nikkigu2178@gmail.com', status: 'Pending', waiting:'5 Months ago' },
    { id: '160542124545', name: 'Rajot', email: 'rajhigu2178@gmail.com', status: 'Pending', waiting: '3 Months ago' },
    { id: '160542124545', name: 'Pawan', email: 'pawigu2178@gmail.com', status: 'Pending', waiting: '2 Months ago' },
    { id: '160542124545', name: 'Kumar', email: 'kumagu2178@gmail.com', status: 'Pending', waiting: '4 Months ago' },
    { id: '160542124545', name: 'Saif', email: 'saiigu2178@gmail.com', status: 'Pending', waiting: '9 Months ago' },
    { id: '160542124545', name: 'Raghav', email: 'ragiigu2178@gmail.com', status: 'Pending', waiting: '4 Months ago' },
    { id: '160542124545', name: 'Rachit', email: 'racigu2183@gmail.com', status: 'Pending', waiting: '5 Months ago' },
  ]);