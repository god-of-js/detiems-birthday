/**
 * Server-only secret configuration.
 * Set BIRTHDAY_SECRET_PASSWORD in the environment when you have the
 * inside joke. Do not import this file from Client Components.
 */

export const SECRET_PASSWORD =
  process.env.BIRTHDAY_SECRET_PASSWORD ?? "curamed";

export const SECRET_MESSAGE = `In the last month, I've seen how much knowledge sits in you. I'm positive you use it for the good of your company, and I love that.

Some of the advice I got from you was so good that I felt like paying for it... Well, maybe I paid in kind. But for the rest of the world that cannot pay in kind, it would be great for them to access some of that knowledge at a price they can afford.

The dare is for you to start a consultancy. Something on the side, however. To accomplish this, you must share your insights online and use your online channels as your first customer acquisition channel. And earn a few thousand dollars from your knowledge and experience.

I want to see you at 100K views and say, "Yes!! That's my girl."

Looking forward to seeing you accomplish this, and I can't wait to see you bloom into this.`;
