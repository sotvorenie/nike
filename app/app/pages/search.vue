<script setup lang="ts">
import {isCanceledErr} from "~/api";
import {ProductService} from "~/api/product/ProductService.ts";

import SearchHints from "~/components/blocks/search/SearchHints.vue";

import PageTopSectionWithBreadcrumbs from "~/components/common/PageTopSectionWithBreadcrumbs.vue";
import ProductCard from "~/components/common/ProductCard.vue";

import InputUi from "~/components/ui/InputUi.vue";
import ButtonUi from "~/components/ui/ButtonUi.vue";
import Icon from "~/components/ui/Icon.vue";

import SearchIcon from "~/components/icons/SearchIcon.vue";

const route = useRoute()
const router = useRouter()

const pageTitle = 'Search'
useHead({ title: 'Search' })

const {nextSignal, isCurrent} = useAbortableRequest()
const {isMobile} = useResponsive()

const breadcrumbsLinks = computed(() => [
  {
    label: 'Home page',
    href: '/',
  },
  {
    label: pageTitle,
  },
])

const containerRef = ref<HTMLElement | null>(null)
const listRef = ref<HTMLElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)

const name = ref<string>(typeof route.query.s === 'string' ? route.query.s : '')
const isSelected = ref<boolean>(false)
const inFocus = ref<boolean>(false)

const products = ref<ProductPreview[]>([])
const page = ref<number>(1)
const isLoading = ref<boolean>(false)

const searchProducts = async () => {
  if (isLoading.value) return

  isLoading.value = true
  inFocus.value = false
  const signal = nextSignal()

  try {
    const response = await ProductService.getProducts({
      page: page.value,
      name: name.value.toLowerCase(),
    })

    products.value = response.data.products

    await router.replace({
      query: {
        ...route.query,
        s: name.value || undefined,
      },
    })
  } catch (err: unknown) {
    if (isCanceledErr(err)) return
  } finally {
    if (isCurrent(signal)) {
      isLoading.value = false
    }
  }
}

const handleClickOutside = (e: MouseEvent) => {
  if (!containerRef.value?.contains(e.target as Node)) inFocus.value = false
}

useAutoAnimate(listRef)

onMounted(() => globalThis.addEventListener('click', handleClickOutside))
onBeforeUnmount(() => globalThis.removeEventListener('click', handleClickOutside))
</script>

<template>

  <div class="has-pb flex flex-col gap-10">
    <PageTopSectionWithBreadcrumbs :breadcrumbs-links="breadcrumbsLinks"
                                   :title="pageTitle"
    />

    <section ref="containerRef">
      <div class="container flex gap-1 md:gap-3">
        <div class="relative grow">
          <InputUi title=""
                   v-model="name"
                   class="relative z-100"
                   @input="isSelected = false"
                   @focus="inFocus = true"
                   ref="inputRef"
          />

          <SearchHints v-model:name="name"
                       v-model:is-selected="isSelected"
                       :in-focus="inFocus"
                       @search="searchProducts"
          />
        </div>

        <ButtonUi class="px-5 rounded-lg"
                  variant="dark"
                  has-border
                  :is-disabled="!name"
                  :is-loading="isLoading"
                  @click="searchProducts"
        >
          <span v-if="!isMobile">Search</span>

          <Icon v-else :name="SearchIcon" :size="20"/>
        </ButtonUi>
      </div>
    </section>

    <section>
      <div class="container">
        <ul class="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5" ref="listRef">
          <li v-for="product in products"
              :key="product.id"
          >
            <ProductCard :product="product"/>
          </li>
        </ul>
      </div>
    </section>
  </div>

</template>