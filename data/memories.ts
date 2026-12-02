export type Memory = {
  id: string;
  title: string;
  body: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  photoOn?: "left" | "right";
};

export const memories: Memory[] = [
  {
    id: "you-met-me",
    title: "We met each other.",
    body: `Well, this happened later in the year, but I'm putting it first because it's been so special meeting you. 
    Crazy how we both broke down our defences from the first day. 
    Being there in your most vulnerable moments, our very fun and enlightening walks, holding hands, running around the estate, and one of the most important parts: I won in tinko tinko. We're not outliving that lol. 
    It's been special knowing you, and I can't wait to see what the future holds for us.`,
    image: {
      src: "/images/memories/you-met-me.svg",
      alt: "A photograph of us together. Replace this placeholder with the final picture.",
      width: 960,
      height: 1200,
    },
    photoOn: "left",
  },
];
