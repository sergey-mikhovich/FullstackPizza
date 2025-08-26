import {
    Categories,
    Container,
    Filters,
    ProductCard,
    ProductsGroupList,
    SortPopup,
    Title,
    TopBar
} from "@/components/shared";

export default function Home() {
  return (
      <>
        <Container className='mt-10'>
          <Title text={'Все пиццы'} size={'lg'} className={'font-extrabold'}/>

        </Container>
          <TopBar/>

          <Container className='mt-10 pb-14'>
              <div className='flex gap-[60px]'>
                  {/* Фильтрация */}
                  <div className='w-[250px]'>
                      <Filters/>
                  </div>

                  {/* Список товаров */}
                  <div className='flex-1'>
                      <div className='flex flex-col gap-16'>
                          <ProductsGroupList
                              title={'Пиццы'}
                              items={[
                                  {
                                      id: 0,
                                      name: 'Чизбургер-пицца',
                                      price: 550,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/0195adc2761077af92cc4e0b8f5471a8.avif',
                                      items: [{price: 550}]
                                  },
                                    {
                                        id: 1,
                                        name: 'Пепперони',
                                        price: 650,
                                        imageUrl: 'https://media.dodostatic.net/image/r:584x584/11ee7d5ed4c9050d84b1932a18396c2e.avif',
                                        items: [{price: 650}]
                                    },
                                    {
                                        id: 2,
                                        name: 'Маргарита',
                                        price: 500,
                                        imageUrl: 'https://media.dodostatic.net/image/r:584x584/11ee7d5edbb090a79f2fe1f49438fae8.avif',
                                        items: [{price: 500}]
                                    },
                                    {
                                        id: 3,
                                        name: 'Четыре сыра',
                                        price: 700,
                                        imageUrl: 'https://media.dodostatic.net/image/r:584x584/11ee7d5edfc20f1a8f7f0b3a08610c8f.avif',
                                        items: [{price: 700}]
                                    },
                                    {
                                        id: 4,
                                        name: 'Вегетарианская',
                                        price: 600,
                                        imageUrl: 'https://media.dodostatic.net/image/r:584x584/11ee7d5edfc20f1a8f7f0b3a08610c8f.avif',
                                        items: [{price: 600}]
                                    },
                                  {
                                      id: 5,
                                      name: 'Барбекю',
                                      price: 750,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/0195adc1152f78a8ab137aadd414ce11.avif',
                                      items: [{price: 750}]
                                  },

                              ]}
                              categoryId={1}
                          />

                          <ProductsGroupList
                              title={'Комбо'}
                              items={[
                                  {
                                      id: 0,
                                      name: 'Чизбургер-пицца',
                                      price: 550,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/0195adc2761077af92cc4e0b8f5471a8.avif',
                                      items: [{price: 550}]
                                  },
                                  {
                                      id: 1,
                                      name: 'Пепперони',
                                      price: 650,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/11ee7d5ed4c9050d84b1932a18396c2e.avif',
                                      items: [{price: 650}]
                                  },
                                  {
                                      id: 2,
                                      name: 'Маргарита',
                                      price: 500,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/11ee7d5edbb090a79f2fe1f49438fae8.avif',
                                      items: [{price: 500}]
                                  },
                                  {
                                      id: 3,
                                      name: 'Четыре сыра',
                                      price: 700,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/11ee7d5edfc20f1a8f7f0b3a08610c8f.avif',
                                      items: [{price: 700}]
                                  },
                                  {
                                      id: 4,
                                      name: 'Вегетарианская',
                                      price: 600,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/11ee7d5edfc20f1a8f7f0b3a08610c8f.avif',
                                      items: [{price: 600}]
                                  },
                                  {
                                      id: 5,
                                      name: 'Барбекю',
                                      price: 750,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/0195adc1152f78a8ab137aadd414ce11.avif',
                                      items: [{price: 750}]
                                  },

                              ]}
                              categoryId={2}
                          />

                          <ProductsGroupList
                              title={'Закуски'}
                              items={[
                                  {
                                      id: 0,
                                      name: 'Чизбургер-пицца',
                                      price: 550,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/0195adc2761077af92cc4e0b8f5471a8.avif',
                                      items: [{price: 550}]
                                  },
                                  {
                                      id: 1,
                                      name: 'Пепперони',
                                      price: 650,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/11ee7d5ed4c9050d84b1932a18396c2e.avif',
                                      items: [{price: 650}]
                                  },
                                  {
                                      id: 2,
                                      name: 'Маргарита',
                                      price: 500,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/11ee7d5edbb090a79f2fe1f49438fae8.avif',
                                      items: [{price: 500}]
                                  },
                                  {
                                      id: 3,
                                      name: 'Четыре сыра',
                                      price: 700,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/11ee7d5edfc20f1a8f7f0b3a08610c8f.avif',
                                      items: [{price: 700}]
                                  },
                                  {
                                      id: 4,
                                      name: 'Вегетарианская',
                                      price: 600,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/11ee7d5edfc20f1a8f7f0b3a08610c8f.avif',
                                      items: [{price: 600}]
                                  },
                                  {
                                      id: 5,
                                      name: 'Барбекю',
                                      price: 750,
                                      imageUrl: 'https://media.dodostatic.net/image/r:584x584/0195adc1152f78a8ab137aadd414ce11.avif',
                                      items: [{price: 750}]
                                  },

                              ]}
                              categoryId={3}
                          />
                      </div>
                  </div>
              </div>
          </Container>
      </>
  )
}
