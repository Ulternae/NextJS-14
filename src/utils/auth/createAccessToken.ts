import { GraphQLClientSingleton } from "app/graphql";
import { customerAccessTokenCreateMutation } from "app/graphql/mutations/customerAccessTokenCreate";
import { cookies } from "next/headers";

interface CreateAccessToken {
  email: string;
  password: string;
}

const createAccessToken = async ({ email, password }: CreateAccessToken) => {
  const cookiesStore = cookies();
  const graphQLClient = GraphQLClientSingleton.getInstance().getClient();

  try {
    const { customerAccessTokenCreate } = await graphQLClient.request(customerAccessTokenCreateMutation, {
      email,
      password
    });

    const { accessToken, expiresAt } = customerAccessTokenCreate?.customerAccessToken || {};

    if (accessToken && expiresAt) {
      const tokenExpiration = new Date(expiresAt);
      cookiesStore.set("accessToken", accessToken, {
        path: "/",
        expires: tokenExpiration,
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production"
      });
      
      return { success: true, accessToken };
    } else {
      console.error("Failed to create access token:", customerAccessTokenCreate?.customerUserErrors);
      return { success: false, error: "Invalid credentials or token creation failed" };
    }
  } catch (error) {
    console.error("Error creating access token:", error);
    return { success: false, error: "Network error or invalid request" };
  }
}

export { createAccessToken }