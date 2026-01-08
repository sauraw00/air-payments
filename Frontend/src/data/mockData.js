import apiMobilityIcon from '../assets/apiMobilityIcon.svg';


export const PRODUCTS = [
  { id: 'api-mobility', name: 'API Mobility', icon: apiMobilityIcon },
  { id: 'ride-buddy', name: 'Ride Buddy', icon: '🚕' },
  { id: 'kawach', name: 'Kawach', icon: '🛡️' }
];


  export const mockTransactions = Array.from({ length: 100 }, (_, i) => ({
  txnId: `TXN-${1000 + i}`,
  referenceId: `REF-${2000 + i}`,
  amount: (Math.random() * 5000).toFixed(2),
  status: ["SUCCESS", "FAILED", "PENDING"][i % 3],
  date: "2026-01-06",
  utr: i % 5 === 0 ? null : `UTR${3000 + i}`,
  chargeAmount: (Math.random() * 100).toFixed(2)
}));
