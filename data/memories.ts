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
    body: `Well, this happened later in the year, but I'm putting it first because it's been so special meeting you. And I don't care much about the order.

Crazy how we both broke down our defences from the first day.

Being there in your most vulnerable moments, our very fun and enlightening walks, holding hands, running around the estate, and one of the most important parts: I won in Tinko Tinko. We're not outliving that, lol.

It's been special knowing you, and I can't wait to see what the future holds for us.`,
    image: {
      src: "/images/memories/you-met-me.jpeg",
      alt: "A photograph of us together, walking around the estate.",
      width: 960,
      height: 1200,
    },
    photoOn: "left",
  },
  {
    id: "first-big-girl-trip",
    title: "You went on your first big girl trip.",
    body: `Such a great milestone! You travelled to Benin Republic, and you had a swell time.

Well, I don't know much about the details here, but you travelled with your friends and made new friends.

Knowing you, that's a really great time.`,
    image: {
      src: "/images/memories/first-big-girl-trip.jpeg",
      alt: "A photograph of DT in front of the country's flag.",
      width: 960,
      height: 1200,
    },
    photoOn: "right",
  },
  {
    id: "you-started-tennis",
    title: "You started tennis.",
    body: `You found a sport to release all your pent-up energy. A way to stay fit as well, and something that gives you a routine.

P.S. I love an active woman.`,
    image: {
      src: "/images/memories/you-started-tennis.jpeg",
      alt: "DT's photo with a tennis racket on a green lawn.",
      width: 960,
      height: 1200,
    },
    photoOn: "left",
  },
  {
    id: "you-lived",
    title: "You lived!!!",
    body: `This is a big part of everything I've heard about your year. The ups, the downs, the in-betweens... you've had quite an eventful year.

You've had days filled with smiles, days you cried, days you flexed, and days filled with LOVE!!

My one prayer for you is that, as you grow older and wiser, the world puts more things in your favour so your beautiful smile never departs from your face.`,
    image: {
      src: "/images/memories/you-lived.jpeg",
      alt: "A photograph of DT smiling with a hand fan.",
      width: 960,
      height: 1200,
    },
    photoOn: "right",
  },
];
