import * as z from 'zod/v4';

const userSchema = z.object({
  id: z.number(),
  name: z.string(),
  role: z.string()
});

const guestCredentials = {
  username: undefined                          ,
  password: undefined                              
};
const verifySession = async (token) => {
  if (!token) return { user: null };
  const res = await fetch(`${undefined                       }/users/me`, {
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });
  const json = await res.json();
  const user = userSchema.safeParse(json);
  if (!user.success) return { user: null };
  return {
    user: user.data
  };
};

export { guestCredentials as g, verifySession as v };
