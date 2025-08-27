import {Container, Filters, ProductsGroupList, Title, TopBar} from "@/shared/components/composed";
import {prisma} from "@/prisma/prisma-client";

export default async function Home() {
    const categories = await prisma.category.findMany({
        include: {
            products: {
                include: {
                    ingredients: true,
                    productItems: true
                }
            }
        }
    });

    const filteredCategories = categories.filter(category => category.products.length > 0);

  return (
      <>
        <Container className='mt-10'>
          <Title text={'Все пиццы'} size={'lg'} className={'font-extrabold'}/>

        </Container>
          <TopBar categories={filteredCategories}/>

          <Container className='mt-10 pb-14'>
              <div className='flex gap-[60px]'>
                  {/* Фильтрация */}
                  <div className='w-[250px]'>
                      <Filters/>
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
