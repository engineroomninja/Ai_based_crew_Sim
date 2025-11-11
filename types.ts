
export interface UserInput {
  port: string;
  country: string;
  duration: string;
  usage: string;
}

export interface Recommendation {
  recommendedPlan: string;
  price: string;
  reason: string;
}
