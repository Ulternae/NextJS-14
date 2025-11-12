"use server"

import { GraphQLClientSingleton } from "app/graphql";
import { createUserMutation } from "app/graphql/mutations/createUserMutation";
import { createAccessToken } from "app/utils/auth/createAccessToken";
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

export { handleCreateUser, handleLogin };