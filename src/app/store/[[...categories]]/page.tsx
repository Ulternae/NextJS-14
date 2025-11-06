interface CategoriesPageProps {
  params: {
    categories: string[] | undefined;
  };
  searchParams?: {
    [key: string]: string | string[] | undefined;
  };
}

const CategoriesPage = ({ params, searchParams }: CategoriesPageProps) => {
  const { categories } = params;
  // console.log({ params, searchParams });
  
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Welcome to the Categories Page {categories} </h1>
    </main>
  )

}

export default CategoriesPage