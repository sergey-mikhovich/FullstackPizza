import {Container, Filters, ProductsGroupList, Title, TopBar} from "@/shared/components/composed";
import {Suspense} from "react";
import {findPizzas, GetSearchParams} from "@/shared/lib";
import {Stories} from "@/shared/components/composed";

export const dynamic = 'force-dynamic'

export default async function Home({searchParams}: {searchParams: Promise<GetSearchParams>}) {
    const data = await searchParams
    const categories = await findPizzas(data)

    const filteredCategories = categories.filter(category => category.products.length > 0);

  return (
      <>
        <Container className='mt-10'>
          <Title text={'Все пиццы'} size={'lg'} className={'font-extrabold'}/>

        </Container>
          <TopBar categories={filteredCategories}/>

          <Stories/>

          <Container className='mt-10 pb-14'>
              <div className='flex gap-[60px]'>
                  {/* Фильтрация */}
                  <div className='w-[250px]'>
                      <Suspense>
                          <Filters/>
                      </Suspense>

                  </div>

                  {/* Список товаров */}
                  <div className='flex-1'>
                      <div className='flex flex-col gap-16'>
                          {
                              filteredCategories.map((category) => (
                                  category.products.length > 0 && (
                                      <ProductsGroupList
                                          key={category.id}
                                          title={category.name}
                                          categoryId={category.id}
                                          items={category.products}
                                      />
                                  )
                              ))
                          }
                      </div>
                  </div>
              </div>
          </Container>
      </>
  )
}
