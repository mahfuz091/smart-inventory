/* eslint-disable @typescript-eslint/no-unused-vars */
import { SignJWT, jwtVerify, JWTPayload } from "jose";

const SECRET = process.env.JWT_SECRET as string;

const signToken = async (payload: JWTPayload): Promise<string> => {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("30d")
    .sign(new TextEncoder().encode(SECRET));
};

const verifyToken = async (token: string): Promise<JWTPayload | null> => {
  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(SECRET),
    );
    return payload;
  } catch (error) {
    return null;
  }
};

export { signToken, verifyToken };