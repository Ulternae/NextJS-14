"use server"

const handleCreateUser = async (formData: FormData) => {
  console.log("Creating user with data:", Object.fromEntries(formData.entries()));
}

export { handleCreateUser };