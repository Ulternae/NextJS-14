"use server"

import { GraphQLClientSingleton } from "app/graphql";
import { createUserMutation } from "app/graphql/mutations/createUserMutation";

const handleCreateUser = async (formData: FormData) => {
  const formDataObj = Object.fromEntries(formData.entries());

  const graphQLClient = GraphQLClientSingleton.getInstance().getClient();
  delete formDataObj.passwordConfirmation

  const variables = { input: {
      ...formDataObj,
      acceptsMarketing: true,
      phone: "+57" + formDataObj.phone
    }}

  const data = await graphQLClient.request(createUserMutation, variables)
}

export { handleCreateUser };