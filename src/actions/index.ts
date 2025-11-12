"use server"

import { GraphQLClientSingleton } from "app/graphql";
import { createCartMutation } from "app/graphql/mutations/createCartMutation";
import { createUserMutation } from "app/graphql/mutations/createUserMutation";
import { createAccessToken } from "app/utils/auth/createAccessToken";
import { validateAccessToken } from "app/utils/auth/validateAccessToken";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const handleCreateUser = async (formData: FormData) => {
  const formDataObj = Object.fromEntries(formData.entries());

  const graphQLClient = GraphQLClientSingleton.getInstance().getClient();
  delete formDataObj.passwordConfirmation

  const variables = { input: {
      ...formDataObj,
      acceptsMarketing: true,
      phone: "+57" + formDataObj.phone
    }}

  const { customerCreate} = await graphQLClient.request(createUserMutation, variables)
  const { customer, customerUserErrors } = customerCreate;

  console.log(customer, customerUserErrors);

  if (customer) {
    await createAccessToken({ email: formDataObj.email as string, password: formDataObj.password as string })
    redirect("/store")
  }
}

const handleLogin = async (formData: FormData) => {
  const formDataObj = Object.fromEntries(formData.entries());

  const { success, error, accessToken } = await createAccessToken({ email: formDataObj.email as string, password: formDataObj.password as string })
  
  console.log({ success, error, accessToken });

  if (accessToken) {
    redirect("/store")
  }
}

export const handleCreateCart = async (items: CartItem[]) => {
  const cookiesStore = cookies()
  const accesToken = cookiesStore.get('accessToken')?.value as string

  if(!accesToken) redirect('/login')

  const graphqlClient = GraphQLClientSingleton.getInstance().getClient()
  const customer = await validateAccessToken()
  const variables = {
    input: {
      buyerIdentity: {
        customerAccessToken: accesToken,
        email: customer?.email
      },
      lines: items.map(item => ({
        merchandiseId: item.merchandiseId,
        quantity: item.quantity
      }))
    }
  }

  const { cartCreate }: {
    cartCreate?: {
      cart?: {
        checkoutUrl: string
      }
    }
  } = await graphqlClient.request(createCartMutation, variables)

  return cartCreate?.cart?.checkoutUrl
}

export { handleCreateUser, handleLogin };