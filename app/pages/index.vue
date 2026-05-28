<template>
  <div class="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
    <!-- TOP FLOATING NAVBAR -->
    <header class="sticky top-0 z-40 backdrop-blur-md bg-slate-950/80 border-b border-slate-800 px-6 py-4 flex items-center justify-between shadow-lg">
      <div class="flex items-center gap-8">
        <!-- Logo -->
        <div class="flex items-center gap-2.5">
          <div class="p-2 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-xl shadow-md shadow-emerald-500/10">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <span class="text-xl font-bold tracking-tight text-white">Monolith<span class="text-emerald-400 font-medium">POS</span></span>
        </div>

        <!-- Navigation Tabs -->
        <nav class="hidden md:flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            @click="activeTab = 'pos'"
            :class="activeTab === 'pos' ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/10' : 'text-slate-400 hover:text-white'"
            class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-200 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span>POS Cashier</span>
          </button>
          <button
            @click="openSalesHistory"
            :class="activeTab === 'history' ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/10' : 'text-slate-400 hover:text-white'"
            class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-200 cursor-pointer"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
            <span>Sales History</span>
          </button>
        </nav>
      </div>

      <!-- User Actions -->
      <div class="flex items-center gap-4">
        <!-- Cashier Badge -->
        <div class="hidden sm:flex flex-col items-end">
          <span class="text-sm font-semibold text-white leading-none">{{ auth.user?.name }}</span>
          <span class="text-[10px] text-slate-400 uppercase tracking-widest mt-1 font-semibold flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            {{ auth.user?.role }}
          </span>
        </div>

        <div class="w-px h-8 bg-slate-800 hidden sm:block"></div>

        <!-- Logout Button -->
        <button
          @click="auth.logout()"
          class="flex items-center gap-1.5 bg-slate-900 border border-slate-800 hover:border-rose-500/50 hover:bg-rose-500/5 text-slate-400 hover:text-rose-400 px-3.5 py-2 rounded-xl text-sm transition-all duration-200 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span class="hidden md:inline">Sign Out</span>
        </button>
      </div>
    </header>

    <!-- MOBILE TABS -->
    <div class="md:hidden flex items-center bg-slate-950 p-2 border-b border-slate-800 gap-2">
      <button
        @click="activeTab = 'pos'"
        :class="activeTab === 'pos' ? 'bg-emerald-500 text-slate-950 font-semibold shadow-md' : 'bg-slate-900 text-slate-400'"
        class="flex-1 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
      >
        POS Cashier
      </button>
      <button
        @click="openSalesHistory"
        :class="activeTab === 'history' ? 'bg-emerald-500 text-slate-950 font-semibold shadow-md' : 'bg-slate-900 text-slate-400'"
        class="flex-1 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
      >
        Sales History
      </button>
    </div>

    <!-- MAIN APP WRAPPER -->
    <main class="flex-1 flex flex-col md:flex-row overflow-hidden max-h-[calc(100vh-73px)]">
      
      <!-- TAB 1: POS CASHIER VIEW -->
      <div v-if="activeTab === 'pos'" class="flex-1 flex flex-col md:flex-row overflow-hidden w-full">
        <!-- LEFT: PRODUCT GRID -->
        <section class="flex-1 flex flex-col overflow-y-auto px-6 py-6 scroll-smooth">
          <!-- SEARCH & CATEGORIES -->
          <div class="mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <!-- Search bar -->
            <div class="relative w-full lg:max-w-md">
              <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search products by name or SKU..."
                class="w-full bg-slate-950 border border-slate-800 rounded-2xl py-3 pl-11 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-sm shadow-inner"
              />
            </div>

            <!-- Categories Tabs -->
            <div class="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
              <button
                v-for="cat in categories"
                :key="cat"
                @click="selectedCategory = cat"
                :class="selectedCategory === cat ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 font-bold' : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200'"
                class="px-4 py-2 border rounded-xl text-xs shrink-0 cursor-pointer transition-all active:scale-[0.98]"
              >
                {{ cat }}
              </button>
            </div>
          </div>

          <!-- PRODUCTS GRID -->
          <div v-if="filteredProducts.length > 0" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
            <div
              v-for="product in filteredProducts"
              :key="product.id"
              class="group bg-slate-950/60 border border-slate-850 hover:border-slate-700/60 rounded-3xl p-4 flex flex-col justify-between shadow-lg transition-all duration-200 relative overflow-hidden"
            >
              <!-- Out of Stock Overlay -->
              <div v-if="product.stock === 0" class="absolute inset-0 bg-slate-950/80 z-10 backdrop-blur-[1px] flex items-center justify-center flex-col">
                <span class="px-3.5 py-1.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs font-bold text-rose-400 uppercase tracking-wider shadow-lg">Out Of Stock</span>
              </div>

              <!-- Product Image -->
              <div class="relative w-full h-44 rounded-2xl overflow-hidden mb-3 bg-slate-900 border border-slate-850">
                <img
                  :src="product.image"
                  :alt="product.name"
                  class="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                  loading="lazy"
                />
                <span class="absolute top-2 left-2 px-2.5 py-1 bg-slate-950/85 backdrop-blur-md border border-slate-800 text-[10px] font-bold text-slate-300 rounded-lg">
                  {{ product.category }}
                </span>
              </div>

              <!-- Product Info -->
              <div class="flex-1 flex flex-col justify-between">
                <div>
                  <div class="text-[10px] font-bold text-slate-500 uppercase tracking-wider leading-none mb-1">{{ product.sku }}</div>
                  <h3 class="text-sm font-bold text-white leading-snug group-hover:text-emerald-400 transition-colors line-clamp-2 h-10">{{ product.name }}</h3>
                </div>

                <div class="mt-3.5">
                  <div class="flex items-baseline justify-between mb-2">
                    <span class="text-xs text-slate-500 font-semibold">Price</span>
                    <span class="text-base font-extrabold text-emerald-400">Rp {{ product.price.toLocaleString() }}</span>
                  </div>

                  <!-- Stock progress bar -->
                  <div class="flex items-center justify-between text-[10px] text-slate-400 mb-1.5 font-semibold">
                    <span>Availability</span>
                    <span :class="product.stock <= 5 ? 'text-rose-400' : 'text-slate-400'">{{ product.stock }} In Stock</span>
                  </div>
                  <div class="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mb-4">
                    <div
                      :style="{ width: `${Math.min((product.stock / 50) * 100, 100)}%` }"
                      :class="product.stock <= 5 ? 'bg-rose-500' : 'bg-emerald-500'"
                      class="h-full rounded-full transition-all duration-300"
                    ></div>
                  </div>

                  <!-- Add to Checkout Button -->
                  <button
                    @click="addToCart(product)"
                    :disabled="product.stock === 0"
                    class="w-full bg-slate-900 border border-slate-800 hover:border-emerald-500/40 hover:bg-emerald-500/5 text-slate-200 hover:text-emerald-400 font-bold py-2.5 rounded-xl text-xs active:scale-[0.98] transition-all duration-150 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
                    </svg>
                    <span>Add to Checkout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Empty Product Search State -->
          <div v-else class="flex-1 flex flex-col items-center justify-center py-20 text-center">
            <div class="p-4 bg-slate-950 rounded-full border border-slate-800 mb-4 text-slate-600">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 class="text-lg font-bold text-white">No products found</h3>
            <p class="text-slate-400 text-sm max-w-xs mt-1">We couldn't find any products matching your current filters.</p>
          </div>
        </section>

        <!-- RIGHT: CHECKOUT CART DRAWER -->
        <aside class="w-full md:w-[380px] lg:w-[420px] bg-slate-950 border-t md:border-t-0 md:border-l border-slate-850 flex flex-col h-full shrink-0">
          <!-- Active checkout details banner -->
          <div class="px-5 py-4.5 border-b border-slate-900 flex items-center justify-between bg-slate-950/50">
            <div>
              <h2 class="text-sm font-bold text-white flex items-center gap-2">
                <span>Active Checkout</span>
                <span v-if="cart.totalItemsCount > 0" class="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-md text-[10px] font-bold">
                  {{ cart.totalItemsCount }} items
                </span>
              </h2>
              <p class="text-[10px] text-slate-500 font-semibold mt-0.5">Process payment checkout securely</p>
            </div>
            <button
              v-if="cart.items.length > 0"
              @click="cart.clearCart()"
              class="text-xs text-rose-400/80 hover:text-rose-400 font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              Clear Cart
            </button>
          </div>

          <!-- CART ITEMS LIST -->
          <div class="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            <div v-if="cart.items.length > 0" class="space-y-3">
              <div
                v-for="item in cart.items"
                :key="item.product.id"
                class="flex items-center gap-3 bg-slate-900/40 border border-slate-900 rounded-2xl p-3 animate-slide-in relative group"
              >
                <!-- Thumbnail -->
                <div class="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-slate-800 bg-slate-950">
                  <img :src="item.product.image" class="w-full h-full object-cover" />
                </div>

                <!-- Product metadata & math -->
                <div class="flex-1 min-w-0">
                  <h4 class="text-xs font-bold text-white truncate leading-snug">{{ item.product.name }}</h4>
                  <div class="flex items-center justify-between mt-1">
                    <span class="text-[10px] font-semibold text-slate-500">Rp {{ item.product.price.toLocaleString() }}</span>
                    <span class="text-xs font-bold text-emerald-400">Rp {{ (item.product.price * item.quantity).toLocaleString() }}</span>
                  </div>
                </div>

                <!-- Quantity Controls -->
                <div class="flex items-center bg-slate-950 border border-slate-850 rounded-xl overflow-hidden p-0.5">
                  <button
                    @click="updateCartQty(item.product.id, item.quantity - 1)"
                    class="p-1 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg cursor-pointer"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M20 12H4" />
                    </svg>
                  </button>
                  <span class="w-7 text-center text-xs font-bold text-white">{{ item.quantity }}</span>
                  <button
                    @click="updateCartQty(item.product.id, item.quantity + 1)"
                    class="p-1 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg cursor-pointer"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <!-- Empty Cart State -->
            <div v-else class="h-full flex flex-col items-center justify-center text-center py-20 px-4">
              <div class="w-16 h-16 bg-slate-900 border border-slate-850 text-slate-600 rounded-2xl flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h3 class="text-sm font-bold text-white">Cart is empty</h3>
              <p class="text-xs text-slate-500 max-w-xs mt-1 leading-relaxed">Select products from the catalog on the left to start checking out items.</p>
            </div>
          </div>

          <!-- CHECKOUT CALCULATIONS & CHECKOUT BUTTON -->
          <div v-if="cart.items.length > 0" class="border-t border-slate-900 p-5 bg-slate-950 space-y-4 shadow-2xl">
            <!-- Invoice Details Card -->
            <div class="space-y-2 bg-slate-900/30 border border-slate-900 rounded-2xl p-4">
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>Subtotal</span>
                <span class="font-semibold text-white">Rp {{ cart.subtotal.toLocaleString() }}</span>
              </div>
              <div class="flex items-center justify-between text-xs text-slate-400">
                <span>Service & Tax (10%)</span>
                <span class="font-semibold text-white">Rp {{ cart.tax.toLocaleString() }}</span>
              </div>
              
              <!-- Discount Input Field -->
              <div class="flex items-center justify-between text-xs text-slate-400 pt-1">
                <span>Discount (Rp)</span>
                <input
                  v-model.number="customDiscount"
                  type="number"
                  min="0"
                  :max="cart.subtotal"
                  class="w-28 bg-slate-950 border border-slate-800 rounded-lg px-2 py-0.5 text-right text-xs font-semibold text-rose-400 focus:outline-none focus:border-rose-500/50"
                  placeholder="0"
                />
              </div>

              <div class="h-px bg-slate-900 my-2"></div>
              
              <div class="flex items-center justify-between text-sm font-extrabold text-white">
                <span>Total Amount</span>
                <span class="text-base text-emerald-400">Rp {{ cart.total.toLocaleString() }}</span>
              </div>
            </div>

            <!-- Payment Method Cards Selector -->
            <div>
              <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Payment Method</label>
              <div class="grid grid-cols-3 gap-2">
                <button
                  v-for="method in ['cash', 'card', 'qris']"
                  :key="method"
                  @click="cart.paymentMethod = method"
                  :class="cart.paymentMethod === method ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 font-bold' : 'bg-slate-900/60 border-slate-900 text-slate-400 hover:border-slate-800'"
                  class="py-2.5 border rounded-xl text-xs uppercase tracking-wide cursor-pointer transition-all flex flex-col items-center justify-center gap-1 active:scale-[0.98]"
                >
                  <!-- Icons depending on payment method -->
                  <span class="text-[10px] font-semibold">{{ method }}</span>
                </button>
              </div>
            </div>

            <!-- Amount Paid Inputs (Cash Only) -->
            <div v-if="cart.paymentMethod === 'cash'" class="space-y-2">
              <div class="flex items-center justify-between">
                <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Amount Paid (Rp)</label>
                <button @click="setExactAmount" class="text-[10px] font-semibold text-emerald-400 hover:underline cursor-pointer">Exact Cash</button>
              </div>
              <input
                v-model.number="cashPaid"
                type="number"
                min="0"
                class="w-full bg-slate-950 border border-slate-800 rounded-xl py-2.5 px-3 text-right text-sm font-bold text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                placeholder="Enter customer cash paid..."
              />

              <!-- Shortcut denomination buttons for cashiers -->
              <div class="grid grid-cols-4 gap-1.5">
                <button
                  v-for="amt in [20000, 50000, 100000]"
                  :key="amt"
                  @click="addCashDenomination(amt)"
                  class="py-1 px-2 bg-slate-900 border border-slate-850 hover:bg-slate-800 rounded-lg text-[10px] font-bold text-slate-300 cursor-pointer active:scale-95"
                >
                  +{{ (amt/1000) }}k
                </button>
                <button
                  @click="cashPaid = 0"
                  class="py-1 px-2 bg-slate-900 border border-slate-850 hover:bg-rose-500/10 hover:border-rose-500/20 hover:text-rose-400 rounded-lg text-[10px] font-bold text-slate-400 cursor-pointer active:scale-95"
                >
                  Reset
                </button>
              </div>

              <!-- Change calculation output -->
              <div v-if="cashPaid >= cart.total" class="flex items-center justify-between text-xs font-bold text-emerald-400 bg-emerald-500/5 border border-emerald-500/10 p-2.5 rounded-xl animate-slide-in">
                <span>Customer Change</span>
                <span>Rp {{ (cashPaid - cart.total).toLocaleString() }}</span>
              </div>
            </div>

            <!-- Error message if payment cash is insufficient -->
            <div v-if="cart.paymentMethod === 'cash' && cashPaid > 0 && cashPaid < cart.total" class="text-[10px] font-semibold text-rose-400 bg-rose-500/5 border border-rose-500/10 p-2 rounded-xl text-center">
              Insufficient cash. Need Rp {{ (cart.total - cashPaid).toLocaleString() }} more.
            </div>

            <!-- Submit Checkout Button -->
            <button
              @click="submitCheckout"
              :disabled="isCheckoutDisabled || checkoutLoading"
              class="w-full relative overflow-hidden group bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold py-3.5 px-4 rounded-2xl shadow-lg shadow-emerald-500/10 active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed text-xs uppercase tracking-wider"
            >
              <span class="flex items-center justify-center gap-2">
                <svg v-if="checkoutLoading" class="animate-spin h-4 w-4 text-slate-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>{{ checkoutLoading ? 'Processing Checkout...' : 'Confirm Checkout & Print Receipt' }}</span>
              </span>
            </button>
          </div>
        </aside>
      </div>

      <!-- TAB 2: SALES HISTORY VIEW -->
      <div v-else-if="activeTab === 'history'" class="flex-1 flex flex-col overflow-y-auto px-6 py-6 scroll-smooth w-full">
        <!-- ANALYTICS CARDS (PREMIUM INSIGHTS) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
          <div class="bg-slate-950/60 border border-slate-850 p-5 rounded-3xl flex items-center gap-4">
            <div class="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <span class="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Total Sales Revenue</span>
              <span class="text-xl font-extrabold text-white">Rp {{ salesSummary.revenue.toLocaleString() }}</span>
            </div>
          </div>

          <div class="bg-slate-950/60 border border-slate-850 p-5 rounded-3xl flex items-center gap-4">
            <div class="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-2xl">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <span class="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Transactions Logged</span>
              <span class="text-xl font-extrabold text-white">{{ salesSummary.count }} Sales Completed</span>
            </div>
          </div>

          <div class="bg-slate-950/60 border border-slate-850 p-5 rounded-3xl flex items-center gap-4 sm:col-span-2 lg:col-span-1">
            <div class="p-3 bg-teal-500/10 border border-teal-500/20 text-teal-400 rounded-2xl">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <div>
              <span class="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Average Basket Value</span>
              <span class="text-xl font-extrabold text-white">Rp {{ salesSummary.avgBasket.toLocaleString() }}</span>
            </div>
          </div>
        </div>

        <!-- TRANSACTIONS LIST CONTAINER -->
        <div class="bg-slate-950 border border-slate-850 rounded-3xl p-5 shadow-2xl flex-1 flex flex-col min-h-[400px]">
          <!-- Filter History Header -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-900">
            <div>
              <h3 class="text-sm font-bold text-white">Transaction Logs</h3>
              <p class="text-[10px] text-slate-500 font-semibold mt-0.5">Audit complete historical cash receipts</p>
            </div>
            
            <div class="relative w-full sm:max-w-xs">
              <span class="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                v-model="searchInvoiceQuery"
                type="text"
                placeholder="Search invoice number..."
                class="w-full bg-slate-900 border border-slate-800 rounded-xl py-2 pl-9 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <!-- TABLE -->
          <div class="flex-1 overflow-x-auto">
            <table v-if="filteredTransactions.length > 0" class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b border-slate-900 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                  <th class="pb-3.5 font-semibold">Invoice ID</th>
                  <th class="pb-3.5 font-semibold">Date & Time</th>
                  <th class="pb-3.5 font-semibold">Items</th>
                  <th class="pb-3.5 font-semibold">Cashier</th>
                  <th class="pb-3.5 font-semibold text-center">Method</th>
                  <th class="pb-3.5 font-semibold text-right">Total Amount</th>
                  <th class="pb-3.5 font-semibold text-center">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-900/60">
                <tr
                  v-for="txn in filteredTransactions"
                  :key="txn.id"
                  class="hover:bg-slate-900/20 text-slate-300 font-medium"
                >
                  <td class="py-4 font-bold text-white">{{ txn.invoiceNumber }}</td>
                  <td class="py-4 text-slate-400">{{ formatDate(txn.dateTime) }}</td>
                  <td class="py-4 text-slate-400">
                    <span class="text-white font-bold">{{ txn.items.reduce((sum, i) => sum + i.quantity, 0) }} items</span>
                    <span class="block text-[10px] text-slate-500">{{ txn.items.map(i => `${i.name} (x${i.quantity})`).join(', ') }}</span>
                  </td>
                  <td class="py-4">
                    <span class="text-slate-200 block">{{ txn.cashierName }}</span>
                    <span class="text-[9px] text-slate-500 block uppercase tracking-wide">ID: {{ txn.cashierId }}</span>
                  </td>
                  <td class="py-4 text-center">
                    <span :class="getMethodBadgeClass(txn.paymentMethod)" class="px-2 py-0.5 rounded-lg font-bold text-[9px] uppercase tracking-wider">
                      {{ txn.paymentMethod }}
                    </span>
                  </td>
                  <td class="py-4 text-right font-extrabold text-emerald-400">Rp {{ txn.total.toLocaleString() }}</td>
                  <td class="py-4 text-center">
                    <button
                      @click="showPastReceipt(txn)"
                      class="px-3 py-1.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-emerald-500/30 text-slate-400 hover:text-emerald-400 rounded-xl font-bold cursor-pointer transition-all active:scale-95"
                    >
                      View Receipt
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>

            <!-- Empty History State -->
            <div v-else class="flex flex-col items-center justify-center py-20 text-center">
              <div class="p-3 bg-slate-900 border border-slate-850 text-slate-600 rounded-2xl mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 class="text-sm font-bold text-white">No sales logs found</h3>
              <p class="text-xs text-slate-500 max-w-xs mt-1">There are no matching sales transactions registered in this system yet.</p>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- FOOTER STATUS BAR -->
    <footer class="bg-slate-950 border-t border-slate-850 px-6 py-2 flex items-center justify-between text-[10px] text-slate-500 shrink-0 font-semibold">
      <div class="flex items-center gap-4">
        <span>Monolith POS App v4.0.0</span>
        <span class="flex items-center gap-1">
          <span class="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
          REST API Service Ready
        </span>
      </div>
      <div>
        <span>Storage: SQLite Simulator JSON File</span>
      </div>
    </footer>

    <!-- RECEIPT MODAL (Checkout Success / Detail Viewer) -->
    <div v-if="receiptModalOpen" class="fixed inset-0 bg-slate-950/80 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-fade-in">
      <div class="bg-slate-900 border border-slate-850 w-full max-w-sm rounded-3xl p-6 shadow-2xl animate-slide-in relative">
        <button
          @click="closeReceiptModal"
          class="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-all border border-slate-800"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div class="flex flex-col items-center mb-4">
          <div class="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 class="text-lg font-extrabold text-white">Transaction Success</h2>
          <p class="text-[10px] text-slate-400 mt-0.5">Invoice receipt created successfully</p>
        </div>

        <!-- THERMAL RECEIPT SIMULATOR CARD -->
        <div class="bg-white text-slate-900 font-mono text-[11px] p-5 rounded-2xl shadow-inner border border-slate-200">
          <div class="text-center font-bold text-xs border-b border-dashed border-slate-300 pb-3 mb-3 uppercase tracking-wide">
            <h3>MONOLITH CAFE & BISTRO</h3>
            <p class="text-[9px] font-normal text-slate-500 mt-1 uppercase tracking-tight">Catering POS Monolith, NuxtJS</p>
          </div>

          <!-- Metadata -->
          <div class="space-y-1 pb-3 mb-3 border-b border-dashed border-slate-300 leading-normal text-slate-600">
            <div class="flex justify-between">
              <span>Invoice:</span>
              <span class="font-bold text-slate-900">{{ currentReceipt.invoiceNumber }}</span>
            </div>
            <div class="flex justify-between">
              <span>Date:</span>
              <span>{{ formatReceiptDate(currentReceipt.dateTime) }}</span>
            </div>
            <div class="flex justify-between">
              <span>Cashier:</span>
              <span>{{ currentReceipt.cashierName }}</span>
            </div>
          </div>

          <!-- Items list -->
          <div class="space-y-2 pb-3 mb-3 border-b border-dashed border-slate-300 text-slate-700">
            <div v-for="item in currentReceipt.items" :key="item.productId" class="space-y-0.5">
              <div class="flex justify-between font-bold text-slate-900">
                <span>{{ item.name }}</span>
                <span>Rp {{ item.total.toLocaleString() }}</span>
              </div>
              <div class="flex justify-between text-[10px] text-slate-500 pl-2">
                <span>{{ item.sku }}</span>
                <span>{{ item.quantity }} x Rp {{ item.price.toLocaleString() }}</span>
              </div>
            </div>
          </div>

          <!-- Calculations -->
          <div class="space-y-1 pb-3 mb-3 border-b border-dashed border-slate-300 text-slate-700">
            <div class="flex justify-between">
              <span>Subtotal:</span>
              <span>Rp {{ currentReceipt.subtotal.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between">
              <span>Tax (10%):</span>
              <span>Rp {{ currentReceipt.tax.toLocaleString() }}</span>
            </div>
            <div v-if="currentReceipt.discount > 0" class="flex justify-between text-rose-600 font-bold">
              <span>Discount:</span>
              <span>-Rp {{ currentReceipt.discount.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between text-xs font-black text-slate-950 pt-1">
              <span>TOTAL BILL:</span>
              <span>Rp {{ currentReceipt.total.toLocaleString() }}</span>
            </div>
          </div>

          <!-- Payment change -->
          <div class="space-y-1 leading-normal text-slate-600">
            <div class="flex justify-between">
              <span>Payment Type:</span>
              <span class="uppercase font-bold text-slate-900">{{ currentReceipt.paymentMethod }}</span>
            </div>
            <div class="flex justify-between">
              <span>Amount Paid:</span>
              <span>Rp {{ currentReceipt.amountPaid.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between font-bold text-slate-900">
              <span>Customer Change:</span>
              <span>Rp {{ currentReceipt.amountChange.toLocaleString() }}</span>
            </div>
          </div>

          <div class="text-center font-semibold text-[9px] text-slate-400 mt-5 pt-3 border-t border-dashed border-slate-200 uppercase tracking-wider">
            Thank you for dining with us!
          </div>
        </div>

        <!-- MODAL BUTTONS -->
        <div class="grid grid-cols-2 gap-3 mt-5">
          <button
            @click="simulatedPrint"
            class="py-2.5 bg-slate-950 border border-slate-800 hover:border-emerald-500/30 text-slate-300 hover:text-emerald-400 font-bold rounded-xl text-xs active:scale-[0.98] transition-all cursor-pointer"
          >
            Simulate Print
          </button>
          <button
            @click="closeReceiptModal"
            class="py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold rounded-xl text-xs active:scale-[0.98] transition-all cursor-pointer shadow-lg shadow-emerald-500/10"
          >
            New Checkout
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'

// 1. Force route protection using the Client Auth Middleware
definePageMeta({
  middleware: 'auth'
})

// 2. Fetch SEO Head Metadata
useHead({
  title: 'POS Cashier Dashboard - Monolith POS',
  meta: [
    { name: 'description', content: 'Modern monolith POS system dashboard with catalog checkouts and transactions audit logging.' }
  ]
})

const auth = useAuthStore()
const cart = useCartStore()

// 3. Page Reactive States
const activeTab = ref('pos')
const searchQuery = ref('')
const selectedCategory = ref('All')
const customDiscount = ref(0)
const cashPaid = ref(0)
const checkoutLoading = ref(false)

const searchInvoiceQuery = ref('')

// Modal States
const receiptModalOpen = ref(false)
const currentReceipt = ref(null)

// Categories catalog
const categories = ['All', 'Coffee', 'Non-Coffee', 'Pastry', 'Food']

// 4. Fetch Products dynamically from Server REST API (monolith fetch)
const { data: products, refresh: refreshProducts } = await useFetch('/api/products')

// 5. Fetch Transactions history dynamically from Server REST API
const { data: transactions, refresh: refreshTransactions } = await useFetch('/api/transactions', {
  immediate: false // Fetch only when history tab is activated
})

// 6. Compute categories & product lists
const filteredProducts = computed(() => {
  if (!products.value) return []
  return products.value.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.value.toLowerCase())
    const matchesCategory = selectedCategory.value === 'All' || p.category === selectedCategory.value
    return matchesSearch && matchesCategory
  })
})

// 7. Compute transactions history list
const filteredTransactions = computed(() => {
  if (!transactions.value) return []
  return transactions.value.filter(t => {
    return t.invoiceNumber.toLowerCase().includes(searchInvoiceQuery.value.toLowerCase())
  })
})

// Compute Statistics for Sales History dashboard
const salesSummary = computed(() => {
  if (!transactions.value || transactions.value.length === 0) {
    return { revenue: 0, count: 0, avgBasket: 0 }
  }

  const revenue = transactions.value.reduce((sum, t) => sum + t.total, 0)
  const count = transactions.value.length
  const avgBasket = Math.round(revenue / count)

  return { revenue, count, avgBasket }
})

// Check if checkout button is disabled
const isCheckoutDisabled = computed(() => {
  if (cart.items.length === 0) return true
  if (cart.paymentMethod === 'cash' && cashPaid.value < cart.total) return true
  return false
})

// Watch discount inside input to sync with cart Pinia store
watch(customDiscount, (newVal) => {
  cart.discount = typeof newVal === 'number' && newVal >= 0 ? newVal : 0
})

// Watch cash paid to sync with cart Pinia store
watch(cashPaid, (newVal) => {
  cart.amountPaid = typeof newVal === 'number' && newVal >= 0 ? newVal : 0
})

// 8. Event actions
function addToCart(product) {
  try {
    cart.addProduct(product)
  } catch (error) {
    alert(error.message)
  }
}

function updateCartQty(productId, qty) {
  try {
    cart.updateQuantity(productId, qty)
  } catch (error) {
    alert(error.message)
  }
}

function setExactAmount() {
  cashPaid.value = cart.total
}

function addCashDenomination(amt) {
  cashPaid.value += amt
}

// Open sales history and trigger REST API fetch
async function openSalesHistory() {
  activeTab.value = 'history'
  await refreshTransactions()
}

// Submit payment order
async function submitCheckout() {
  checkoutLoading.value = true
  try {
    const receipt = await cart.checkout()
    
    // Refresh local cache of product list (deducted stocks)
    await refreshProducts()
    
    // Show success modal
    currentReceipt.value = receipt
    receiptModalOpen.value = true
    
    // Reset forms
    customDiscount.value = 0
    cashPaid.value = 0
  } catch (error) {
    alert(error.message)
  } finally {
    checkoutLoading.value = false
  }
}

function showPastReceipt(txn) {
  currentReceipt.value = txn
  receiptModalOpen.value = true
}

function closeReceiptModal() {
  receiptModalOpen.value = false
  currentReceipt.value = null
}

function simulatedPrint() {
  alert(`Receipt for ${currentReceipt.value.invoiceNumber} successfully printed to POS Thermal Printer!`)
}

// Formatting helpers
function formatDate(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function formatReceiptDate(dateStr) {
  const d = new Date(dateStr)
  return d.toISOString().replace('T', ' ').slice(0, 19)
}

function getMethodBadgeClass(method) {
  switch (method) {
    case 'cash': return 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
    case 'card': return 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400'
    case 'qris': return 'bg-amber-500/10 border border-amber-500/20 text-amber-400'
    default: return 'bg-slate-800 text-slate-400'
  }
}
</script>

<style scoped>
/* Page Animations */
.animate-fade-in {
  animation: fadeIn 0.25s ease-out forwards;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>
