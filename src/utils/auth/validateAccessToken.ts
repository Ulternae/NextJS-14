import { GraphQLClientSingleton } from "app/graphql";
import { customerName } from "app/graphql/queries/customerName";
import { cookies } from "next/headers";

const validateAccessToken = async () => {
  const cookiesStore = cookies();
  const accessToken = cookiesStore.get("accessToken")?.value || null;

  if (!accessToken) {
    return null
  }

  const graphQLClient = GraphQLClientSingleton.getInstance().getClient();

  const { customer } = await graphQLClient.request(customerName, {
    customerAccessToken: accessToken
  })

  return customer;
}

export { validateAccessToken };